import uuid
from typing import List, Dict, Any
from qdrant_client import AsyncQdrantClient
from qdrant_client.models import VectorParams, Distance, PointStruct

from app.config import settings

class VectorService:
    def __init__(self):
        self.client = AsyncQdrantClient(host=settings.QDRANT_HOST, port=settings.QDRANT_PORT)
        self.collection_name = settings.QDRANT_COLLECTION
    
    async def init_collection(self):
        """Creates the collection in Qdrant if it doesn't exist."""
        exists = await self.client.collection_exists(collection_name=self.collection_name)
        
        if not exists:
            await self.client.create_collection(
                collection_name=self.collection_name,
                vectors_config=VectorParams(size=384, distance=Distance.COSINE)
            )

    async def upsert_chunks(self, chunks: List[Dict[str, Any]], embeddings: List[List[float]]):
        """Uploads vectors and their metadata to Qdrant."""
        points = []

        for chunk, embedding in zip(chunks, embeddings):
            # We must use the exact embedding_id that we will also save in Postgres
            point_id = chunk.get("embedding_id", str(uuid.uuid4()))
            
            point = PointStruct(
                id=point_id,
                vector=embedding,
                # We can store the entire chunk dictionary as the payload!
                payload=chunk
            )
            points.append(point)
        
        if points:
            await self.client.upsert(
                collection_name=self.collection_name,
                points=points,
                wait=True
            )

    async def search(self, query_embedding: List[float], top_k: int = 20) -> List[Dict[str, Any]]:
        """Searches Qdrant for the closest vectors to the query."""
        results = await self.client.query_points(
            collection_name=self.collection_name,
            query=query_embedding,
            limit=top_k
        )
        
        # Qdrant returns ScoredPoint objects. We extract the payload (metadata).
        return [hit.payload for hit in results.points]