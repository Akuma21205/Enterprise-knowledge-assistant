# Enterprise Knowledge Assistant (EKA)

**Enterprise Knowledge Assistant** is an enterprise-grade, AI-powered knowledge platform designed to help organizations upload, index, and intelligently query vast collections of internal documents. By leveraging advanced Retrieval-Augmented Generation (RAG) pipelines, the system returns accurate, grounded, and citation-backed answers directly from your private knowledge base.

---

## 🚀 Features

- **Document Ingestion:** Support for bulk uploading of complex file types (PDF, Word, Markdown, Excel).
- **Intelligent Semantic Search:** Understands the true semantic intent of queries, completely replacing rigid keyword-based searches.
- **RAG & Citation Engine:** Answers are strictly synthesized from your provided documents, severely limiting LLM hallucinations, with precise file and page-level citations attached to every generated response.
- **Advanced Context Processing:** Implements recursive semantic chunking, dense vector embeddings, and an intermediate reranking pipeline to yield the highest-relevance context blocks for the LLM.
- **Full Transparency & Analytics:** Built-in tracking of latency metrics, query statistics, and user feedback.

---

## 🏗 High-Level Architecture

The system is split into a scalable dual-node architecture:

### 1. Frontend (Client)
- **Framework:** React 19 + TypeScript + Vite.
- **Styling:** Tailwind CSS + Lucide Icons.
- **Features:** A modern, clean dashboard containing views for Document Management, the core Ask Assistant RAG Chat interface, Global Analytics, and System Configuration.

### 2. Backend (API & Processing)
- **Framework:** FastAPI (Python).
- **Relational Database:** PostgreSQL (Stores document metadata, processing statuses, query logs, and user metadata).
- **Vector Database:** Qdrant (Stores densely packed high-dimensional text chunk embeddings for sub-millisecond semantic similarity searches).
- **Embedding Models:** Uses robust, dense embedding transformers (e.g., `BAAI/bge-small-en-v1.5`).
- **Reranker Engine:** Utilizes cross-encoder models (e.g., `BAAI/bge-reranker-base`) to score and filter raw vector-search results.
- **LLM Engine:** Easily integrated with open-weights models (Qwen, Gemma, Llama) to act as the primary inference brain.

---

## ⚙️ System Workflow Pipeline

### Document Ingestion Flow:
1. **Upload:** User drops a PDF via the frontend UI.
2. **Extraction:** Backend parses out raw text, tables, and metadata.
3. **Chunking:** The `ChunkingService` breaks the large document into manageable chunks (e.g., 512 tokens with overlap).
4. **Vectorization:** The `EmbeddingService` converts the chunks into vectors.
5. **Storage:** Vectors are pushed to **Qdrant**, while file metadata goes to **PostgreSQL**.

### RAG Query Flow:
1. **User Query:** User asks a natural language question in the assistant UI.
2. **Vector Retrieval:** The backend generates an embedding for the user's query and performs a Cosine Similarity Top-K search against Qdrant.
3. **Cross-Encoder Reranking:** The `RerankingService` re-evaluates the retrieved chunks against the original query to ensure ultimate semantic relevance.
4. **Prompt Construction:** The `PromptBuilder` merges the user question with the top-ranked text chunks.
5. **Generation:** The LLM produces an answer.
6. **Citation Mapping:** The `CitationEngine` maps the generated answer blocks back to the exact document IDs and page numbers.
7. **Response:** Sent back to the client interface alongside server processing metrics (`latency_ms`).

---

## 💻 Getting Started (Local Development)

### Prerequisites
- Python 3.10+
- Node.js & npm
- Qdrant Vector DB (Docker)
- PostgreSQL Server

### 1. Start the Backend
Navigate to the `backend` directory, activate your virtual environment, and start the FastAPI server:
```bash
cd backend
.venv\Scripts\activate  # Windows
uvicorn app.main:app --reload --port 8000
```

### 2. Start the Frontend
Navigate to the `frontend` directory, install dependencies (if you haven't), and launch the Vite development server:
```bash
cd frontend
npm install
npm run dev
```
Navigate to `http://localhost:3000` in your browser.
