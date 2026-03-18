from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import sys
import os
import time

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from backend.app.database import get_db
from backend.app.models.user import User
from backend.app.models.request_log import RequestLog, ExecutionMode, RequestStatus
from backend.app.schemas.ai import AIRequest, AIResponse
from backend.app.utils.deps import get_current_user
from backend.app.agents.devpod_agents import (
    run_ba_task, run_design_task, run_developer_task, run_tester_task, run_lead_task
)

router = APIRouter(prefix="/agents", tags=["Agent Pipeline"])

async def execute_agent_and_log(user: User, db: Session, task_func, input_val: str, task_type: str, language: str = "python", framework: str = "None") -> AIResponse:
    start_time = time.time()
    try:
        # CrewAI kickoffs are often strings or CrewOutput objects
        result = task_func(input_val)
        response_text = str(result)
        elapsed_time = time.time() - start_time
        tokens = len(response_text) // 4 # Simple estimation
        
        # Save to RequestLog
        log = RequestLog(
            user_id=user.id,
            prompt=input_val[:500], # Truncate for log
            response=response_text,
            task_type=f"agent_{task_type}",
            language=language,
            framework=framework,
            model_used="CrewAI (Gemini 1.5 Pro)",
            execution_mode=ExecutionMode.cloud,
            tokens_generated=tokens,
            response_time=elapsed_time,
            status=RequestStatus.success
        )
        db.add(log)
        db.commit()
        
        return AIResponse(
            response=response_text,
            tokens_generated=tokens,
            execution_time=elapsed_time,
            model_used="CrewAI (Gemini 1.5 Pro)",
            mode="cloud",
            status="success"
        )
    except Exception as e:
        elapsed_time = time.time() - start_time
        log = RequestLog(
            user_id=user.id,
            prompt=input_val[:500],
            response=str(e),
            task_type=f"agent_{task_type}",
            language=language,
            framework=framework,
            model_used="CrewAI (Gemini 1.5 Pro)",
            execution_mode=ExecutionMode.cloud,
            tokens_generated=0,
            response_time=elapsed_time,
            status=RequestStatus.failed
        )
        db.add(log)
        db.commit()
        raise HTTPException(status_code=500, detail=f"Agent Error: {str(e)}")

@router.post("/ba", response_model=AIResponse)
async def business_analyst(req: AIRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return await execute_agent_and_log(current_user, db, run_ba_task, req.prompt, "ba", req.language, req.framework)

@router.post("/design", response_model=AIResponse)
async def design_agent(req: AIRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    # If no prompt but code, use code as input
    input_val = req.prompt or req.code or "No input provided"
    return await execute_agent_and_log(current_user, db, run_design_task, input_val, "design", req.language, req.framework)

@router.post("/developer", response_model=AIResponse)
async def developer_agent(req: AIRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    input_val = req.prompt or req.code or "No input provided"
    # Special wrapper for developer as it takes language/framework
    func = lambda x: run_developer_task(x, req.language or "python", req.framework or "None")
    return await execute_agent_and_log(current_user, db, func, input_val, "developer", req.language, req.framework)

@router.post("/tester", response_model=AIResponse)
async def tester_agent(req: AIRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    input_val = req.code or req.prompt or "No code provided"
    func = lambda x: run_tester_task(x, req.language or "python")
    return await execute_agent_and_log(current_user, db, func, input_val, "tester", req.language, req.framework)

@router.post("/lead", response_model=AIResponse)
async def project_lead(req: AIRequest, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    input_val = req.prompt or "Provide a project status update based on recent logs."
    return await execute_agent_and_log(current_user, db, run_lead_task, input_val, "lead", req.language, req.framework)
