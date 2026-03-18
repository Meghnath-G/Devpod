from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func
import sys, os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from backend.app.database import get_db
from backend.app.models.user import User, UserRole
from backend.app.models.request_log import RequestLog
from backend.app.utils.deps import get_current_user

router = APIRouter(prefix="/admin", tags=["Admin"])

def require_admin(current_user: User = Depends(get_current_user)):
    if current_user.role != UserRole.admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Admin access required")
    return current_user

@router.get("/users")
def get_all_users(db: Session = Depends(get_db), admin: User = Depends(require_admin)):
    users = db.query(User).all()
    return [{"id": str(u.id), "full_name": u.full_name, "email": u.email, "role": u.role, "created_at": str(u.created_at)} for u in users]

@router.get("/requests")
def get_all_requests(db: Session = Depends(get_db), admin: User = Depends(require_admin)):
    reqs = db.query(RequestLog).order_by(RequestLog.created_at.desc()).limit(100).all()
    return [{"id": str(r.id), "user_id": str(r.user_id), "task_type": r.task_type, "model_used": r.model_used, "status": r.status, "tokens_generated": r.tokens_generated, "created_at": str(r.created_at)} for r in reqs]

@router.get("/stats")
def get_admin_stats(db: Session = Depends(get_db), admin: User = Depends(require_admin)):
    total_users = db.query(func.count(User.id)).scalar()
    total_requests = db.query(func.count(RequestLog.id)).scalar()
    total_tokens = db.query(func.sum(RequestLog.tokens_generated)).scalar() or 0
    avg_time = db.query(func.avg(RequestLog.response_time)).scalar() or 0
    return {
        "total_users": total_users,
        "total_requests": total_requests,
        "total_tokens": total_tokens,
        "avg_response_time": round(avg_time, 3)
    }
