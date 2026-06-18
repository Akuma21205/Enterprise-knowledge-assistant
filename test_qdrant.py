import asyncio
from backend.app.services.vector_service import VectorService
import uuid

async def test_qdrant():
    print("Testing Qdrant connection...")
    service = VectorService()
    
    print("1. Initializing collection...")
    await service.init_collection()
    
    print("2. Upserting a dummy vector...")
    # Create a dummy 384-dimensional vector (all zeros except first element)
    dummy_vector = [0.0] * 384
    dummy_vector[0] = 1.0
    
    dummy_chunk = {
        "embedding_id": str(uuid.uuid4()),
        "text": "This is a test chunk stored in Qdrant!",
        "document_id": str(uuid.uuid4())
    }
    
    await service.upsert_chunks([dummy_chunk], [dummy_vector])
    
    print("3. Searching for the vector...")
    results = await service.search(dummy_vector, top_k=1)
    
    print(f"Found {len(results)} results.")
    if results:
        print(f"Top result text: {results[0]['text']}")

if __name__ == "__main__":
    asyncio.run(test_qdrant())
