from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) # backend
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))) # devpod

from backend.app.database import engine, Base
from api import auth_routes, dashboard_routes, history_routes, ai_routes, settings_routes, admin_routes, agent_routes
from config.settings import settings
from backend.app.models import user, request_log, project, artifact, setting, system_log

# Create DB Tables (In production, use Alembic)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="DevPod API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routes
app.include_router(auth_routes.router, prefix="/api")
app.include_router(dashboard_routes.router, prefix="/api")
app.include_router(history_routes.router, prefix="/api")
app.include_router(ai_routes.router, prefix="/api")
app.include_router(settings_routes.router, prefix="/api")
app.include_router(admin_routes.router, prefix="/api")
app.include_router(agent_routes.router, prefix="/api")

@app.get("/")
def read_root():
    return {"status": "DevPod API is running"}
