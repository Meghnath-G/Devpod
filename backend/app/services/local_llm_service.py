import aiohttp
import time
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(__file__))))
from config.settings import settings
from backend.app.schemas.ai import AIResponse

async def generate_local_response(prompt: str, model_name: str = "deepseek-coder:base") -> AIResponse:
    url = f"{settings.OLLAMA_BASE_URL}/api/generate"
    start_time = time.time()
    
    payload = {
        "model": model_name,
        "prompt": prompt,
        "stream": False,
        "options": {
            "temperature": 0.8
        }
    }
    
    try:
        async with aiohttp.ClientSession() as session:
            async with session.post(url, json=payload, timeout=60) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    text = data.get("response", "")
                    
                    elapsed_time = time.time() - start_time
                    tokens = data.get("eval_count", len(text) // 4)
                    
                    return AIResponse(
                        response=text,
                        tokens_generated=tokens,
                        execution_time=elapsed_time,
                        model_used=model_name,
                        mode="local",
                        status="success"
                    )
                else:
                    elapsed_time = time.time() - start_time
                    return AIResponse(
                        response=f"Ollama API Error: Status {resp.status}. Ensure Ollama is running and `{model_name}` is pulled.",
                        tokens_generated=0,
                        execution_time=elapsed_time,
                        model_used=model_name,
                        mode="local",
                        status="failed"
                    )
    except Exception as e:
        elapsed_time = time.time() - start_time
        return AIResponse(
            response=f"Connection Error: {str(e)}. Make sure Ollama is running at {settings.OLLAMA_BASE_URL}",
            tokens_generated=0,
            execution_time=elapsed_time,
            model_used=model_name,
            mode="local",
            status="failed"
        )
