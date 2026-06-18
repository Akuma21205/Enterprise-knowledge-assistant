from sentence_transformers import SentenceTransformer
from typing import List
from app.config import settings

class EmbeddingService:
    _instance = None
    _model = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._model = SentenceTransformer("BAAI/bge-small-en-v1.5")
        return cls._instance
    
    def generate_embedding(self, texts: List[str]) -> List[List[float]]:

        if not texts:
            return []

        embeddings = self._model.encode(texts, 
                                       show_progress_bar=False,
                                       normalize_embeddings=True)
        return embeddings.tolist()