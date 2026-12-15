"""
Events Backend -- Built step by step, function by function for the Tech mania 4.0 Event
If you want to run this code and Backend then you need to:
Run:  uvicorn app.main:app --reload --port 8000
"""
import os
from contextlib import asynccontextmanager
from dotenv import load_dotenv
from fastapi import Depends, FastAPI, Request, HTTPException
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