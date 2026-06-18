import { Document, ChatMessage } from './types';

const API_BASE_URL = 'http://localhost:8000';

export const api = {
  // Upload a document
  async uploadDocument(file: File): Promise<Document> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/documents/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Map backend DocumentResponse to frontend Document type
    return {
      id: data.id,
      name: data.filename,
      type: data.file_type as any,
      collection: 'Others', // Fallback, could be mapped dynamically if supported by backend
      chunks: null, // Depending on backend response
      status: data.status === 'completed' ? 'Processed' : (data.status === 'processing' ? 'Processing' : 'Failed'),
      uploadedAt: new Date().toLocaleDateString(),
      size: (data.file_size / (1024 * 1024)).toFixed(1) + ' MB',
    };
  },

  // List all documents
  async getDocuments(): Promise<Document[]> {
    const response = await fetch(`${API_BASE_URL}/documents/`);
    if (!response.ok) {
      throw new Error(`Failed to fetch documents: ${response.statusText}`);
    }

    const data = await response.json();
    return data.map((doc: any) => ({
      id: doc.id,
      name: doc.filename,
      type: doc.file_type as any,
      collection: 'Others', 
      chunks: null,
      status: doc.status === 'completed' ? 'Processed' : (doc.status === 'processing' ? 'Processing' : 'Failed'),
      uploadedAt: new Date().toLocaleDateString(),
      size: (doc.file_size / (1024 * 1024)).toFixed(1) + ' MB',
    }));
  },

  // Ask a question
  async askQuestion(question: string): Promise<ChatMessage> {
    const response = await fetch(`${API_BASE_URL}/ask`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question }),
    });

    if (!response.ok) {
      throw new Error(`Query failed: ${response.statusText}`);
    }

    const data = await response.json();
    
    return {
      id: `asst-${Date.now()}`,
      sender: 'assistant',
      text: data.answer,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      citations: data.citations.map((c: any) => c.document),
      sources: data.citations.map((c: any) => `Page ${c.page}`),
      latency_ms: data.latency_ms,
    };
  }
};
