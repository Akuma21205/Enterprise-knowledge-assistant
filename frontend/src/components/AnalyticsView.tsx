import { Calendar, HelpCircle, Activity, Sparkles, TrendingUp, Cpu, Users, FileText } from 'lucide-react';
import { TopUser, TopDocumentQuery, StatsOverview } from '../types';

interface AnalyticsViewProps {
  topUsers: TopUser[];
  topDocs: TopDocumentQuery[];
  stats: StatsOverview;
  onSelectQueryPlaceholder: (queryText: string) => void;
}

export default function AnalyticsView({
  topUsers,
  topDocs,
  stats,
  onSelectQueryPlaceholder
}: AnalyticsViewProps) {
  
  // Queries Over Time chart node values
  const queryPoints = [
    { x: 10, y: 140, q: 240, label: 'May 10' },
    { x: 110, y: 50, q: 560, label: 'May 11' },
    { x: 210, y: 120, q: 320, label: 'May 12' },
    { x: 310, y: 70, q: 450, label: 'May 13' },
    { x: 410, y: 95, q: 380, label: 'May 14' },
    { x: 510, y: 30, q: 680, label: 'May 15' },
    { x: 610, y: 55, q: 590, label: 'May 16' },
  ];

  // Response Time (seconds) chart node values
  const latencyPoints = [
    { x: 10, y: 120, s: '2.8s', label: 'May 10' },
    { x: 110, y: 155, s: '1.9s', label: 'May 11' },
    { x: 210, y: 50, s: '3.6s', label: 'May 12' },
    { x: 310, y: 110, s: '2.5s', label: 'May 13' },
    { x: 410, y: 145, s: '2.1s', label: 'May 14' },
    { x: 510, y: 65, s: '3.1s', label: 'May 15' },
    { x: 610, y: 125, s: '2.3s', label: 'May 16' },
  ];

  return (
    <div className="flex-1 min-h-screen bg-slate-50 text-slate-800 p-8 pl-72">
      
      {/* Header Selector */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Analytics</h2>
          <p className="text-slate-500 text-sm mt-0.5 font-medium">Monitor system usage, vector citations, and assistant performance</p>
        </div>
 
        {/* Date Selector range */}
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-slate-350 cursor-pointer transition-colors shadow-xs select-none">
          <Calendar className="w-4 h-4 text-slate-400" />
          <span>May 10 - May 16, 2026</span>
          <span className="text-[10px] text-slate-400 font-bold ml-1">▼</span>
        </div>
      </div>
 
      {/* Metrics Row (4 summary items) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8 select-none">
        
        {/* Total Queries */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-all shadow-xs">
          <div className="flex justify-between items-start mb-2.5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Queries</span>
            <span className="p-1.5 rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
              <HelpCircle className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="text-2xl font-black text-slate-800 font-mono">{stats.queries.count.toLocaleString()}</span>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded">
              {stats.queries.change}
            </span>
          </div>
        </div>
 
        {/* Avg Response Time */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-all shadow-xs">
          <div className="flex justify-between items-start mb-2.5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avg. Response Time</span>
            <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100">
              <Cpu className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="text-2xl font-black text-slate-800 font-mono">2.45s</span>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded">
              -5.2%
            </span>
          </div>
        </div>
 
        {/* Successful Queries */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-all shadow-xs">
          <div className="flex justify-between items-start mb-2.5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Successful Queries</span>
            <span className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100">
              <Activity className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="text-2xl font-black text-slate-800 font-mono">98.2%</span>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded">
              +2.1%
            </span>
          </div>
        </div>
 
        {/* Total Users */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-all shadow-xs">
          <div className="flex justify-between items-start mb-2.5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Users</span>
            <span className="p-1.5 rounded-lg bg-pink-50 text-pink-600 border border-pink-100">
              <Users className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="text-2xl font-black text-slate-800 font-mono">142</span>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded">
              +8.4%
            </span>
          </div>
        </div>
 
      </div>
 
      {/* Dual line charts dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 select-none">
        
        {/* Left: Queries over Time Wave Chart */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-800 tracking-tight">Queries Over Time</h3>
              <p className="text-xs text-slate-450 font-medium font-sans">Vector context-retrieval query counts per day</p>
            </div>
            <div className="text-[10px] uppercase font-bold font-mono text-blue-600 bg-blue-50 border border-blue-100 rounded px-2 py-0.5">
              Queries load
            </div>
          </div>
 
          <div className="relative w-full h-44">
            <svg viewBox="0 0 650 180" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="qGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                </linearGradient>
              </defs>
 
              <line x1="0" y1="30" x2="650" y2="30" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="90" x2="650" y2="90" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="150" x2="650" y2="150" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
 
              <path
                d="M 10 150 C 110 50, 110 50, 210 120 C 310 70, 310 70, 410 95 C 510 30, 510 30, 610 55 L 610 155 L 10 155 Z"
                fill="url(#qGlow)"
              />
 
              <path
                d="M 10 150 C 110 50, 110 50, 210 120 C 310 70, 310 70, 410 95 C 510 30, 510 30, 610 55"
                fill="none"
                stroke="#2563eb"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
 
              {queryPoints.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={pt.x}
                  cy={pt.y}
                  r="4"
                  fill="white"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  title={`${pt.q} queries`}
                />
              ))}
            </svg>
          </div>
          
          <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono mt-3 px-1 font-bold">
            {queryPoints.map((p, i) => (
              <span key={i}>{p.label}</span>
            ))}
          </div>
        </div>
 
        {/* Right: Response Time over Time (sec) */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-800 tracking-tight">Response Time Over Time (s)</h3>
              <p className="text-xs text-slate-450 font-medium font-sans">Latency of system calculations over the indexed weeks</p>
            </div>
            <div className="text-[10px] uppercase font-bold font-mono text-emerald-600 bg-emerald-50 border border-emerald-100 rounded px-2 py-0.5">
              Latency (s)
            </div>
          </div>
 
          <div className="relative w-full h-44">
            <svg viewBox="0 0 650 180" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="lGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                </linearGradient>
              </defs>
 
              <line x1="0" y1="30" x2="650" y2="30" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="90" x2="650" y2="90" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="150" x2="650" y2="150" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
 
              <path
                d="M 10 120 C 110 155, 110 155, 210 50 C 310 110, 310 110, 410 145 C 510 65, 510 65, 610 125 L 610 155 L 10 155 Z"
                fill="url(#lGlow)"
              />
 
              <path
                d="M 10 120 C 110 155, 110 155, 210 50 C 310 110, 310 110, 410 145 C 510 65, 510 65, 610 125"
                fill="none"
                stroke="#10b981"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
 
              {latencyPoints.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={pt.x}
                  cy={pt.y}
                  r="4"
                  fill="white"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  title={`${pt.s}`}
                />
              ))}
            </svg>
          </div>
          
          <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono mt-3 px-1 font-bold">
            {latencyPoints.map((p, i) => (
              <span key={i}>{p.label}</span>
            ))}
          </div>
        </div>
 
      </div>
 
      {/* Row 4: Top Users rankings vs Top Documents citations counts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 select-text">
        
        {/* Left List: Top Users */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
          <div className="flex justify-between items-center mb-5 select-none text-slate-800">
            <h3 className="text-base font-bold text-slate-800 tracking-tight">Top Users by Queries</h3>
            <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">Count total</span>
          </div>
 
          <div className="space-y-3">
            {topUsers.map((u, i) => (
              <div 
                key={i}
                className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-100 rounded-xl hover:border-slate-300 hover:bg-slate-50/50 transition-all shadow-xs"
              >
                <div className="flex items-center gap-3 truncate">
                  <span className="text-[11px] font-black font-mono text-blue-600 bg-blue-50 w-5 h-5 flex items-center justify-center rounded">
                    {u.rank}
                  </span>
                  <div className="flex flex-col truncate pr-2">
                    <span className="text-xs font-bold text-slate-850 truncate">{u.name}</span>
                    <span className="text-[10px] text-slate-400 truncate font-semibold">{u.email}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono font-bold text-slate-800 pr-1">{u.queries}</span>
                  <span className="text-[10px] text-emerald-700 font-bold font-sans">queries</span>
                </div>
              </div>
            ))}
          </div>
        </div>
 
        {/* Right List: Top Documents Queries */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
          <div className="flex justify-between items-center mb-5 select-none text-slate-800">
            <h3 className="text-base font-bold text-slate-800 tracking-tight">Top Documents by Queries</h3>
            <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">Citation Total</span>
          </div>
 
          <div className="space-y-3">
            {topDocs.map((doc, i) => (
              <div 
                key={i}
                onClick={() => onSelectQueryPlaceholder(`What information resides in ${doc.name}?`)}
                className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-100 rounded-xl hover:border-blue-200 cursor-pointer hover:bg-blue-50/20 transition-all shadow-xs group"
              >
                <div className="flex items-center gap-3 truncate">
                  <span className="text-[11px] font-black font-mono text-purple-600 bg-purple-50 w-5 h-5 flex items-center justify-center rounded">
                    {doc.rank}
                  </span>
                  <div className="flex items-center gap-2.5 truncate">
                    <FileText className="w-4 h-4 text-slate-400 group-hover:text-purple-600 transition-colors" />
                    <span className="text-xs font-bold text-slate-850 group-hover:text-purple-700 transition-colors truncate">{doc.name}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono font-bold text-slate-800 pr-1">{doc.queries}</span>
                  <span className="text-[10px] text-purple-700 font-bold font-sans">calls</span>
                </div>
              </div>
            ))}
          </div>
        </div>
 
      </div>
 
    </div>
  );
}
