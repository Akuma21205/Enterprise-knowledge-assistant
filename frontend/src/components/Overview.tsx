import { useState } from 'react';
import { FileText, FolderPlus, Database, Search, ArrowUpRight, TrendingUp, HelpCircle, ArrowRight } from 'lucide-react';
import { Document, QueryLog, StatsOverview } from '../types';

interface OverviewProps {
  stats: StatsOverview;
  recentDocs: Document[];
  topQueries: QueryLog[];
  onOpenUpload: () => void;
  onNavigateToView: (viewId: 'overview' | 'ask' | 'documents' | 'collections' | 'analytics' | 'configs' | 'users' | 'integrations' | 'feedback') => void;
  onSelectDocument: (doc: Document) => void;
  onSelectQueryPlaceholder: (queryText: string) => void;
}

export default function Overview({
  stats,
  recentDocs,
  topQueries,
  onOpenUpload,
  onNavigateToView,
  onSelectDocument,
  onSelectQueryPlaceholder
}: OverviewProps) {
  const [hoveredSlice, setHoveredSlice] = useState<string | null>(null);

  // Collections distribution for doughnut chart
  const collectionsData = [
    { name: 'HR Policies', value: 35, color: '#2563eb' }, // Blue
    { name: 'Product Docs', value: 25, color: '#06b6d4' }, // Cyan
    { name: 'Engineering', value: 20, color: '#eab308' }, // Yellow
    { name: 'Finance', value: 10, color: '#a855f7' },     // Purple
    { name: 'Others', value: 10, color: '#64748b' }       // Slate
  ];

  // SVG parameters for doughnut chart
  const radius = 50;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * radius;
  let accumulatedPercent = 0;

  // Query counts for 7 days (May 10 to May 16 as shown in mock)
  const chartPoints = [
    { label: 'May 10', val: 240 },
    { label: 'May 11', val: 560 },
    { label: 'May 12', val: 320 },
    { label: 'May 13', val: 450 },
    { label: 'May 14', val: 380 },
    { label: 'May 15', val: 680 },
    { label: 'May 16', val: 520 },
  ];

  return (
    <div className="flex-1 min-h-screen bg-slate-50 text-slate-800 p-8 pl-72">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Overview</h2>
          <p className="text-slate-500 text-sm mt-0.5 font-medium">Your knowledge hub at a glance</p>
        </div>
        <button
          onClick={onOpenUpload}
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-4.5 py-2.5 rounded-lg flex items-center gap-2 shadow-sm hover:shadow transition-all cursor-pointer"
        >
          <FolderPlus className="w-4 h-4" />
          <span>Upload Document</span>
        </button>
      </div>
 
      {/* Grid: 4 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {/* Card 1: Documents */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-400 hover:shadow-sm transition-all group">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Documents</span>
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-100 group-hover:bg-blue-100 group-hover:scale-105 transition-all">
              <FileText className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="text-2xl font-black text-slate-900">{stats.documents.count.toLocaleString()}</span>
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded flex items-center border border-emerald-100">
              {stats.documents.change}
            </span>
          </div>
        </div>
 
        {/* Card 2: Collections */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-400 hover:shadow-sm transition-all group">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Collections</span>
            <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100 group-hover:bg-indigo-100 group-hover:scale-105 transition-all">
              <Database className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="text-2xl font-black text-slate-900">{stats.collections.count}</span>
            <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100">
              {stats.collections.change}
            </span>
          </div>
        </div>
 
        {/* Card 3: Chunks */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-400 hover:shadow-sm transition-all group">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Chunks</span>
            <div className="p-2 rounded-lg bg-cyan-50 text-cyan-600 border border-cyan-100 group-hover:bg-cyan-100 group-hover:scale-105 transition-all">
              <Database className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="text-2xl font-black text-slate-900">{stats.chunks.count}</span>
            <span className="text-[11px] font-semibold text-cyan-700 bg-cyan-50 px-1.5 py-0.5 rounded border border-cyan-100">
              {stats.chunks.change}
            </span>
          </div>
        </div>
 
        {/* Card 4: Total Queries */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-400 hover:shadow-sm transition-all group">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Queries</span>
            <div className="p-2 rounded-lg bg-pink-50 text-pink-600 border border-pink-100 group-hover:bg-pink-100 group-hover:scale-105 transition-all">
              <HelpCircle className="w-4.5 h-4.5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="text-2xl font-black text-slate-900">{stats.queries.count.toLocaleString()}</span>
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
              {stats.queries.change}
            </span>
          </div>
        </div>
      </div>
 
      {/* Row 2: Recent Activity Table vs Top Collections Doughnut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        
        {/* Left: Recent Activity */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between shadow-xs hover:border-slate-300 transition-all">
          <div>
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-lg font-bold text-slate-800 tracking-tight">Recent Activity</h3>
              <button 
                onClick={() => onNavigateToView('documents')}
                className="text-xs font-bold text-blue-600 hover:text-blue-500 hover:underline flex items-center gap-1 cursor-pointer"
              >
                View all documents
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
 
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 text-xs font-bold font-mono tracking-wider">
                    <th className="pb-3 uppercase">Document</th>
                    <th className="pb-3 uppercase">Status</th>
                    <th className="pb-3 uppercase">Chunks</th>
                    <th className="pb-3 uppercase">Uploaded At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentDocs.slice(0, 5).map((doc) => (
                    <tr 
                      key={doc.id} 
                      onClick={() => onSelectDocument(doc)}
                      className="text-sm text-slate-600 hover:bg-slate-50/80 cursor-pointer group transition-colors"
                    >
                      <td className="py-3 px-1 flex items-center gap-2.5 font-medium group-hover:text-slate-900 transition-colors">
                        <FileText className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
                        <span className="truncate max-w-[180px]">{doc.name}</span>
                      </td>
                      <td className="py-3">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          doc.status === 'Processed' 
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-xs' 
                            : 'bg-amber-50 text-amber-700 border border-amber-100'
                        }`}>
                          {doc.status}
                        </span>
                      </td>
                      <td className="py-3 font-mono text-xs text-slate-500">
                        {doc.chunks ? doc.chunks.toLocaleString() : '—'}
                      </td>
                      <td className="py-3 text-xs text-slate-400 font-medium">
                        {doc.uploadedAt}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
 
        {/* Right: Top Collections Chart */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between shadow-xs hover:border-slate-300 transition-all">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-800 tracking-tight">Top Collections</h3>
              <button 
                onClick={() => onNavigateToView('collections')}
                className="text-xs font-bold text-blue-600 hover:text-blue-500 hover:underline cursor-pointer"
              >
                View all
              </button>
            </div>
 
            {/* Glowing Segmented SVG Doughnut */}
            <div className="flex justify-center items-center py-4 relative">
              <svg width="150" height="150" viewBox="0 0 130 130" className="relative z-10">
                <circle 
                  cx="65" cy="65" r={radius} 
                  fill="transparent" 
                  stroke="#f1f5f9" 
                  strokeWidth={strokeWidth} 
                />
                
                {collectionsData.map((slice, index) => {
                  const strokeDashoffset = circumference - (slice.value / 100) * circumference;
                  const rotationAngle = (accumulatedPercent / 100) * 360 - 90;
                  accumulatedPercent += slice.value;
 
                  const isHovered = hoveredSlice === slice.name;
 
                  return (
                    <circle
                      key={index}
                      cx="65"
                      cy="65"
                      r={radius}
                      fill="transparent"
                      stroke={slice.color}
                      strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      transform={`rotate(${rotationAngle} 65 65)`}
                      strokeLinecap="round"
                      className="transition-all duration-300 cursor-pointer"
                      onMouseEnter={() => setHoveredSlice(slice.name)}
                      onMouseLeave={() => setHoveredSlice(null)}
                    />
                  );
                })}
              </svg>
              
              {/* Doughnut Middle Stats Overlay */}
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                  {hoveredSlice || 'Total'}
                </span>
                <span className="text-xl font-black text-slate-800 font-mono leading-none mt-1">
                  {hoveredSlice 
                    ? `${collectionsData.find(s => s.name === hoveredSlice)?.value}%`
                    : '100%'
                  }
                </span>
              </div>
            </div>
 
            {/* List with matching colored bullets */}
            <div className="space-y-2 mt-4">
              {collectionsData.map((slice, i) => (
                <div 
                  key={i} 
                  onMouseEnter={() => setHoveredSlice(slice.name)}
                  onMouseLeave={() => setHoveredSlice(null)}
                  className={`flex items-center justify-between text-xs py-1.5 px-2.5 rounded-lg transition-all ${
                    hoveredSlice === slice.name ? 'bg-slate-50' : ''
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span 
                      className="w-2.5 h-2.5 rounded-full inline-block"
                      style={{ 
                        backgroundColor: slice.color,
                      }} 
                    />
                    <span className="text-slate-600 font-medium">{slice.name}</span>
                  </div>
                  <span className="font-bold text-slate-800 font-mono">{slice.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
 
      </div>
 
      {/* Row 3: Query Analytics Curve Chart vs Top Queries ranked */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Query Analytics (Last 7 Days) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 shadow-xs hover:border-slate-300 transition-all">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-800 tracking-tight">Query Analytics</h3>
              <p className="text-xs text-slate-400">Total processed prompt-retrieval calls over the last week</p>
            </div>
            <div className="flex items-center gap-2 font-mono text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-full py-1 px-3">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+18.7% VS LAST WEEK</span>
            </div>
          </div>
 
          {/* Interactive Native SVG Chart */}
          <div className="relative w-full h-48">
            <svg viewBox="0 0 700 200" className="w-full h-full overflow-visible">
              {/* Ambient Glowing Shadow Gradients */}
              <defs>
                <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0.00" />
                </linearGradient>
              </defs>
 
              {/* Horizontal Reference Lines */}
              <line x1="0" y1="20" x2="700" y2="20" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="0" y1="80" x2="700" y2="80" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="0" y1="140" x2="700" y2="140" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />
              
              {/* Svg Curved Area Path */}
              <path
                d="M 10 180 C 110 50, 110 50, 210 130 C 310 70, 310 70, 410 100 C 510 50, 510 50, 610 20 C 660 30, 680 80, 690 90 L 690 180 Z"
                fill="url(#chartGlow)"
              />
 
              {/* Svg Core Curved Line */}
              <path
                d="M 10 180 C 110 50, 110 50, 210 130 C 310 70, 310 70, 410 100 C 510 50, 510 50, 610 20 C 660 30, 680 80, 690 90"
                fill="none"
                stroke="#2563eb"
                strokeWidth="3"
                strokeLinecap="round"
              />
 
              {/* Interactive Point Indicators */}
              <g className="cursor-pointer">
                {[
                  { cx: 10, cy: 180, count: 240, date: 'May 10' },
                  { cx: 110, cy: 50, count: 560, date: 'May 11' },
                  { cx: 210, cy: 130, count: 320, date: 'May 12' },
                  { cx: 310, cy: 70, count: 450, date: 'May 13' },
                  { cx: 410, cy: 100, count: 380, date: 'May 14' },
                  { cx: 510, cy: 50, count: 680, date: 'May 15' },
                  { cx: 610, cy: 20, count: 720, date: 'May 16' },
                ].map((pt, idx) => (
                  <g key={idx} className="group">
                    <circle
                      cx={pt.cx}
                      cy={pt.cy}
                      r="4"
                      fill="#ffffff"
                      stroke="#2563eb"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx={pt.cx}
                      cy={pt.cy}
                      r="9"
                      fill="transparent"
                      className="hover:fill-blue-500/10 transition-colors"
                    />
                    {/* Floating Info Tooltip */}
                    <g className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                      <rect
                        x={pt.cx - 40}
                        y={pt.cy - 38}
                        width="80"
                        height="28"
                        rx="6"
                        fill="#0f172a"
                        stroke="#1e293b"
                        strokeWidth="1"
                      />
                      <text
                        x={pt.cx}
                        y={pt.cy - 20}
                        fill="#fff"
                        fontSize="10"
                        fontWeight="bold"
                        textAnchor="middle"
                        fontFamily="monospace"
                      >
                        {pt.count} q
                      </text>
                    </g>
                  </g>
                ))}
              </g>
            </svg>
          </div>
 
          {/* Month Axis Labels */}
          <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono mt-3 px-1.5 font-medium">
            {chartPoints.map((pt, i) => (
              <span key={i}>{pt.label}</span>
            ))}
          </div>
 
        </div>
 
        {/* Right: Top Queries */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between shadow-xs hover:border-slate-300 transition-all">
          <div>
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-lg font-bold text-slate-800 tracking-tight">Top Queries</h3>
              <button 
                onClick={() => onNavigateToView('analytics')}
                className="text-xs font-bold text-blue-600 hover:text-blue-500 hover:underline cursor-pointer"
              >
                View all
              </button>
            </div>
 
            <div className="space-y-3.5">
              {topQueries.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => onSelectQueryPlaceholder(item.query)}
                  className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-300 hover:bg-blue-50/20 cursor-pointer active:scale-[0.99] transition-all group"
                >
                  <div className="flex items-start gap-3 truncate pr-2">
                    <span className="text-[11px] font-black font-mono text-blue-600 bg-blue-100/50 w-5 h-5 flex items-center justify-center rounded">
                      {item.rank}
                    </span>
                    <span className="text-xs font-medium text-slate-600 group-hover:text-blue-600 transition-colors truncate">
                      {item.query}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 ml-auto">
                    <span className="text-xs font-mono font-bold text-slate-800">{item.count}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
 
      </div>
 
    </div>
  );
}
