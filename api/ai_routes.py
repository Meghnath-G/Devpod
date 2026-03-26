from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import Dict, Optional
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from backend.app.database import get_db
from backend.app.models.user import User
from backend.app.models.request_log import RequestLog, ExecutionMode, RequestStatus
from backend.app.schemas.ai import AIRequest, AIResponse
from backend.app.utils.deps import get_current_user
from backend.app.services.gemini_service import generate_gemini_response
from backend.app.services.ollama_service import generate_ollama_response
from backend.app.services.groq_service import generate_groq_response

router = APIRouter(prefix="/ai", tags=["AI Integration"])

TASK_PROMPTS: Dict[str, str] = {
    "generate_code": "Generate production-ready code that is modular, readable, and aligned with the user request.",
    "refactor": "Refactor the provided code for clarity, maintainability, and best practices without changing business behavior.",
    "debug": "Identify defects in the provided code, explain the root cause briefly, and provide a corrected implementation.",
    "explain": "Explain the provided code clearly in concise Markdown with logical sections.",
    "generate_tests": "Write high-quality unit tests that cover core behavior, edge cases, and failure paths.",
    "document": "Add useful inline and block documentation to improve understanding and maintainability.",
    "optimize": "Optimize the provided code for performance and resource efficiency while preserving behavior.",
}


def _clean_text(value: str, fallback: str) -> str:
    if value is None:
        return fallback
    stripped = value.strip()
    return stripped if stripped else fallback


def _build_system_prompt(task_type: str, language: str, framework: str) -> str:
    task_instruction = TASK_PROMPTS[task_type]
    return (
        "You are DevPod, an expert senior software engineer.\n"
        f"Task Category: {task_type}\n"
        f"Target Language: {language}\n"
        f"Target Framework: {framework}\n"
        "Response Rules:\n"
        "1. Follow the requested language and framework.\n"
        "2. Keep output focused and technically correct.\n"
        "3. If user input is incomplete, make minimal safe assumptions and state them briefly.\n"
        "4. Return practical output for immediate developer use.\n"
        f"Task Objective: {task_instruction}"
    )


def _build_final_prompt(req: AIRequest, task_type: str, language: str, framework: str) -> str:
    system_prompt = _build_system_prompt(task_type, language, framework)
    user_prompt = _clean_text(req.prompt, "No explicit prompt provided.")
    code_context = _clean_text(req.code, "No code context provided.")
    return (
        f"{system_prompt}\n\n"
        f"Requested Task Type: {task_type}\n"
        f"User Prompt:\n{user_prompt}\n\n"
        f"Code Context ({language}):\n```{language.lower()}\n{code_context}\n```"
    )


def _to_execution_mode(mode: str) -> ExecutionMode:
    return ExecutionMode.local if mode == "local" else ExecutionMode.cloud


def _to_request_status(status: str) -> RequestStatus:
    return RequestStatus.success if status == "success" else RequestStatus.failed


def _safe_failed_response(message: str, model_name: str) -> AIResponse:
    return AIResponse(
        response=message,
        tokens_generated=0,
        execution_time=0.0,
        model_used=model_name,
        mode="cloud",
        status="failed",
    )


async def _execute_and_log(user: User, db: Session, req: AIRequest, task_type: str) -> AIResponse:
    language = _clean_text(req.language, "TEXT")
    framework = _clean_text(req.framework, "None")
    requested_mode = _clean_text(req.engine_override, "cloud").lower()
    use_local_engine = requested_mode == "local"
    use_groq = requested_mode == "groq"
    model_name = (
        "llama3.2:3b" if use_local_engine else
        "llama-3.3-70b-versatile" if use_groq else
        _clean_text(req.target_model, "gemini-2.0-flash")
    )
    final_prompt = _build_final_prompt(req, task_type, language, framework)

    try:
        if use_local_engine:
            response = await generate_ollama_response(final_prompt, model_name)
        elif use_groq:
            response = await generate_groq_response(final_prompt, model_name)
        else:
            response = await generate_gemini_response(final_prompt, model_name)
    except Exception as exc:
        mode_label = "local" if use_local_engine else "groq" if use_groq else "cloud"
        model_label = f"Ollama ({model_name})" if use_local_engine else f"Groq ({model_name})" if use_groq else f"Gemini ({model_name})"
        response = _safe_failed_response(
            f"Unexpected AI execution error: {exc}",
            model_label,
        )

    request_status = _to_request_status(response.status)
    request_log = RequestLog(
        user_id=user.id,
        prompt=_clean_text(req.prompt, task_type),
        response=response.response,
        task_type=task_type,
        language=language,
        framework=framework,
        model_used=response.model_used,
        execution_mode=_to_execution_mode(response.mode),
        tokens_generated=response.tokens_generated,
        response_time=response.execution_time,
        status=request_status,
    )

    try:
        db.add(request_log)
        db.commit()
    except Exception as exc:
        db.rollback()
        return _safe_failed_response(
            f"AI request could not be logged to database: {exc}",
            response.model_used,
        )

    return response


@router.post("/generate", response_model=AIResponse)
async def generate_code(
    req: AIRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return await _execute_and_log(current_user, db, req, "generate_code")


@router.post("/refactor", response_model=AIResponse)
async def refactor_code(
    req: AIRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return await _execute_and_log(current_user, db, req, "refactor")


@router.post("/debug", response_model=AIResponse)
async def debug_code(
    req: AIRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return await _execute_and_log(current_user, db, req, "debug")


@router.post("/explain", response_model=AIResponse)
async def explain_code(
    req: AIRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return await _execute_and_log(current_user, db, req, "explain")


@router.post("/test", response_model=AIResponse)
async def test_code(
    req: AIRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return await _execute_and_log(current_user, db, req, "generate_tests")


@router.post("/document", response_model=AIResponse)
async def document_code(
    req: AIRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return await _execute_and_log(current_user, db, req, "document")


@router.post("/optimize", response_model=AIResponse)
async def optimize_code(
    req: AIRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return await _execute_and_log(current_user, db, req, "optimize")

