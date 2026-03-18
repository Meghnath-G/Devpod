import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, Enum, Integer, Float, Text, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
import enum
from ..database import Base

class ExecutionMode(str, enum.Enum):
    cloud = "cloud"
    local = "local"

class RequestStatus(str, enum.Enum):
    success = "success"
    failed = "failed"
    warning = "warning"
    terminated = "terminated"

class RequestLog(Base):
    __tablename__ = "ai_requests"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    prompt = Column(Text, nullable=False)
    response = Column(Text, nullable=True)
    task_type = Column(String(50), nullable=False)
    language = Column(String(50), nullable=True)
    framework = Column(String(50), nullable=True)
    model_used = Column(String(100), nullable=False)
    execution_mode = Column(Enum(ExecutionMode), default=ExecutionMode.cloud, nullable=False)
    tokens_generated = Column(Integer, default=0)
    response_time = Column(Float, default=0.0)
    status = Column(Enum(RequestStatus), default=RequestStatus.success, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Optional: Relationship to User
    # user = relationship("User", back_populates="requests")
