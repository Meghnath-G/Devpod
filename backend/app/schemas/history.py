from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class RequestLogResponse(BaseModel):
    id: str
    user_id: str
    prompt: str
    response: Optional[str]
    task_type: str
    language: Optional[str]
    framework: Optional[str]
    model_used: str
    execution_mode: str
    tokens_generated: int
    response_time: float
    status: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class HistoryResponse(BaseModel):
    items: List[RequestLogResponse]
    total: int
