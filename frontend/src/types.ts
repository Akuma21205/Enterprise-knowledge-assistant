export interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'docx' | 'md' | 'xlsx';
  collection: 'HR Policies' | 'Product Docs' | 'IT Policies' | 'Reports' | 'Engineering' | 'Finance' | 'Others';
  chunks: number | null;
  status: 'Processed' | 'Processing' | 'Failed';
  uploadedAt: string;
  size: string;
  relevance?: number; // matching score in search / chat citation
}

export interface QueryLog {
  rank: number;
  query: string;
  count: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  citations?: string[]; // document names
  sources?: string[]; // reference ids or pages
  latency_ms?: number; // latency from backend
}

export interface ActiveView {
  id: 'overview' | 'ask' | 'documents' | 'collections' | 'analytics' | 'configs' | 'users' | 'integrations' | 'feedback';
  label: string;
}

export interface TopUser {
  rank: number;
  name: string;
  email: string;
  queries: number;
}

export interface TopDocumentQuery {
  rank: number;
  name: string;
  queries: number;
}

export interface StatsOverview {
  documents: { count: number; change: string };
  collections: { count: number; change: string };
  chunks: { count: string; change: string };
  queries: { count: number; change: string };
}
