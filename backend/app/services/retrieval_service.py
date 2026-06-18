from typing import Dict, Any, Tuple, List
from app.services.embedding_service import EmbeddingService
from app.services.vector_service import VectorService
from app.services.reranking_service import RerankingService
from app.services.prompt_service import PromptBuilder
from app.services.llm_service import LLMService

class RetrievalService:
    """
    Orchestrates the complete 2-stage retrieval pipeline:
    Question -> Embed -> Search (Top 20) -> Rerank (Top 5) -> Prompt -> LLM.
    """

    def __init__(self):
        self.embedder = EmbeddingService()
        self.vector_db = VectorService()
        self.reranker = RerankingService()
        self.llm = LLMService()

    async def process_query(self, question: str) -> Tuple[str, List[Dict[str, Any]]]:
        """
        Executes the RAG pipeline and returns (answer, relevant_chunks).
        """
        # 1. Embed the Question
        question_embeddings = self.embedder.generate_embedding([question])
        question_vector = question_embeddings[0]

        # 2. First-Stage Retrieval: Fetch Top 20 chunks from Qdrant
        # We fetch a larger pool of candidates for the reranker to evaluate.
        initial_chunks = await self.vector_db.search(query_embedding=question_vector, top_k=20)

        # 3. Second-Stage Retrieval: Rerank to Top 5
        # Cross-encoders are much more accurate but slower, so we only run them on the top 20.
        top_chunks = self.reranker.rerank(query=question, chunks=initial_chunks, top_k=5)

        # 4. Build Grounded Prompt
        messages = PromptBuilder.build_messages(question=question, context_chunks=top_chunks)

        # 5. Generate Answer via LLM
        answer = await self.llm.generate_answer(messages=messages)

        return answer, top_chunks
