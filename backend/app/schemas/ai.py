from pydantic import BaseModel
from typing import Optional

class AIRequest(BaseModel):
    task_type: str
    prompt: Optional[str] = None
    code: Optional[str] = None
    language: Optional[str] = "TEXT"
    framework: Optional[str] = "None"
    engine_override: Optional[str] = "cloud" # "cloud" or "local"
    target_model: Optional[str] = "gemini-1.5-pro" # Or "deepseek-coder", etc

class AIResponse(BaseModel):
    response: str
    tokens_generated: int
    execution_time: float
    model_used: str
    mode: str
    status: str
