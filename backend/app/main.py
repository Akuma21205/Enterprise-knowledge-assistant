from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.database import init_db
from app.services.vector_service import VectorService
from app.routers import document, query


@asynccontextmanager
async def lifespan(app:FastAPI):

    print("Starting up Enterprise Knowledge Assistant")
    await init_db()
    
    vector_service = VectorService()
    await vector_service.init_collection()

    print("Database and Vector Store initialized.")
    yield
    print("Shutting down")

app = FastAPI(
    title="Enterprise Knowledge Assistant",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(document.router)
app.include_router(query.router)

@app.get("/")
async def root():
    return{"message": "Welcome to the Enterprise Knowledge Assistant API"}