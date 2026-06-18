import React, { useState } from 'react';
import { Search, FileText, Trash2, Eye, Download, Upload, Loader2, X, AlertTriangle, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { Document } from '../types';
import { api } from '../api';

interface DocumentsProps {
  documents: Document[];
  onSelectDocument: (doc: Document) => void;
  onUploadDocument: (newDoc: Document) => void;
  onDeleteDocument: (id: string) => void;
  showUploadInitial?: boolean;
  onCloseUpload?: () => void;
}

export default function Documents({
  documents,
  onSelectDocument,
  onUploadDocument,
  onDeleteDocument,
  showUploadInitial = false,
  onCloseUpload
}: DocumentsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedCollection, setSelectedCollection] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [showUploadModal, setShowUploadModal] = useState(showUploadInitial);
  
  // Simulated uploading States
  const [dragActive, setDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadPercent, setUploadPercent] = useState(0);
  const [uploadedFileName, setUploadedFileName] = useState('');

  // Collect distinct options
  const collections = ['all', 'HR Policies', 'Product Docs', 'IT Policies', 'Reports', 'Engineering', 'Finance'];
  const docTypes = ['all', 'pdf', 'docx', 'md', 'xlsx'];

  // Filtering Logic
  const filteredDocs = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || doc.type === selectedType;
    const matchesColl = selectedCollection === 'all' || doc.collection === selectedCollection;
    return matchesSearch && matchesType && matchesColl;
  });

  const itemsPerPage = 8;
  const totalPages = Math.ceil(filteredDocs.length / itemsPerPage) || 1;
  const displayedDocs = filteredDocs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // File Upload Handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFileReal = async (file: File) => {
    setIsUploading(true);
    setUploadedFileName(file.name);
    setUploadPercent(10); // show a tiny bit of progress
    
    // Fake progress interval while waiting
    const progressInterval = setInterval(() => {
      setUploadPercent((old) => (old < 90 ? old + 5 : old));
    }, 500);

    try {
      const newDoc = await api.uploadDocument(file);
      clearInterval(progressInterval);
      setUploadPercent(100);
      
      // Delay closing slightly so user sees 100%
      setTimeout(() => {
        onUploadDocument(newDoc);
        setIsUploading(false);
        setUploadPercent(0);
        setUploadedFileName('');
        setShowUploadModal(false);
        if (onCloseUpload) onCloseUpload();
      }, 500);
      
    } catch (err) {
      clearInterval(progressInterval);
      console.error(err);
      setIsUploading(false);
      alert('Failed to upload document');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      processFileReal(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      processFileReal(file);
    }
  };

  return (
    <div className="flex-1 min-h-screen bg-slate-50 text-slate-800 p-8 pl-72">
      
      {/* Page Title */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Documents</h2>
          <p className="text-slate-500 text-sm mt-0.5 font-medium">Manage and explore your corporate knowledge documents</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-4.5 py-2.5 rounded-lg flex items-center gap-2 shadow-sm hover:shadow transition-all cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Document</span>
        </button>
      </div>
 
      {/* Filter Toolbar Section */}
      <div className="bg-white border border-slate-200 rounded-xl p-4.5 mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between shadow-xs">
        
        {/* Keyword Search */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search documents..."
            className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-lg py-2 pl-9 pr-4 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 hover:border-slate-350 transition-all font-sans"
          />
        </div>
 
        {/* Dropdowns filters */}
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
          
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg py-1 px-2.5 text-[11px] text-slate-400 font-bold">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-bold uppercase tracking-wider text-[9px]">Filters:</span>
          </div>
 
          {/* Type Selector */}
          <div className="relative">
            <select
              value={selectedType}
              onChange={(e) => {
                setSelectedType(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-50 border border-slate-200 hover:border-slate-300 text-xs text-slate-600 font-medium rounded-lg py-2 pl-3.5 pr-8 focus:outline-none transition-colors cursor-pointer appearance-none"
            >
              {docTypes.map((t) => (
                <option key={t} value={t}>
                  {t === 'all' ? 'All Types' : t.toUpperCase()}
                </option>
              ))}
            </select>
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-[8px] text-slate-400">▼</div>
          </div>
 
          {/* Collections Selector */}
          <div className="relative">
            <select
              value={selectedCollection}
              onChange={(e) => {
                setSelectedCollection(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-50 border border-slate-200 hover:border-slate-300 text-xs text-slate-600 font-medium rounded-lg py-2 pl-3.5 pr-8 focus:outline-none transition-colors cursor-pointer appearance-none"
            >
              {collections.map((c) => (
                <option key={c} value={c}>
                  {c === 'all' ? 'All Collections' : c}
                </option>
              ))}
            </select>
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-[8px] text-slate-400">▼</div>
          </div>
        </div>
 
      </div>
 
      {/* Main Documents Table Grid */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs flex flex-col justify-between min-h-[480px]">
        
        <div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 text-xs font-bold font-mono tracking-wider bg-slate-50/50 select-none">
                  <th className="py-3.5 px-5 uppercase">Document</th>
                  <th className="py-3.5 px-3 uppercase">Type</th>
                  <th className="py-3.5 px-3 uppercase">Collection</th>
                  <th className="py-3.5 px-3 uppercase">Chunks</th>
                  <th className="py-3.5 px-3 uppercase">Status</th>
                  <th className="py-3.5 px-3 uppercase">Uploaded</th>
                  <th className="py-3.5 px-5 uppercase text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {displayedDocs.length > 0 ? (
                  displayedDocs.map((doc) => {
                    // Custom extensions colors (higher visibility on light backgrounds)
                    const extColors: Record<string, string> = {
                      pdf: 'text-rose-600 bg-rose-50 border-rose-200/60',
                      docx: 'text-blue-600 bg-blue-50 border-blue-250/60',
                      md: 'text-amber-700 bg-amber-50 border-amber-250/60',
                      xlsx: 'text-emerald-700 bg-emerald-50 border-emerald-250/60'
                    };
                    const colorClass = extColors[doc.type] || 'text-slate-500 bg-slate-100 border-slate-200';
 
                    return (
                      <tr 
                        key={doc.id} 
                        className="text-sm text-slate-600 hover:bg-slate-50/70 group transition-colors cursor-pointer"
                        onClick={() => onSelectDocument(doc)}
                      >
                        {/* File Name */}
                        <td className="py-3 px-5 font-semibold group-hover:text-slate-900 transition-colors">
                          <div className="flex items-center gap-3.5">
                            <div className={`w-8 h-8 rounded border flex items-center justify-center font-black text-[10px] ${colorClass}`}>
                              {doc.type.toUpperCase()}
                            </div>
                            <div className="flex flex-col">
                              <span className="truncate max-w-[210px] block font-medium">{doc.name}</span>
                              <span className="text-[10px] text-slate-400 font-medium">{doc.size}</span>
                            </div>
                          </div>
                        </td>
 
                        {/* File Extension Type */}
                        <td className="py-3 px-3">
                          <span className="text-xs font-mono font-bold uppercase text-slate-400">
                            {doc.type}
                          </span>
                        </td>
 
                        {/* Collection Category */}
                        <td className="py-3 px-3">
                          <span className="text-xs text-slate-600 font-medium bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-md">
                            {doc.collection}
                          </span>
                        </td>
 
                        {/* Chunk Number count */}
                        <td className="py-3 px-3 font-mono text-xs text-slate-500 font-medium">
                          {doc.chunks ? doc.chunks.toLocaleString() : '—'}
                        </td>
 
                        {/* Index Processing Status */}
                        <td className="py-3 px-3">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            doc.status === 'Processed' 
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/50 shadow-xs' 
                              : 'bg-amber-50 text-amber-700 border border-amber-200/50'
                          }`}>
                            {doc.status === 'Processing' && (
                              <Loader2 className="w-2.5 h-2.5 animate-spin mr-1 text-amber-500" />
                            )}
                            {doc.status}
                          </span>
                        </td>
 
                        {/* Time stamp */}
                        <td className="py-3 px-3 text-xs text-slate-450 font-medium">
                          {doc.uploadedAt}
                        </td>
 
                        {/* Operations Actions row */}
                        <td className="py-3 px-5 text-center" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => onSelectDocument(doc)}
                              title="Deep scan text & read"
                              className="p-1.5 rounded text-slate-400 hover:text-blue-600 hover:bg-slate-100 transition-colors cursor-pointer"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => onDeleteDocument(doc.id)}
                              title="Erase from server"
                              className="p-1.5 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
 
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={7} className="py-20 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <AlertTriangle className="w-10 h-10 text-slate-300 mb-3" />
                        <h4 className="text-slate-700 font-bold text-sm">No documents matching filters</h4>
                        <p className="text-xs text-slate-400 mt-1">Try resetting search keywords or uploading a new PDF dossier</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
 
        {/* Pagination bar */}
        {filteredDocs.length > 0 && (
          <div className="flex justify-between items-center px-5 py-4.5 border-t border-slate-100 bg-slate-50/50 text-xs text-slate-400 select-none font-medium">
            <span>
              Showing <strong className="text-slate-800">{(currentPage - 1) * itemsPerPage + 1}</strong> to{' '}
              <strong className="text-slate-800">
                {Math.min(currentPage * itemsPerPage, filteredDocs.length)}
              </strong>{' '}
              of <strong className="text-slate-800">{filteredDocs.length}</strong> items
            </span>
 
            <div className="flex items-center gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
                className="p-1.5 rounded bg-white border border-slate-200 text-slate-500 hover:text-slate-850 disabled:pointer-events-none disabled:opacity-40 shadow-xs hover:border-slate-300 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setCurrentPage(p)}
                  className={`w-7 h-7 rounded text-xs font-bold transition-all cursor-pointer ${
                    p === currentPage
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-400 hover:text-slate-800'
                  }`}
                >
                  {p}
                </button>
              ))}
 
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
                className="p-1.5 rounded bg-white border border-slate-200 text-slate-500 hover:text-slate-850 disabled:pointer-events-none disabled:opacity-40 shadow-xs hover:border-slate-300 transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
 
      </div>
 
      {/* Simulated Document Upload Modal Dialog overlay */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-250 rounded-2xl w-full max-w-lg shadow-xl overflow-hidden">
            
            {/* Modal Heading Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <div className="flex items-center gap-2 select-none">
                <Upload className="w-4.5 h-4.5 text-blue-600 animate-bounce" />
                <h3 className="font-bold text-slate-900 tracking-tight">Upload Document Chunks</h3>
              </div>
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  if (onCloseUpload) onCloseUpload();
                }}
                className="text-slate-400 hover:text-slate-800 p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
 
            {/* Modal Content Body */}
            <div className="p-6">
              
              {!isUploading ? (
                /* Dragzone area drop */
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
                    dragActive 
                      ? 'border-blue-500 bg-blue-50/50 shadow-xs' 
                      : 'border-slate-200 hover:border-blue-500 bg-slate-50 hover:bg-blue-50/10'
                  }`}
                >
                  <input
                    type="file"
                    id="file-upload-input"
                    multiple={false}
                    accept=".pdf,.docx,.md,.xlsx"
                    onChange={handleFileInput}
                    className="hidden"
                  />
                  <label htmlFor="file-upload-input" className="cursor-pointer">
                    <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-650 border border-blue-100 flex items-center justify-center mx-auto mb-4.5">
                      <Upload className="w-5 h-5 text-blue-650" />
                    </div>
                    <span className="block text-sm font-bold text-slate-800 mb-1.5">
                      Drag & Drop files here, or <span className="text-blue-600 hover:underline">Browse</span>
                    </span>
                    <span className="block text-xs text-slate-400">
                      Supports PDF, Word (DOCX), Markdown (MD), and Excel (XLSX) volumes
                    </span>
                    <span className="block text-[10px] text-slate-400 uppercase font-mono tracking-wider mt-4 font-bold">
                      Max file size: 25 MB
                    </span>
                  </label>
                </div>
              ) : (
                /* Processing Upload increments */
                <div className="py-8 text-center flex flex-col items-center">
                  <div className="relative w-16 h-16 mb-5 flex items-center justify-center">
                    <Loader2 className="w-full h-full text-blue-600 animate-spin absolute" />
                    <FileText className="w-6 h-6 text-slate-400" />
                  </div>
                  
                  <h4 className="text-sm font-bold text-slate-800 truncate max-w-[280px] mb-1">
                    Indexing: {uploadedFileName}
                  </h4>
                  <p className="text-xs text-slate-450 font-medium">Converting vectors & loading chunks into system memory...</p>
                  
                  {/* Progress Line */}
                  <div className="w-full max-w-sm bg-slate-100 rounded-full h-2 mt-6 overflow-hidden">
                    <div 
                      className="bg-blue-600 h-full rounded-full transition-all duration-150"
                      style={{ width: `${uploadPercent}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-slate-500 font-mono font-bold mt-2.5 block">
                    {uploadPercent}% COMPLETED
                  </span>
                </div>
              )}
 
              {/* Warning/Info message */}
              <div className="mt-5 p-3.5 rounded-xl bg-blue-50 border border-blue-100 text-xs text-slate-500 leading-normal font-medium">
                💡 Documents uploaded here are automatically processed by our natural language parser and vectorized into contextual semantic chunks.
              </div>
 
            </div>
 
          </div>
        </div>
      )}
 
    </div>
  );
}
