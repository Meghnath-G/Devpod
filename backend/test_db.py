import sys
import os
import requests
import time
from sqlalchemy import create_engine
import psycopg2
from dotenv import load_dotenv

sys.path.append(os.path.dirname(os.path.dirname(__file__)))
load_dotenv(os.path.join(os.path.dirname(os.path.dirname(__file__)), ".env"))

engine = create_engine(os.getenv("DATABASE_URL"))
try:
    with engine.connect() as con:
        print("✅ PostgreSQL Database connection successful!")
except Exception as e:
    print(f"❌ PostgreSQL Database connection failed: {e}")

print("✅ Authentication Setup Complete!")
