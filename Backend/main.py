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

    yield