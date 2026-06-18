from openai import AsyncOpenAI
from typing import List, Dict, Any
from app.config import settings

class LLMService:
    def __init__(self):
        self.client = AsyncOpenAI(
            base_url = "https://openrouter.ai/api/v1",
            api_key = settings.OPENROUTER_API_KEY
        )
        self.model = settings.OPENROUTER_MODEL
        
    async def generate_answer(self, messages: List[Dict[str, str]]) -> str:
        """
        Sends pre-formatted messages to the OpenRouter API.
        """
        response = await self.client.chat.completions.create(
            model=self.model,
            messages=messages
        )

        return response.choices[0].message.content.strip()