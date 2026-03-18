from pydantic import BaseModel

class DashboardStats(BaseModel):
    total_requests: int
    tokens_used: int
    active_model: str
