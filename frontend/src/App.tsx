import { useState, useEffect } from 'react';
import { ActiveView, Document, ChatMessage } from './types';
import {
  TOP_QUERIES,
  TOP_USERS,
  TOP_DOCUMENTS_BY_QUERIES,
  STATS,
  INITIAL_CHAT_HISTORY
} from './data/mockData';
import { api } from './api';

// Component imports
import Sidebar from './components/Sidebar';
import Overview from './components/Overview';
import AskAssistant from './components/AskAssistant';
import Documents from './components/Documents';
import DocViewer from './components/DocViewer';
import AnalyticsView from './components/AnalyticsView';

// Stub components icons
import { Sliders, Wrench, Shield, Database, Users, CheckCircle, Radio, Slack, Mail, ArrowUpRight, HelpCircle } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<ActiveView['id']>('overview');
  const [selectedModel, setSelectedModel] = useState<string>('gwen3:14b');
  const [documents, setDocuments] = useState<Document[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(INITIAL_CHAT_HISTORY);
  const [viewingDocument, setViewingDocument] = useState<Document | null>(null);
  const [initialQuery, setInitialQuery] = useState<string>('');
  const [showUpload, setShowUpload] = useState<boolean>(false);

  // Fetch real documents on mount
  useEffect(() => {
    const loadDocs = async () => {
      try {
        const docs = await api.getDocuments();
        setDocuments(docs);
      } catch (err) {
        console.error("Error fetching documents", err);
      }
    };
    loadDocs();
  }, []);

  // Handler: Selecting a document to inspect
  const handleSelectDocument = (doc: Document) => {
    setViewingDocument(doc);
    // Automatically transition to 'documents' view, but since DocViewer takes over, we can just display DocViewer.
  };

  const handleSelectDocumentByName = (name: string) => {
    const found = documents.find(d => d.name === name);
    if (found) {
      setViewingDocument(found);
    } else {
      // Fallback
      setViewingDocument(documents[0]);
    }
  };

  // Handler: Selecting a queries template to populate AskAssistant chat input immediately
  const handleSelectQueryPlaceholder = (queryText: string) => {
    setInitialQuery(queryText);
    setCurrentView('ask');
    setViewingDocument(null);
  };

  // Render sub page stubs to keep peripheral sections looking gorgeous and thematic
  const renderStubView = () => {
    switch (currentView) {
      case 'collections':
        return (
          <div className="flex-1 min-h-screen bg-slate-50 text-slate-850 p-8 pl-72">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Collections</h2>
            <p className="text-slate-500 text-sm mt-0.5">Directory indexes segmented into enterprise business units</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
              {[
                { name: 'HR Policies', count: 0, size: '0 KB', color: 'bg-blue-600' },
                { name: 'Product Docs', count: 0, size: '0 KB', color: 'bg-cyan-500' },
                { name: 'IT Policies', count: 0, size: '0 KB', color: 'bg-amber-500' },
                { name: 'Reports', count: 0, size: '0 KB', color: 'bg-purple-500' },
                { name: 'Engineering', count: 0, size: '0 KB', color: 'bg-emerald-500' },
                { name: 'Finance', count: 0, size: '0 KB', color: 'bg-slate-500' },
              ].map((coll, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-400 shadow-xs transition-all">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-3.5 h-3.5 rounded-full ${coll.color}`} />
                    <h3 className="text-lg font-bold text-slate-800">{coll.name}</h3>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-400 font-mono mt-2 pt-2 border-t border-slate-100">
                    <span>{coll.count} items</span>
                    <span>{coll.size} volume</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
 
      case 'configs':
        return (
          <div className="flex-1 min-h-screen bg-slate-50 text-slate-800 p-8 pl-72">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Configs</h2>
            <p className="text-slate-500 text-sm mt-0.5 font-sans">Adjust vector engine weights, text chunk thresholds, and model parameters</p>
            
            <div className="max-w-2xl bg-white border border-slate-200 rounded-xl p-6 mt-8 space-y-6 shadow-xs">
              
              <div>
                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-2">
                  <Sliders className="w-4 h-4 text-blue-500" />
                  <span>LLM Parameters</span>
                </h4>
                <div className="space-y-4 pt-2">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-xs font-semibold text-slate-500">
                      <span>Temperature</span>
                      <span className="text-slate-800">0.3</span>
                    </div>
                    <input type="range" min="0" max="1" step="0.1" defaultValue="0.3" className="w-full h-1.5 bg-slate-200 rounded-lg cursor-pointer accent-blue-600" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-xs font-semibold text-slate-500">
                      <span>Context Window Limits</span>
                      <span className="text-slate-800">8,192 tokens</span>
                    </div>
                    <input type="range" min="4096" max="32768" step="4096" defaultValue="8192" className="w-full h-1.5 bg-slate-200 rounded-lg cursor-pointer accent-blue-600" />
                  </div>
                </div>
              </div>
 
              <div className="pt-4 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-2">
                  <Database className="w-4 h-4 text-blue-500" />
                  <span>Parsing & Chunking Engine</span>
                </h4>
                <div className="space-y-4 pt-2">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-xs font-semibold text-slate-500">
                      <span>Chunk Size (characters)</span>
                      <span className="text-slate-800">500 chars</span>
                    </div>
                    <input type="range" min="100" max="2000" step="50" defaultValue="500" className="w-full h-1.5 bg-slate-200 rounded-lg cursor-pointer accent-blue-600" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-xs font-semibold text-slate-500">
                      <span>Chunk Overlap</span>
                      <span className="text-slate-800">100 chars</span>
                    </div>
                    <input type="range" min="0" max="300" step="10" defaultValue="100" className="w-full h-1.5 bg-slate-200 rounded-lg cursor-pointer accent-blue-600" />
                  </div>
                </div>
              </div>
 
              <button className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2.5 rounded-lg transition-colors cursor-pointer shadow-sm">
                Save System Parameters Configuration
              </button>
 
            </div>
          </div>
        );
 
      case 'users':
        return (
          <div className="flex-1 min-h-screen bg-slate-50 text-slate-800 p-8 pl-72">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Users</h2>
            <p className="text-slate-500 text-sm mt-0.5">Manage permissions, invite personnel, and monitor active connections</p>
            
            <div className="bg-white border border-slate-200 rounded-xl p-5 mt-8 max-w-4xl shadow-xs">
              <div className="flex justify-between items-center mb-5 select-none">
                <h3 className="text-sm font-bold text-slate-800">Security Directory</h3>
                <button className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2 px-3.5 rounded-lg shadow-sm">
                  + Invite Team Member
                </button>
              </div>
 
              <div className="space-y-3">
                {[
                ].map((user, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-100 rounded-xl text-sm hover:border-slate-300 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                        {user.name.charAt(0)}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold text-slate-800">{user.name}</span>
                        <span className="text-xs text-slate-400">{user.email}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-5 text-xs">
                      <span className="text-slate-500 font-medium">{user.role}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        user.status === 'Active' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}>
                        {user.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
 
      case 'integrations':
        return (
          <div className="flex-1 min-h-screen bg-slate-50 text-slate-800 p-8 pl-72">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Integrations</h2>
            <p className="text-slate-500 text-sm mt-0.5">Synchronize directories, chat tools, and external cloud workspaces</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 max-w-4xl select-none">
              {[
                { name: 'Slack Workplace App', desc: 'Allows team personnel to query the knowledge assistant directly from chat channels.', icon: Slack, status: 'Enabled' },
                { name: 'Google Drive Workspace', desc: 'Auto scan specific directories in Drive to fetch pdf and word documentation.', icon: Database, status: 'Disabled' },
                { name: 'Notion integration', desc: 'Index notion documentation pages directly under custom database collections.', icon: Wrench, status: 'Disabled' },
                { name: 'Confluence integration', desc: 'Sync engineering manuals, team meeting notes, and wiki dossiers in real-time.', icon: Radio, status: 'Enabled' },
              ].map((item, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-400 shadow-xs transition-all flex justify-between flex-col">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600 border border-blue-100 shadow-xs">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md ${
                        item.status === 'Enabled' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-slate-100 text-slate-550 border border-slate-200'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-800 mb-1">{item.name}</h3>
                    <p className="text-xs text-slate-500 leading-normal">{item.desc}</p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex justify-end">
                    <button className={`text-xs font-semibold px-4 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      item.status === 'Enabled' ? 'bg-rose-50 text-rose-600 hover:bg-rose-100' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-sm'
                    }`}>
                      {item.status === 'Enabled' ? 'Disable Sync' : 'Configure Account'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
 
      case 'feedback':
        return (
          <div className="flex-1 min-h-screen bg-slate-50 text-slate-800 p-8 pl-72">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Feedback</h2>
            <p className="text-slate-500 text-sm mt-0.5">Submit visual observations, report hallucinating answers, or request new features</p>
            
            <div className="max-w-xl bg-white border border-slate-200 rounded-xl p-6 mt-8 shadow-xs">
              <h3 className="text-base font-bold text-slate-800 mb-4">Report LLM Hallucinations</h3>
              <form onSubmit={(e) => { e.preventDefault(); alert("Feedback sent! Thank you."); }} className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 font-bold uppercase tracking-wide">Category</label>
                  <select className="bg-slate-50 border border-slate-200 text-xs text-slate-700 rounded-lg p-2.5 focus:border-blue-500 hover:border-slate-300 focus:outline-none transition-all cursor-pointer">
                    <option>Inaccurate Citation reference</option>
                    <option>UI display alignment bug</option>
                    <option>System processing latency spike</option>
                    <option>Requested feature proposal</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-400 font-bold uppercase tracking-wide">Message / Description</label>
                  <textarea rows={4} placeholder="Describe the behavior or copy-paste the hallucinating response query..." className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 text-xs text-slate-800 rounded-lg p-3 focus:outline-none focus:border-blue-500 transition-all" />
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2.5 rounded-lg shadow-sm transition-colors cursor-pointer">
                  Submit Feedback Dossier
                </button>
              </form>
            </div>
          </div>
        );
 
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased flex relative overflow-x-hidden select-none">
      
      {/* Dynamic Left Sidebar drawer */}
      <Sidebar
        currentView={currentView}
        onViewChange={(viewId) => {
          setCurrentView(viewId);
          setViewingDocument(null); // click sidebar items resets active viewer
        }}
        selectedModel={selectedModel}
        onModelChange={setSelectedModel}
        onOpenUpload={() => {
          setShowUpload(true);
          setCurrentView('documents');
        }}
      />

      {/* Main content manager workspace */}
      {viewingDocument ? (
        /* Document reading workspace take-over style */
        <DocViewer
          document={viewingDocument}
          onBack={() => setViewingDocument(null)}
        />
      ) : (
        /* Regular content views conditional mapping */
        <>
          {currentView === 'overview' && (
            <Overview
              stats={STATS}
              recentDocs={documents}
              topQueries={TOP_QUERIES}
              onOpenUpload={() => {
                setShowUpload(true);
                setCurrentView('documents');
              }}
              onNavigateToView={(v) => {
                setCurrentView(v);
              }}
              onSelectDocument={handleSelectDocument}
              onSelectQueryPlaceholder={handleSelectQueryPlaceholder}
            />
          )}

          {currentView === 'ask' && (
            <AskAssistant
              chatHistory={chatHistory}
              onAddMessage={(msg) => setChatHistory((prev) => [...prev, msg])}
              selectedModel={selectedModel}
              availableDocs={documents}
              onSelectDocumentByName={handleSelectDocumentByName}
              initialQuery={initialQuery}
              onClearInitialQuery={() => setInitialQuery('')}
            />
          )}

          {currentView === 'documents' && (
            <Documents
              documents={documents}
              onSelectDocument={handleSelectDocument}
              onUploadDocument={(newDoc) => setDocuments((prev) => [newDoc, ...prev])}
              onDeleteDocument={(id) => setDocuments((prev) => prev.filter(d => d.id !== id))}
              showUploadInitial={showUpload}
              onCloseUpload={() => setShowUpload(false)}
            />
          )}

          {currentView === 'analytics' && (
            <AnalyticsView
              topUsers={TOP_USERS}
              topDocs={TOP_DOCUMENTS_BY_QUERIES}
              stats={STATS}
              onSelectQueryPlaceholder={handleSelectQueryPlaceholder}
            />
          )}

          {/* Fallback stubs for other view directories */}
          {['collections', 'configs', 'users', 'integrations', 'feedback'].includes(currentView) && renderStubView()}
        </>
      )}

    </div>
  );
}
