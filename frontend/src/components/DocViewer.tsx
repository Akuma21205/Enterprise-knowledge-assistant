import { useState } from 'react';
import { ArrowLeft, ZoomIn, ZoomOut, Download, Maximize2, FileText, Send, ChevronLeft, ChevronRight, HelpCircle, CornerDownLeft, Sparkles, Check } from 'lucide-react';
import { Document } from '../types';

interface DocViewerProps {
  document: Document;
  onBack: () => void;
}

export default function DocViewer({ document, onBack }: DocViewerProps) {
  const [currentPage, setCurrentPage] = useState(12);
  const totalPages = 78;
  const [zoomPercent, setZoomPercent] = useState(100);
  const [rightChatPrompt, setRightChatPrompt] = useState('What is the maternity leave policy?');
  const [isAnswering, setIsAnswering] = useState(false);
  
  // Document-specific chat logs
  const [chatLogs, setChatLogs] = useState<Array<{ sender: 'user' | 'assistant'; text: string }>>([
    {
      sender: 'user',
      text: 'What is the maternity leave policy?'
    },
    {
      sender: 'assistant',
      text: 'Eligible female employees are entitled to 26 weeks of maternity leave with full pay. The leave can be availed 8 weeks before the expected delivery date.\n\nSource: Page 12, Clause 4.2.1'
    }
  ]);

  // Handle zooming
  const handleZoom = (type: 'in' | 'out') => {
    if (type === 'in' && zoomPercent < 150) setZoomPercent(zoomPercent + 10);
    else if (type === 'out' && zoomPercent > 80) setZoomPercent(zoomPercent - 10);
  };

  // Thumbnail list items mock
  const thumbnails = [
    { page: 10, title: '4.1 Code of Conduct' },
    { page: 11, title: '4.1.8 Confidentiality' },
    { page: 12, title: '4.2 Leave Policy' },
    { page: 13, title: '4.2.4 Sick Leave' }
  ];

  // Send doc-specific question answers
  const handleSendQuestion = (text: string) => {
    if (!text.trim() || isAnswering) return;

    const userMessage = { sender: 'user' as const, text };
    setChatLogs((prev) => [...prev, userMessage]);
    setRightChatPrompt('');
    setIsAnswering(true);

    setTimeout(() => {
      let reply = '';
      const lower = text.toLowerCase();
      
      if (lower.includes('leave') || lower.includes('maternity') || lower.includes('policy')) {
        reply = 'Maternity leave provides 26 weeks with full pay. Paternity leave provides 2 weeks. Casual leave is allocated at 12 days per annum while sick leave is capped at 10 days.\n\nReference: Clause 4.2, Page 12-13.';
      } else if (lower.includes('conduct') || lower.includes('behavior') || lower.includes('rules')) {
        reply = 'Employees must maintain highly professional behaviour and follow compliance guidelines mentioned in Clause 4.1. Misconduct may invoke immediate disciplinary action.\n\nReference: Page 10.';
      } else {
        reply = `I parsed the active document (${document.name}).

We found entries relating to your query on Page ${currentPage}. We suggest looking at Clause 4.2 for Leave Policies or consulting HR representatives.`;
      }

      setChatLogs((prev) => [...prev, { sender: 'assistant', text: reply }]);
      setIsAnswering(false);
    }, 1200);
  };

  return (
    <div className="flex-1 min-h-screen bg-[#060911] text-gray-100 flex flex-col pl-64">
      
      {/* Upper Breadcrumbs & PDF Toolbar */}
      <div className="h-16 border-b border-[#161d2d] bg-[#080c14] flex items-center justify-between px-6 select-none shrink-0">
        
        {/* Back and Breadcrumbs */}
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-1.5 rounded-lg border border-[#161d2d] hover:border-blue-500/30 text-gray-400 hover:text-white hover:bg-[#111726]/80 transition-all cursor-pointer flex items-center gap-1 text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <span className="hover:text-gray-300 cursor-pointer" onClick={onBack}>Documents</span>
              <span className="text-gray-600">/</span>
              <span className="text-slate-200 truncate max-w-[150px] font-medium">{document.name}</span>
            </div>
            <h3 className="text-sm font-bold text-white tracking-tight -mt-0.5">{document.name}</h3>
          </div>
        </div>

        {/* View Range Control Parameters */}
        <div className="flex items-center gap-5">
          {/* Page Index Controls */}
          <div className="flex items-center gap-2 border border-[#161d2d] bg-[#0d1322] rounded-lg px-2.5 py-1 text-xs">
            <button 
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="text-gray-500 hover:text-white disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="text-gray-400 font-mono">
              <strong className="text-white font-black">{currentPage}</strong> / {totalPages}
            </span>
            <button 
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="text-gray-500 hover:text-white disabled:opacity-30 cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Zoom Adjust and Actions */}
          <div className="flex items-center gap-2">
            <div className="flex items-center border border-[#161d2d] bg-[#0d1322] rounded-lg text-xs overflow-hidden">
              <button 
                onClick={() => handleZoom('out')}
                className="p-1.5 text-gray-400 hover:text-white hover:bg-[#111726] border-r border-[#161d2d] cursor-pointer"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="px-2.5 font-mono text-gray-300 font-semibold">{zoomPercent}%</span>
              <button 
                onClick={() => handleZoom('in')}
                className="p-1.5 text-gray-400 hover:text-white hover:bg-[#111726] border-l border-[#161d2d] cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            <button className="p-1.5 rounded-lg border border-[#161d2d] hover:border-blue-500/30 text-gray-400 hover:text-white hover:bg-[#111726]/80 cursor-pointer">
              <Download className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-lg border border-[#161d2d] hover:border-blue-500/30 text-gray-400 hover:text-white hover:bg-[#111726]/80 cursor-pointer">
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Workspace Arena: Left Thumb Drawer, Central Scanned PDF Paper, Right Sidebar Chat */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Workspace Segment 1: Left Thumbnail Panel Drawer */}
        <div className="w-48 bg-[#080c14] border-r border-[#161d2d] py-5 px-3 flex flex-col gap-4 overflow-y-auto select-none shrink-0">
          <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider px-2 block mb-1">
            Page Previews
          </span>

          <div className="space-y-4">
            {thumbnails.map((thumb) => {
              const isActive = currentPage === thumb.page;
              return (
                <div
                  key={thumb.page}
                  onClick={() => setCurrentPage(thumb.page)}
                  className="flex flex-col gap-1.5 cursor-pointer group"
                >
                  {/* Miniature Virtual Paper Layout */}
                  <div className={`aspect-[3/4] rounded-lg border bg-[#0d1322] p-2 flex flex-col justify-between transition-all relative ${
                    isActive 
                      ? 'border-blue-500 bg-[#121929] ring-2 ring-blue-500/20 scale-[1.02]' 
                      : 'border-[#161d2d] hover:border-[#21293e]'
                  }`}>
                    {/* Fake structural line segments matching index */}
                    <div className="space-y-1">
                      <div className="h-1.5 w-1/2 bg-blue-500/20 rounded" />
                      <div className="h-1 w-full bg-gray-700/40 rounded" />
                      <div className="h-1 w-5/6 bg-gray-700/40 rounded" />
                      <div className="h-1 w-3/4 bg-gray-700/40 rounded" />
                    </div>
                    
                    <div className="flex items-center justify-between text-[9px] font-bold font-mono text-gray-500 group-hover:text-gray-300">
                      <span>P. {thumb.page}</span>
                      {isActive && <Check className="w-2.5 h-2.5 text-blue-400" />}
                    </div>
                  </div>
                  <span className={`text-[10px] truncate px-1 font-medium transition-colors ${
                    isActive ? 'text-blue-400' : 'text-gray-500 group-hover:text-gray-300'
                  }`}>
                    {thumb.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Workspace Segment 2: Central Text Scrolling Viewer Pane */}
        <div className="flex-1 bg-[#060911] p-8 overflow-y-auto flex justify-center">
          <div 
            className="w-full max-w-2xl bg-white text-gray-900 rounded-xl shadow-2xl p-12 select-text transition-transform duration-300 select-none min-h-[750px] relative origin-top"
            style={{ transform: `scale(${zoomPercent / 100})` }}
          >
            {/* Page Header Info */}
            <div className="border-b border-gray-200 pb-4 mb-8 flex justify-between items-center text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">
              <span>Section 4: HR Guidelines</span>
              <span>Page {currentPage} of {totalPages}</span>
            </div>

            {/* Structured Handbook text */}
            <div className="space-y-6 select-text text-gray-800 leading-relaxed font-sans">
              
              <div className="text-center mb-10">
                <span className="text-blue-600 font-mono text-xs uppercase tracking-widest font-black block mb-2">
                  Enterprise Documentation Dossier
                </span>
                <h1 className="text-3xl font-extrabold text-gray-950 tracking-tight">Employee Handbook</h1>
                <div className="w-12 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
              </div>

              {currentPage === 12 ? (
                <>
                  <h2 className="text-xl font-bold text-gray-950 font-sans tracking-tight">4.2 Leave Policy</h2>
                  
                  <div className="mt-4 p-4.5 rounded-lg bg-blue-50 border-l-4 border-blue-600 text-sm text-gray-800 leading-normal">
                    <h3 className="font-extrabold text-blue-900 mb-1">4.2.1 Maternity Leave</h3>
                    <p>
                      Eligible female employees are entitled to <strong className="text-gray-950 font-bold">26 weeks of maternity leave with full pay</strong>. The leave can be availed 8 weeks before the expected delivery date and the rest can be taken post-delivery.
                    </p>
                  </div>

                  <div className="mt-5 text-sm space-y-3">
                    <h3 className="font-extrabold text-gray-950">4.2.2 Paternity Leave</h3>
                    <p>
                      Eligible male employees are entitled to <strong className="text-gray-950 font-medium">2 weeks of paternity leave with full pay</strong>, which can be availed in up to two phases within 6 months of the child’s birth date.
                    </p>
                  </div>

                  <div className="mt-5 text-sm space-y-3">
                    <h3 className="font-extrabold text-gray-950">4.2.3 Casual Leave</h3>
                    <p>
                      All full-time company employees are authorized a standard quota of <strong className="text-gray-950 font-medium">12 working days of casual leave</strong> per active calendar year.
                    </p>
                  </div>

                  <div className="mt-5 text-sm space-y-3">
                    <h3 className="font-extrabold text-gray-950">4.2.4 Sick Leave</h3>
                    <p>
                      Employees are credited with <strong className="text-gray-950 font-medium font-bold">10 days of sick leave per annum</strong>. Medical verification certificates are required for events exceeding 3 continuous working days.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-gray-950 font-sans tracking-tight">
                    {thumbnails.find(t => t.page === currentPage)?.title || 'General Clause Document'}
                  </h2>
                  <p className="text-sm">
                    This subsection details policy clauses associated with active corporate procedures. All information displayed here is indexed and searchable across the EKA neural vectors database.
                  </p>
                  <p className="text-sm text-gray-500">
                    To review specific guidelines related to Leave and Vacation policies, please proceed back to <strong className="text-blue-600 hover:underline cursor-pointer" onClick={() => setCurrentPage(12)}>Page 12 (Clause 4.2)</strong>.
                  </p>
                </>
              )}

            </div>

            {/* Bottom watermark */}
            <div className="absolute bottom-6 left-12 right-12 border-t border-gray-100 pt-3 flex justify-between items-center text-[10px] text-gray-400 font-mono">
              <span>CONFIDENTIAL - INTERNAL COMPANY USE</span>
              <span>© {new Date().getFullYear()} EKA INTEL</span>
            </div>

          </div>
        </div>

        {/* Workspace Segment 3: Right Sidebar Chat Area */}
        <div className="w-[340px] bg-[#080c14] border-l border-[#161d2d] flex flex-col justify-between shrink-0">
          
          <div className="p-5 border-b border-[#161d2d] select-none">
            <div className="flex items-center gap-1.5 text-blue-400 mb-1">
              <Sparkles className="w-4 h-4" />
              <span className="text-[10px] uppercase font-bold tracking-wider">Context Assistant</span>
            </div>
            <h3 className="font-bold text-white text-sm tracking-tight">Ask about this document</h3>
          </div>

          {/* Doc Chat History thread */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {chatLogs.map((msg, idx) => {
              const isUser = msg.sender === 'user';
              return (
                <div key={idx} className={`flex flex-col gap-1.5 ${isUser ? 'items-end' : 'items-start'}`}>
                  <span className="text-[9px] uppercase font-bold text-gray-500 font-mono">
                    {isUser ? 'You' : 'EKA Assistant'}
                  </span>
                  <div className={`text-xs p-3.5 rounded-xl leading-relaxed ${
                    isUser 
                      ? 'bg-[#18233c] text-white rounded-tr-none border border-[#212f4e]' 
                      : 'bg-[#0d1322] text-gray-300 rounded-tl-none border border-[#161d2d]'
                  }`}>
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              );
            })}

            {isAnswering && (
              <div className="flex flex-col gap-1.5 items-start">
                <span className="text-[9px] uppercase font-bold text-gray-500 font-mono">EKA Assistant</span>
                <div className="bg-[#0d1322] border border-[#161d2d] text-xs text-gray-400 p-3.5 rounded-xl rounded-tl-none flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
          </div>

          {/* Suggestion chip and Input container */}
          <div className="p-4 border-t border-[#161d2d] space-y-3 bg-[#0c101c]/80 select-none">
            
            <button
              onClick={() => handleSendQuestion('Compare with other leave policies')}
              className="w-full text-left bg-[#0d1322] hover:bg-[#111726] border border-[#161d2d] hover:border-blue-900/30 text-[11px] text-gray-400 hover:text-white py-2 px-3 rounded-lg transition-all flex items-center justify-between cursor-pointer"
            >
              <span>Compare with other leave policies</span>
              <ChevronRight className="w-3 h-3 text-gray-500" />
            </button>

            {/* Input field */}
            <div className="relative">
              <input
                type="text"
                value={rightChatPrompt}
                onChange={(e) => setRightChatPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendQuestion(rightChatPrompt)}
                placeholder="Ask about this document..."
                className="w-full bg-[#0d1322] border border-[#21293e] focus:border-blue-500 text-xs text-white rounded-lg py-2.5 pl-3.5 pr-10 focus:outline-none focus:ring-0"
              />
              <button
                onClick={() => handleSendQuestion(rightChatPrompt)}
                disabled={!rightChatPrompt.trim() || isAnswering}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-blue-600 hover:bg-blue-500 disabled:bg-[#161d2d] text-white rounded-md cursor-pointer transition-colors"
              >
                <Send className="w-3 h-3" />
              </button>
            </div>
            
            <div className="flex items-center gap-1.5 text-[8px] text-gray-500 font-mono ml-0.5">
              <CornerDownLeft className="w-2.5 h-2.5" />
              <span>PRESS ENTER FOR CONTEXT CHAT</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
