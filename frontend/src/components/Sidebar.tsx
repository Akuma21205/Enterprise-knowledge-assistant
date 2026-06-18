import { LayoutDashboard, MessageSquare, FileText, Folders, LineChart, Settings, Users, Workflow, HelpCircle, ChevronRight, User } from 'lucide-react';
import { ActiveView } from '../types';

interface SidebarProps {
  currentView: ActiveView['id'];
  onViewChange: (id: ActiveView['id']) => void;
  selectedModel: string;
  onModelChange: (model: string) => void;
  onOpenUpload: () => void;
}

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'ask', label: 'Ask Assistant', icon: MessageSquare },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'collections', label: 'Collections', icon: Folders },
  { id: 'analytics', label: 'Analytics', icon: LineChart },
  { id: 'configs', label: 'Configs', icon: Settings },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'integrations', label: 'Integrations', icon: Workflow },
  { id: 'feedback', label: 'Feedback', icon: HelpCircle },
] as const;

export default function Sidebar({
  currentView,
  onViewChange,
  selectedModel,
  onModelChange,
  onOpenUpload
}: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-slate-200 flex flex-col justify-between py-6 px-4 select-none z-30 shadow-xs">
      
      {/* Upper Logo / Branding Section */}
      <div className="flex flex-col">
        <div className="flex items-center gap-3 px-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-sm text-white font-black text-base">
            E
          </div>
          <div>
            <h1 className="text-slate-900 font-bold tracking-tight text-base leading-tight">EKA</h1>
            <span className="text-slate-400 text-[10px] font-medium uppercase tracking-widest block -mt-0.5">
              Knowledge Assistant
            </span>
          </div>
        </div>
 
        {/* Navigation Section */}
        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center justify-between py-2.5 px-3.5 rounded-lg text-sm font-medium transition-all group ${
                  isActive
                    ? 'bg-blue-50/70 text-blue-600 border-l-2 border-blue-600 shadow-[inset_0_0_8px_rgba(37,99,235,0.02)]'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50 border-l-2 border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                  <span>{item.label}</span>
                </div>
                {isActive && <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-sm" />}
              </button>
            );
          })}
        </nav>
      </div>
 
      {/* Footer Controls */}
      <div className="space-y-4 pt-6 border-t border-slate-100">
        
        {/* Model Dropdown Selector */}
        <div className="flex flex-col gap-1.5 px-2">
          <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
            AI Model
          </label>
          <div className="relative">
            <select
              value={selectedModel}
              onChange={(e) => onModelChange(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 text-xs text-slate-700 font-medium rounded-lg py-2 px-3 appearance-none focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
            >
              <option value="gwen3:14b">gwen3:14b</option>
              <option value="gemini-2.5-flash">gemini-2.5-flash</option>
              <option value="gemini-2.5-pro">gemini-2.5-pro</option>
              <option value="llama-3.1-70b">llama-3.1-70b</option>
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[10px]">
              ▼
            </div>
          </div>
        </div>
 
        {/* Pro Plan Card */}
        <div className="mx-1 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl p-3.5 relative overflow-hidden group transition-all">
          <div className="absolute top-0 right-0 w-16 h-16 bg-blue-50 rounded-full blur-xl group-hover:bg-blue-100/50 transition-all" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-blue-600">Pro Plan</span>
              <span className="bg-blue-100 text-blue-700 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                Active
              </span>
            </div>
            <p className="text-[11px] text-slate-500 leading-normal mb-3">
              Unlock unlimited cloud chunks and custom integrations.
            </p>
            <button 
              onClick={onOpenUpload}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-1.5 px-3 rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              Upload Document
            </button>
          </div>
        </div>
 
        {/* System User Block */}
        <div className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 cursor-pointer group transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-bold text-sm shadow-sm">
              S
            </div>
            <div className="flex flex-col truncate max-w-[120px]">
              <span className="text-xs font-semibold text-slate-800 group-hover:text-slate-900 transition-colors">
                Shashank
              </span>
              <span className="text-[10px] text-slate-400 truncate">
                shashank@example.com
              </span>
            </div>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-all" />
        </div>
 
      </div>
    </aside>
  );
}
