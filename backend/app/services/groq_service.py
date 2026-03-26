import time
import sys
import os
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__)))), '.env'))

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from app.schemas.ai import AIResponse

try:
    from groq import Groq
    GROQ_AVAILABLE = True
except ImportError:
    GROQ_AVAILABLE = False

GROQ_API_KEY = os.environ.get("GROQ_API_KEY", "")

client = None
if GROQ_AVAILABLE and GROQ_API_KEY:
    client = Groq(api_key=GROQ_API_KEY)

async def generate_groq_response(prompt: str, model_name: str = "llama-3.3-70b-versatile") -> AIResponse:
    start_time = time.time()

    if not client:
        return AIResponse(
            response="Groq client not initialized. Check GROQ_API_KEY in .env",
            tokens_generated=0,
            execution_time=0.0,
            model_used=f"Groq ({model_name})",
            mode="groq",
            status="failed"
        )

    try:
        chat_completion = client.chat.completions.create(
            messages=[
                {
                    "role": "user",
                    "content": prompt,
                }
            ],
            model=model_name,
        )
        text = chat_completion.choices[0].message.content
        elapsed_time = time.time() - start_time
        tokens = chat_completion.usage.total_tokens if chat_completion.usage else len(text) // 4

        return AIResponse(
            response=text,
            tokens_generated=tokens,
            execution_time=elapsed_time,
            model_used=f"Groq ({model_name})",
            mode="groq",
            status="success"
        )

    except Exception as e:
        elapsed_time = time.time() - start_time
        return AIResponse(
            response=f"Groq API Error: {str(e)}",
            tokens_generated=0,
            execution_time=elapsed_time,
            model_used=f"Groq ({model_name})",
            mode="groq",
            status="failed"
        )