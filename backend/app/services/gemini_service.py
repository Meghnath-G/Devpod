import google.genai as genai
import time
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__)))))
from config.settings import settings
from app.schemas.ai import AIResponse

client = None
if settings.GEMINI_API_KEY:
    client = genai.Client(api_key=settings.GEMINI_API_KEY)

async def generate_gemini_response(prompt: str, model_name: str = "gemini-2.0-flash") -> AIResponse:
    if not client:
        return AIResponse(
            response="Error: GEMINI_API_KEY not configured.",
            tokens_generated=0,
            execution_time=0.0,
            model_used=model_name,
            mode="cloud",
            status="failed"
        )
    start_time = time.time()
    try:
        response = client.models.generate_content(
            model=model_name,
            contents=prompt
        )
        text = response.text
        elapsed_time = time.time() - start_time
        tokens = len(text) // 4
        return AIResponse(
            response=text,
            tokens_generated=tokens,
            execution_time=elapsed_time,
            model_used=f"Gemini ({model_name})",
            mode="cloud",
            status="success"
        )
    except Exception as e:
        elapsed_time = time.time() - start_time
        return AIResponse(
            response=f"Gemini API Error: {str(e)}",
            tokens_generated=0,
            execution_time=elapsed_time,
            model_used=f"Gemini ({model_name})",
            mode="cloud",
            status="failed"
        )