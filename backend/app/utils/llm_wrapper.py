from typing import Any, List, Optional
import google.genai as genai
from langchain_core.language_models.chat_models import BaseChatModel
from langchain_core.messages import BaseMessage, AIMessage, HumanMessage, SystemMessage
from langchain_core.outputs import ChatResult, ChatGeneration
from pydantic import Field
import os
import sys

sys.path.append(os.path.dirname(os.path.dirname(os.path.dirname(__file__))))
from config.settings import settings

class GeminiChatWrapper(BaseChatModel):
    model_name: str = Field(default="gemini-1.5-pro")
    client: Any = Field(default=None, exclude=True)

    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        if not self.client and settings.GEMINI_API_KEY:
            self.client = genai.Client(api_key=settings.GEMINI_API_KEY)

    def _generate(
        self,
        messages: List[BaseMessage],
        stop: Optional[List[str]] = None,
        run_manager: Optional[Any] = None,
        **kwargs: Any,
    ) -> ChatResult:
        if not self.client:
            raise ValueError("Gemini API key not configured")

        prompt = ""
        system_instruction = None
        
        for m in messages:
            if isinstance(m, SystemMessage):
                system_instruction = m.content
            elif isinstance(m, HumanMessage):
                prompt += f"\nUser: {m.content}"
            elif isinstance(m, AIMessage):
                prompt += f"\nAssistant: {m.content}"

        try:
            # Note: handle system instruction if supported by the SDK version correctly
            # In google-genai, it's often passed to the generate_content call or via config
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=prompt,
                config=genai.types.GenerateContentConfig(
                    system_instruction=system_instruction if system_instruction else None
                )
            )
            
            ai_msg = AIMessage(content=response.text)
            return ChatResult(generations=[ChatGeneration(message=ai_msg)])
        except Exception as e:
            # Fallback if system_instruction causes issues in older 1.x versions of google-genai
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=f"System: {system_instruction}\n\n{prompt}" if system_instruction else prompt
            )
            ai_msg = AIMessage(content=response.text)
            return ChatResult(generations=[ChatGeneration(message=ai_msg)])

    @property
    def _llm_type(self) -> str:
        return "gemini-google-genai"

    def _combine_llm_outputs(self, outputs: List[dict]) -> dict:
        return {}
