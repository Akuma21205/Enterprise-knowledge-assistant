from backend.app.services.embedding_service import EmbeddingService

print("Loading model (this might take a second to download on first run)...")
service = EmbeddingService()

texts = ["Hello world", "This is an enterprise RAG system"]
embeddings = service.generate_embedding(texts)

print(f"Generated {len(embeddings)} embeddings.")
print(f"Dimension size: {len(embeddings[0])}")
print(f"First 5 numbers of first vector: {embeddings[0][:5]}")
