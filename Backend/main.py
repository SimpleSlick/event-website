"""
Events Backend -- Built step by step, function by function for the Tech mania 4.0 Event
If you want to run this code and Backend then you need to:
Run:  uvicorn app.main:app --reload --port 8000
"""
#                  ---- STEP 1: Foundation and Validation: Creating Health Endpoints for Backend and DB ----
from uuid import UUID
from pydantic import BaseModel, EmailStr, Field, field_validator
import os
from contextlib import asynccontextmanager
from dotenv import load_dotenv
from fastapi import Depends, FastAPI, Request, HTTPException, Form, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from supabase import Client, create_client

# Now we will load the secrets from .env using load_dotenv() function
load_dotenv()

""" we will use lifespan for Optimizing the Database opening and closing so the website remains Fast and Optimized and 
 so that the Database can be open and clean up can be done at shutdown"""
@asynccontextmanager
async def lifespan(app: FastAPI):
    supabase_url = os.getenv("SUPABASE_URL")
    supabase_key = os.getenv("SUPABASE_SERVICE_ROLE_KEY")

    if not supabase_url or not supabase_key:
        raise RuntimeError(
            "Missing Supabase Credentials like either key or URL"
        )
    app.state.supabase = create_client(
        supabase_url,
        supabase_key
    )
    print("Database Client Initialized Successfully")
    yield  #This is the function that Initializes the DB at the Runtime and shuts it down as well

    app.state.supabase = None
    print("Database Client released.")

# ---- Create FastAPI App using the Lifespan Placeholder ----
app = FastAPI(title="Techmainia 4.0 Backend", lifespan=lifespan)
"""
CORS are useful for Cross Origin Resource Sharing for Sharing the Resources across webs and URL. 
For Production we use the URL of the Frontend that is Deployed and for Test Purposes we use the Default
URL of React i.e https://localhost:5173. 
Change this URL to the Production URL of the Frontend without lose.
"""
app.add_middleware(
    CORSMiddleware,
    allow_origins = ["https://localhost:5173", "https://localhost:3000"],
    allow_methods = ["*"],
    allow_headers = ["*"],
)

# ---- Dependency : gives each function the shared DB Client ----
async def get_supabase(request: Request):
    """
    We will use this in the later part of this Backend like this:
    async def some_function(supabase: Client = Depends(get_supabase):
    FastAPI Injects these clients created in the Lifespan
    """
    return request.app.state.supabase

# ---- Adding the Health Function for Verifying that Backend ----
@app.get("/health")
async def health():
    """
    This is the Function that helps to check that the Backend is Alive or Not.
    The Endpoint of this function is /health
    """
    return {
        "status": "working",
        "message": "Backend Working Normally and Server working Successfully."
    }

# ---- Function for Checking the Health of the DataBase ----
@app.get("/health/db")
async def health_db(supabase: Client = Depends(get_supabase)):
    """
    This function is used to know that whether the Backend can communicate to the Supabase or not for
    this it reads one row from the DB (events and final_info).
    If this fails then check the .env and then run the SQL commands in the Supabase
    :param supabase:
    :return:
    """
    try:
        supabase.table("events").select("id").limit(1).execute()
        supabase.table("final_info").select("final_info_id").limit(1).execute()
    except Exception as exc:
        raise HTTPException(
            status_code=503,
            detail=(
                "Cannot Reach to the Supabase Table. Check the Supabase_url and Supabase_key from the .env"
                f"Original Error: {exc}"
            ),
        ) from exc
    return {
        "status": "Working Normally",
        "database": "connected and working",
        "tables_checked": ["events","final_info"],
    }

#              ---- STEP 2: Request models (what React sends, validated) ----
"""
    Pydantic checks every incoming request against these models before our function runs. Invalid data never reaches the Database
    FastAPI automatically returns the 422 error with the exact field error
"""
class PersonalInfoIn(BaseModel):
    # Personal Details from the registration form
    full_name: str = Field(min_length=1,max_length=120)
    email: EmailStr
    phone: str | None = Field(default=None,max_length=40)

    @field_validator("full_name")
    @classmethod
    def clean_full_name(cls,value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("full_name cannot be blank")
        return value

    @field_validator("email")
    @classmethod
    def clean_email(cls,value: str) -> str:
        # DB Stores lowercase emails only (unique constraints).
        value = value.strip().lower()
        if not value:
            raise ValueError("Email Cannot be blank")
        return value

    @field_validator("phone")
    @classmethod
    def clean_phone(cls,value: str) -> str:
        digits = re.sub(r"[\s\-()]", "", value.strip())
        if digits.startswith("+91"):
            digits = digits[3:]
        elif digits.startswith("91") and len(digits) == 12:
            digits = digits[2:]
        if not re.fullmatch(r"[6-9]\d{9}", digits):
            raise ValueError("Enter a valid 10-digit mobile number")
        return "+91" + digits

class EventIn(BaseModel):
    """The Events Created by the Organiser and not by the Participants.
        The Participants can only register for the Events and cannot create one.
        If you want to create a new event so for that you have to go to /events to create one
    """
    title: str = Field(min_length=1,max_length=160)
    event_type: str = Field(min_length=1,max_length=80)
    description: str | None = None
    venue: str | None = Field(max_length=160,default=None)

    @field_validator("title","event_type","description","venue")
    @classmethod
    def clean_event(cls,value: str | None) -> str | None:
        if value is None:
            return None
        value = " ".join(value.strip().split())
        return value | None

class RegistrationIn(PersonalInfoIn):
    """One form Submit = Presonal Details + event Info"""
    event_id = UUID

#     ------ Step 3: Events Function ------
@app.get("/events")
async def list_events(supabase: Client = Depends(get_supabase)):
    """The Frontend calls this to fill the Dropdown in the Form
    then sends back the selected event's id as event_id
    """
    result = (
        supabase.table("events")
        .select("id,title,event_type,description,venue")
        .order("title")
        .execute()
    )
    return result.data

@app.post("/events",status_code=201)
async def create_event(payload: EventIn,supabase: Client = Depends(get_supabase)):
    """Organizers create the event and Participants can only View these """