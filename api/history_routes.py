from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_
from datetime import datetime, timedelta
from typing import List, Optional
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from backend.app.database import get_db
from backend.app.models.user import User
from backend.app.models.request_log import RequestLog
from backend.app.schemas.history import RequestLogResponse, HistoryResponse
from backend.app.utils.deps import get_current_user

router = APIRouter(prefix="/history", tags=["History"])

@router.get("", response_model=HistoryResponse)
def get_user_history(
    limit: int = Query(6), 
    offset: int = Query(0),
    task_type: Optional[str] = None,
    language: Optional[str] = None,
    time_range: Optional[str] = None, # "today", "week", "month"
    search: Optional[str] = None,
    current_user: User = Depends(get_current_user), 
    db: Session = Depends(get_db)
):
    query = db.query(RequestLog).filter(RequestLog.user_id == current_user.id)
    
    if task_type:
        query = query.filter(RequestLog.task_type == task_type)
        
    if language:
        query = query.filter(RequestLog.language.ilike(f"%{language}%"))
        
    if time_range:
        now = datetime.utcnow()
        if time_range == "today":
            query = query.filter(RequestLog.created_at >= now - timedelta(days=1))
        elif time_range == "week":
            query = query.filter(RequestLog.created_at >= now - timedelta(days=7))
        elif time_range == "month":
            query = query.filter(RequestLog.created_at >= now - timedelta(days=30))
            
    if search:
        search_pattern = f"%{search}%"
        query = query.filter(
            or_(
                RequestLog.prompt.ilike(search_pattern),
                RequestLog.response.ilike(search_pattern)
            )
        )
        
    query = query.order_by(RequestLog.created_at.desc())
    
    total = query.count()
    items = query.offset(offset).limit(limit).all()
    
    return HistoryResponse(
        items=[
            RequestLogResponse(
                id=str(item.id),
                user_id=str(item.user_id),
                prompt=item.prompt,
                response=item.response,
                task_type=item.task_type,
                language=item.language,
                framework=item.framework,
                model_used=item.model_used,
                execution_mode=item.execution_mode.value,
                tokens_generated=item.tokens_generated,
                response_time=item.response_time,
                status=item.status.value,
                created_at=item.created_at
            ) for item in items
        ],
        total=total
    )
