from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import sys, os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from backend.app.database import get_db
from backend.app.models.setting import Setting
from backend.app.utils.deps import get_current_user
from backend.app.models.user import User
from pydantic import BaseModel
from typing import Optional
import uuid

router = APIRouter(prefix="/settings", tags=["Settings"])

class SettingIn(BaseModel):
    gemini_api_key: Optional[str] = None
    openai_api_key: Optional[str] = None
    ollama_endpoint: Optional[str] = "http://localhost:11434"
    auto_execute: Optional[bool] = True
    local_engine_enabled: Optional[bool] = True

class SettingOut(BaseModel):
    gemini_api_key: Optional[str] = None
    openai_api_key: Optional[str] = None
    ollama_endpoint: Optional[str] = None
    auto_execute: bool = True
    local_engine_enabled: bool = True
    class Config:
        from_attributes = True

@router.get("", response_model=SettingOut)
def get_settings(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    s = db.query(Setting).filter(Setting.user_id == current_user.id).first()
    if not s:
        return SettingOut()
    return s

@router.post("", response_model=SettingOut)
def save_settings(data: SettingIn, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    s = db.query(Setting).filter(Setting.user_id == current_user.id).first()
    if not s:
        s = Setting(user_id=current_user.id)
        db.add(s)
    if data.gemini_api_key is not None:
        s.gemini_api_key = data.gemini_api_key
    if data.openai_api_key is not None:
        s.openai_api_key = data.openai_api_key
    if data.ollama_endpoint is not None:
        s.ollama_endpoint = data.ollama_endpoint
    s.auto_execute = data.auto_execute
    s.local_engine_enabled = data.local_engine_enabled
    db.commit()
    db.refresh(s)
    return s

@router.post("/test-gemini")
def test_gemini(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    s = db.query(Setting).filter(Setting.user_id == current_user.id).first()
    key = s.gemini_api_key if s else None
    if not key:
        return {"status": "error", "message": "No Gemini API key configured"}
    try:
        import google.generativeai as genai
        genai.configure(api_key=key)
        model = genai.GenerativeModel("gemini-1.5-flash")
        model.generate_content("ping")
        return {"status": "ok", "message": "Gemini connected successfully"}
    except Exception as e:
        return {"status": "error", "message": str(e)}
