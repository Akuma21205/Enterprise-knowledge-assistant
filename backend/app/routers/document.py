from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
import uuid

import os
from app.services.parsing_service import ParsingService
from app.services.chunking_service import ChunkingService
from app.services.embedding_service import EmbeddingService
from app.services.vector_service import VectorService

from app.database import get_db
from app.models.document import Document
from app.schemas.document import DocumentResponse

router = APIRouter(prefix="/documents", tags=["Documents"])

@router.post("/upload", response_model=DocumentResponse)
async def upload_document(
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db)
):
    
    file_bytes = await file.read()
    filename = file.filename
    file_extension = filename.split(".")[-1].lower() if "." in filename else ""
    file_size = len(file_bytes)

    if file_extension not in ["pdf", "docx", "doc", "txt", "md", "html", "htm"]:
        raise HTTPException(status_code=400, detail="Unsupported file type")

    # 1. Save pending document to DB
    new_doc = Document(
        id=uuid.uuid4(),
        title=filename,
        filename=filename,
        file_type=file_extension,
        file_size=file_size,
        status="processing"
    )
    db.add(new_doc)
    await db.commit()
    await db.refresh(new_doc)

    # --- THE MAGIC HAPPENS HERE ---
    try:
        # 2. Parse the text
        parsed_pages = await ParsingService.parse_document(file_bytes, filename)
        
        # 3. Chunk the text
        chunker = ChunkingService()
        chunks = chunker.chunk_document(parsed_pages)
        
        for chunk in chunks:
            chunk["document_id"] = str(new_doc.id)
            chunk["embedding_id"] = str(uuid.uuid4())
        
        # 4. Generate Embeddings
        embedder = EmbeddingService()
        chunk_texts = [chunk["text"] for chunk in chunks]
        embeddings = embedder.generate_embedding(chunk_texts)
        
        # 5. Save to Qdrant Vector Store
        vector_db = VectorService()
        await vector_db.upsert_chunks(chunks, embeddings)
        
        # 6. Mark Document as completed!
        new_doc.status = "completed"
        db.add(new_doc)
        await db.commit()
        await db.refresh(new_doc)
        
    except Exception as e:
        print(f"Error processing document: {e}")
        new_doc.status = "failed"
        db.add(new_doc)
        await db.commit()
        raise HTTPException(status_code=500, detail="Failed to process document.")

    return new_doc

@router.get("/", response_model=List[DocumentResponse])
async def list_documents(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Document))
    documents = result.scalars().all()
    return documents