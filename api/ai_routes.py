from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from backend.app.database import get_db
from backend.app.models.user import User
from backend.app.models.request_log import RequestLog, ExecutionMode, RequestStatus
from backend.app.schemas.ai import AIRequest, AIResponse
from backend.app.utils.deps import get_current_user
from backend.app.services.gemini_service import generate_gemini_response

# If there is a local LLM service, we could import it, but the instruction is to use gemini for cloud features
# We will use gemini service entirely as local engine is not enforced here or we can mock local if needed
# The user's previous code had generate_local_response, let's keep a try-import or just route to gemini
try:
    from backend.app.services.local_llm_service import generate_local_response
except ImportError:
    generate_local_response = None

router = APIRouter(prefix="/ai", tags=["AI Integration"])

async def execute_and_log(user: User, db: Session, req: AIRequest, system_prompt: str) -> AIResponse:
    final_prompt = f"{system_prompt}\n\nTask: {req.task_type}\nLanguage: {req.language}\nFramework: {req.framework}\nUser Prompt: {req.prompt or 'None'}\nCode Context:\n```\n{req.code or 'None'}\n```"
    
    if req.engine_override == "local" and generate_local_response:
        response = await generate_local_response(final_prompt, req.target_model)
    else:
        response = await generate_gemini_response(final_prompt, req.target_model or "gemini-1.5-pro")
        
    status = RequestStatus.success if response.status == "success" else RequestStatus.failed
    
    # Save to RequestLog
    log = RequestLog(
        user_id=user.id,
        prompt=req.prompt or req.task_type,
        response=response.response, # Note: if req fails, response is error msg
        task_type=req.task_type,
        language=req.language or "TEXT",
        framework=req.framework or "None",
        model_used=response.model_used,
        execution_mode=ExecutionMode.local if response.mode == "local" else ExecutionMode.cloud,
        tokens_generated=response.tokens_generated,
        response_time=response.execution_time,
        status=status
    )
    db.add(log)
    db.commit()
    
    if status == RequestStatus.failed:
        raise HTTPException(status_code=500, detail=response.response)
        
    return response

@router.post("/generate", response_model=AIResponse)
async def generate_code(req: AIRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    sys_prompt = "You are DevPod, an expert AI developer. Generate clean, modular, and well-documented code based on the user request. Output only the raw code block."
    req.task_type = "generate_code"
    return await execute_and_log(current_user, db, req, sys_prompt)

@router.post("/refactor", response_model=AIResponse)
async def refactor_code(req: AIRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    sys_prompt = "You are DevPod, an expert AI developer. Refactor the provided code to be cleaner, more efficient, and follow best practices without changing underlying business logic. Output only the raw code block."
    req.task_type = "refactor"
    return await execute_and_log(current_user, db, req, sys_prompt)

@router.post("/debug", response_model=AIResponse)
async def debug_code(req: AIRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    sys_prompt = "You are DevPod, an expert AI developer. Analyze the provided code for bugs, errors, or vulnerabilities. Provide the corrected code. Output only the raw code block prefixed with a short explanation of the fix as a comment."
    req.task_type = "debug"
    return await execute_and_log(current_user, db, req, sys_prompt)

@router.post("/explain", response_model=AIResponse)
async def explain_code(req: AIRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    sys_prompt = "You are DevPod, an expert AI developer. Provide a clear, step-by-step, concise explanation of what the provided code does. Format in simple Markdown."
    req.task_type = "explain"
    return await execute_and_log(current_user, db, req, sys_prompt)

@router.post("/test", response_model=AIResponse)
async def test_code(req: AIRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    sys_prompt = "You are DevPod, an expert AI Developer. Write comprehensive unit tests for the provided code covering edge cases and standard usage paths. Use the standard testing library for the provided language. Output only the raw code block."
    req.task_type = "generate_tests"
    return await execute_and_log(current_user, db, req, sys_prompt)

@router.post("/document", response_model=AIResponse)
async def document_code(req: AIRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    sys_prompt = "You are DevPod, an expert AI developer. Generate comprehensive inline and block documentation for the provided code. Output only the raw code block with the added comments/docs."
    req.task_type = "document"
    return await execute_and_log(current_user, db, req, sys_prompt)

@router.post("/optimize", response_model=AIResponse)
async def optimize_code(req: AIRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    sys_prompt = "You are DevPod, an expert AI developer. Optimize the provided code for maximum performance, lower memory usage, and execution speed. Output only the raw code block."
    req.task_type = "optimize"
    return await execute_and_log(current_user, db, req, sys_prompt)
