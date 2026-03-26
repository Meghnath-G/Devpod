import requests
import time
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__)))))
from app.schemas.ai import AIResponse

OLLAMA_BASE_URL = "http://localhost:11434"

async def generate_ollama_response(prompt: str, model_name: str = "llama3.2:3b") -> AIResponse:
    start_time = time.time()
    try:
        response = requests.post(
            f"{OLLAMA_BASE_URL}/api/generate",
            json={
                "model": model_name,
                "prompt": prompt,
                "stream": False
            },
            timeout=120
        )
        if response.status_code == 200:
            data = response.json()
            text = data.get("response", "")
            elapsed_time = time.time() - start_time
            tokens = len(text) // 4
            return AIResponse(
                response=text,
                tokens_generated=tokens,
                execution_time=elapsed_time,
                model_used=f"Ollama ({model_name})",
                mode="local",
                status="success"
            )
        else:
            elapsed_time = time.time() - start_time
            return AIResponse(
                response=f"Ollama Error: {response.status_code} {response.text}",
                tokens_generated=0,
                execution_time=elapsed_time,
                model_used=f"Ollama ({model_name})",
                mode="local",
                status="failed"
            )
    except requests.exceptions.ConnectionError:
        elapsed_time = time.time() - start_time
        return AIResponse(
            response="Local model unavailable. Make sure Ollama is running: ollama serve",
            tokens_generated=0,
            execution_time=elapsed_time,
            model_used=f"Ollama ({model_name})",
            mode="local",
            status="failed"
        )
    except Exception as e:
        elapsed_time = time.time() - start_time
        return AIResponse(
            response=f"Ollama Error: {str(e)}",
            tokens_generated=0,
            execution_time=elapsed_time,
            model_used=f"Ollama ({model_name})",
            mode="local",
            status="failed"
        )