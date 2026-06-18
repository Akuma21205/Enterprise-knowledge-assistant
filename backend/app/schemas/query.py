from pydantic import BaseModel, ConfigDict
from uuid import UUID

class QueryRequest(BaseModel):
    question: str

class Citation(BaseModel):
    document: str
    page: int
    chunk_id: UUID
    
class QueryResponse(BaseModel):
    answer: str
    citations: list[Citation]
    latency_ms: int