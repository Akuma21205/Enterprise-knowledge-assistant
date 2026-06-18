from sentence_transformers import CrossEncoder
from typing import List, Dict, Any
import logging

class RerankingService:
    _instance = None
    _reranker = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            logging.info("Loading Reranking Model...")
            # We use CrossEncoder from sentence-transformers which is more stable
            # and avoids the transformers version conflict caused by FlagEmbedding.
            cls._reranker = CrossEncoder('BAAI/bge-reranker-base')
            logging.info("Reranking Model Loaded.")
        return cls._instance

    def rerank(self, query: str, chunks: List[Dict[str, Any]], top_k: int = 5) -> List[Dict[str, Any]]:
        """
        Reranks a list of chunks based on a query using cross-encoder scoring.
        """
        if not chunks:
            return []

        # The reranker expects pairs of [query, passage]
        pairs = [[query, chunk["text"]] for chunk in chunks]
        
        # Calculate cross-encoder scores
        scores = self._reranker.predict(pairs)
        
        # Handle the case where there is only one chunk
        if isinstance(scores, float):
            scores = [scores]

        # Attach scores to the chunks
        for i, chunk in enumerate(chunks):
            chunk["relevance_score"] = scores[i]

        # Sort the chunks by score in descending order
        reranked_chunks = sorted(chunks, key=lambda x: x["relevance_score"], reverse=True)

        # Return the top K
        return reranked_chunks[:top_k]
