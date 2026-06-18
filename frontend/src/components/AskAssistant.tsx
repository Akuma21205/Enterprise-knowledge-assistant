import React, { useState, useRef, useEffect } from 'react';
import { Send, ThumbsUp, ThumbsDown, History, Sparkles, FileText, ChevronRight, CornerDownLeft, Loader2, ArrowLeftRight } from 'lucide-react';
import { ChatMessage, Document } from '../types';
import { api } from '../api';

interface AskAssistantProps {
  chatHistory: ChatMessage[];
  onAddMessage: (msg: ChatMessage) => void;
  selectedModel: string;
  availableDocs: Document[];
  onSelectDocumentByName: (name: string) => void;
  initialQuery?: string;
  onClearInitialQuery?: () => void;
}

export default function AskAssistant({
  chatHistory,
  onAddMessage,
  selectedModel,
  availableDocs,
  onSelectDocumentByName,
  initialQuery,
  onClearInitialQuery
}: AskAssistantProps) {
  const [prompt, setPrompt] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  
  // Keep track of current query metadata
  const [metaModel, setMetaModel] = useState(selectedModel);
  const [metaResponseTime, setMetaResponseTime] = useState('2.45s');
  const [metaTokensUsed, setMetaTokensUsed] = useState(1248);
  const [feedbackGiven, setFeedbackGiven] = useState<'up' | 'down' | null>(null);

  // Active sources linked to the latest assistant message
  const [activeSources, setActiveSources] = useState<Array<{ name: string; relevance: number; details: string }>>([
    { name: 'Work_From_Home_Policy.pdf', relevance: 0.92, details: 'Page 12' },
    { name: 'Employee_Handbook.pdf', relevance: 0.85, details: 'Page 45' }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isThinking]);

  // Handle preset query passed from other tabs (like clicking Top Queries on Overview)
  useEffect(() => {
    if (initialQuery) {
      setPrompt(initialQuery);
      if (onClearInitialQuery) {
        onClearInitialQuery();
      }
    }
  }, [initialQuery]);

  // Execute Search & Generate AI answer
  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isThinking) return;

    // 1. Add User Message
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    onAddMessage(userMsg);
    setPrompt('');
    setIsThinking(true);
    setFeedbackGiven(null);
    setMetaModel(selectedModel);

    // 2. Query Backend API
    try {
      const response = await api.askQuestion(textToSend);
      
      // 3. Formulate Assistant message
      const assistantMsg: ChatMessage = {
        ...response,
        // Override timestamp to user's local time
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      onAddMessage(assistantMsg);
      setIsThinking(false);

      // 4. Update panel metadata
      setMetaResponseTime(response.latency_ms ? `${(response.latency_ms / 1000).toFixed(2)}s` : 'Unknown');
      setMetaTokensUsed(0); // Optional: if you add tokens tracking to backend

      // Map citations into source side-panel list
      if (response.citations && response.citations.length > 0) {
        const generatedSources = response.citations.map((cit: string, i: number) => ({
          name: cit,
          relevance: Number((0.95 - i * 0.08 - Math.random() * 0.05).toFixed(2)), // mock relevance score
          details: response.sources ? (response.sources[i] || 'Page 1') : 'Page 1'
        }));
        setActiveSources(generatedSources);
      } else {
        setActiveSources([]);
      }
    } catch (error) {
      console.error(error);
      const errorMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        text: "I'm sorry, I couldn't reach the knowledge backend. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      onAddMessage(errorMsg);
      setIsThinking(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      handleSend(prompt);
    }
  };

  return (
    <div className="flex-1 min-h-screen bg-slate-50 text-slate-800 flex p-8 pl-72 gap-6">
      
      {/* Main Chat Conversation Core */}
      <div className="flex-1 flex flex-col justify-between max-w-[calc(100%-350px)]">
        
        {/* Chat Header */}
        <div className="flex justify-between items-center pb-5 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Ask Assistant</h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">Get instant references and validated answers from company documents</p>
          </div>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className={`flex items-center gap-2 text-xs font-semibold py-1.5 px-3 rounded-lg border transition-all cursor-pointer ${
              showHistory 
                ? 'bg-blue-50 text-blue-600 border-blue-200 shadow-xs' 
                : 'text-slate-500 hover:text-slate-850 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>History</span>
          </button>
        </div>
 
        {/* Messaging Logs Thread */}
        <div className="flex-1 overflow-y-auto py-6 space-y-6 max-h-[calc(100vh-250px)]">
          {chatHistory.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div 
                key={msg.id} 
                className={`flex gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {/* Avatar */}
                {!isUser && (
                  <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm h-fit shadow-xs">
                    AI
                  </div>
                )}
 
                {/* Message body */}
                <div className={`max-w-[85%] rounded-xl p-4 leading-relaxed shadow-xs ${
                  isUser 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 rounded-tl-none border border-slate-200/90'
                }`}>
                  <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
 
                  {/* Metadata & Actions */}
                  <div className={`flex justify-between items-center mt-3 pt-2.5 border-t text-[10px] ${
                    isUser ? 'border-white/10 text-blue-100' : 'border-slate-100 text-slate-400'
                  }`}>
                    <span className="font-mono">{msg.timestamp}</span>
                    
                    {!isUser && msg.citations && msg.citations.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 items-center">
                        <span className="font-bold text-[9px] text-slate-400 uppercase mr-1">Sources:</span>
                        {msg.citations.map((cit, idx) => (
                          <button
                            key={idx}
                            onClick={() => onSelectDocumentByName(cit)}
                            className="bg-slate-50 hover:bg-blue-50 text-blue-600 hover:text-blue-700 hover:border-blue-300 border border-slate-200 rounded px-1.5 py-0.5 font-sans font-medium text-[10px] transition-all cursor-pointer flex items-center gap-1"
                          >
                            <FileText className="w-2.5 h-2.5" />
                            <span>{cit} ({msg.sources ? msg.sources[idx] : 'Page 1'})</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
 
                {isUser && (
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm h-fit shadow-xs">
                    U
                  </div>
                )}
              </div>
            );
          })}
 
          {/* Thinking loading animation */}
          {isThinking && (
            <div className="flex gap-4 justify-start">
              <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm h-fit shadow-xs">
                AI
              </div>
              <div className="bg-white border border-slate-200/90 rounded-xl rounded-tl-none p-4 max-w-[300px] shadow-xs">
                <div className="flex items-center gap-3">
                  <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
                  <span className="text-xs text-slate-500 font-medium font-sans">Scanning enterprise context...</span>
                </div>
              </div>
            </div>
          )}
 
          <div ref={messagesEndRef} />
        </div>
 
        {/* Floating suggestion chips (only if prompt is empty) */}
        {!prompt && (
          <div className="flex flex-wrap gap-2 py-2 mb-2 select-none">
            {[
              'What is the leave policy for maternity leave?',
              'How to reset my VPN password?',
              'What are the security guidelines for remote work?'
            ].map((suggest, sIdx) => (
              <button
                key={sIdx}
                onClick={() => setPrompt(suggest)}
                className="bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 border border-slate-200 hover:border-blue-300 text-xs py-1.5 px-3 rounded-lg transition-all cursor-pointer shadow-xs"
              >
                {suggest}
              </button>
            ))}
          </div>
        )}
 
        {/* Input box */}
        <form onSubmit={handleFormSubmit} className="relative mt-2">
          <div className="relative flex items-center bg-white border border-slate-200 focus-within:border-blue-500 rounded-xl py-3 pl-4 pr-12 transition-all shadow-xs">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask a follow-up question..."
              className="w-full bg-transparent text-sm text-slate-850 placeholder-slate-400 focus:outline-none focus:ring-0 pr-4 font-sans"
            />
            <button
              type="submit"
              disabled={!prompt.trim() || isThinking}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed text-white p-2.5 rounded-lg transition-all cursor-pointer shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-1.5 text-[9px] text-slate-400 font-mono mt-1.5 ml-1 select-none font-bold">
            <CornerDownLeft className="w-2.5 h-2.5" />
            <span>PRESS ENTER TO QUERY MODEL</span>
          </div>
        </form>
 
      </div>
 
      {/* Right Sidebar Widget Panels */}
      <div className="w-[300px] flex flex-col gap-5 select-none shrink-0">
        
        {/* Segment 1: Sources */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Sources</h3>
            <span className="bg-blue-50 text-blue-600 font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-100">
              {activeSources.length}
            </span>
          </div>
 
          <div className="space-y-3">
            {activeSources.map((src, i) => (
              <div 
                key={i} 
                onClick={() => onSelectDocumentByName(src.name)}
                className="p-3 bg-slate-50 border border-slate-200 hover:border-blue-300 rounded-lg cursor-pointer hover:bg-blue-50/10 transition-all group"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2 truncate pr-2.5">
                    <FileText className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs font-bold text-slate-700 group-hover:text-blue-600 transition-colors truncate">
                      {src.name}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-black text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded border border-emerald-100 font-medium">
                    {src.relevance}
                  </span>
                </div>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-[10px] text-slate-400 font-mono font-medium">{src.details}</span>
                  <span className="text-[9px] font-bold text-blue-600 group-hover:translate-x-0.5 transition-all flex items-center gap-0.5">
                    View Doc <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
 
          <button 
            onClick={() => onSelectDocumentByName(activeSources[0]?.name || 'Employee_Handbook.pdf')}
            className="w-full mt-4 text-center py-2 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-lg text-xs font-semibold text-slate-500 hover:text-slate-800 transition-all cursor-pointer"
          >
            View all sources
          </button>
        </div>
 
        {/* Segment 2: Conversation Details */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs hover:border-slate-300 transition-all">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Conversation Details</h3>
          
          <div className="space-y-3.5 divide-y divide-slate-100">
            <div className="flex justify-between items-center text-xs pt-1">
              <span className="text-slate-400 font-medium">Model</span>
              <span className="font-mono font-bold text-slate-700 bg-slate-50 px-2.5 py-0.5 rounded border border-slate-200">
                {metaModel}
              </span>
            </div>
            
            <div className="flex justify-between items-center text-xs pt-3">
              <span className="text-slate-400 font-medium">Response Time</span>
              <span className="font-mono font-bold text-slate-700">
                {metaResponseTime}
              </span>
            </div>
 
            <div className="flex justify-between items-center text-xs pt-3">
              <span className="text-slate-400 font-medium">Tokens Used</span>
              <span className="font-mono font-bold text-slate-700">
                {metaTokensUsed.toLocaleString()}
              </span>
            </div>
          </div>
 
          {/* Feedback buttons */}
          <div className="flex gap-2.5 mt-5 pt-4 border-t border-slate-100">
            <button
              onClick={() => setFeedbackGiven('up')}
              className={`flex-1 flex items-center justify-center gap-2 border rounded-lg py-2 text-xs font-bold transition-all cursor-pointer ${
                feedbackGiven === 'up' 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-350 shadow-xs' 
                  : 'text-slate-550 border-slate-200 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>Helpful</span>
            </button>
            <button
              onClick={() => setFeedbackGiven('down')}
              className={`flex-1 flex items-center justify-center gap-2 border rounded-lg py-2 text-xs font-bold transition-all cursor-pointer ${
                feedbackGiven === 'down' 
                  ? 'bg-rose-50 text-rose-700 border-rose-350 shadow-xs' 
                  : 'text-slate-550 border-slate-200 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <ThumbsDown className="w-3.5 h-3.5" />
              <span>Unhelpful</span>
            </button>
          </div>
        </div>
 
      </div>
 
    </div>
  );
}
