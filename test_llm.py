import asyncio
from backend.app.services.llm_service import LLMService

async def test_llm():
    print("Testing OpenRouter LLM Service...")
    service = LLMService()
    
    question = "What is the capital of France?"
    context = [{"text": "France is a country in Europe. Its capital is Paris, which is known for the Eiffel Tower."}]
    
    print(f"Asking: {question}")
    answer = await service.generate_answer(question, context)
    
    print("\n--- LLM Response ---")
    print(answer)

if __name__ == "__main__":
    asyncio.run(test_llm())
