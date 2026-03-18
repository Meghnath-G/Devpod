from sqlalchemy import Column, String, DateTime, ForeignKey, Boolean
from sqlalchemy.dialects.postgresql import UUID
import uuid
from datetime import datetime
from ..database import Base

class Setting(Base):
    __tablename__ = "settings"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    gemini_api_key = Column(String, nullable=True)
    openai_api_key = Column(String, nullable=True)
    ollama_endpoint = Column(String, default="http://localhost:11434")
    auto_execute = Column(Boolean, default=True)
    local_engine_enabled = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
