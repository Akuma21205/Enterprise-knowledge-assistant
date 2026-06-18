from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
import uuid
import time

from app.services.retrieval_service import RetrievalService

from app.database import get_db
from app.models.query_log import QueryLog
from app.models.document import Document
from app.schemas.query import QueryResponse, QueryRequest, Citation
from app.config import settings


router = APIRouter(tags=["Query"])

@router.post("/ask", response_model=QueryResponse)
async def ask_question(
    request: QueryRequest,
    db: AsyncSession = Depends(get_db)
):
    start_time = time.time()
    question = request.question

    try:
        # 1. Execute full Retrieval Pipeline (Embed -> Search -> Rerank -> Prompt -> LLM)
        retrieval_service = RetrievalService()
        answer, relevant_chunks = await retrieval_service.process_query(question)

        # 2. Format Citations
        citations = []
        for chunk in relevant_chunks:
            chunk_id_str = chunk.get("embedding_id")
            try:
                c_id = uuid.UUID(chunk_id_str) if chunk_id_str else uuid.uuid4()
            except Exception:
                c_id = uuid.uuid4()

            citations.append(Citation(
                document=str(chunk.get("document_id", "unknown")),
                page=chunk.get("page_number", 1),
                chunk_id=c_id
            ))

        latency = int((time.time() - start_time) * 1000)

        # 3. Save to PostgreSQL
        new_log = QueryLog(
            id=uuid.uuid4(),
            question=question,
            answer=answer,
            citations=[{"document": c.document, "page": c.page, "chunk_id": str(c.chunk_id)} for c in citations],
            latency_ms=latency
        )
        db.add(new_log)
        await db.commit()
        await db.refresh(new_log)

        # 4. Return response to user
        return QueryResponse(
            answer=answer,
            citations=citations,
            latency_ms=latency
        )
        
    except Exception as e:
        print(f"Error answering question: {e}")
        return QueryResponse(
            answer="I'm sorry, I encountered an internal error while trying to answer.",
            citations=[],
            latency_ms=int((time.time() - start_time) * 1000)
        )
