from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from backend.app.database import get_db
from backend.app.models.user import User
from backend.app.models.request_log import RequestLog
from backend.app.schemas.dashboard import DashboardStats
from backend.app.utils.deps import get_current_user

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])

@router.get("/stats", response_model=DashboardStats)
def get_dashboard_stats(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    total_requests = db.query(RequestLog).filter(RequestLog.user_id == current_user.id).count()
    
    tokens_used = db.query(func.sum(RequestLog.tokens_generated)).filter(RequestLog.user_id == current_user.id).scalar() or 0
    
    active_model = "Gemini Free API" # Default mock if settings db table not set up yet
    
    return DashboardStats(
        total_requests=total_requests,
        tokens_used=tokens_used,
        active_model=active_model
    )
