
import React from 'react';
import { HistoryItem, AppMode } from '../types';

interface SidebarProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  currentId?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ history, onSelect, currentId }) => {
  const getIcon = (mode: AppMode) => {
    switch (mode) {
      case AppMode.TEXT_GEN: return 'fa-pen-nib';
      case AppMode.QA: return 'fa-question';
      case AppMode.SUMMARIZATION: return 'fa-compress-alt';
    }
  };

  return (
    <aside className="w-72 bg-white border-r h-full flex flex-col hidden md:flex shrink-0">
      <div className="p-6 border-b">
        <button className="w-full bg-indigo-600 text-white py-2.5 px-4 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100">
          <i className="fas fa-plus text-sm"></i>
          New Session
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        <h3 className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Recent Activity</h3>
        
        {history.length === 0 ? (
          <div className="px-3 py-8 text-center">
            <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-300">
              <i className="fas fa-history text-xl"></i>
            </div>
            <p className="text-xs text-slate-400">No recent interactions</p>
          </div>
        ) : (
          history.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelect(item)}
              className={`w-full text-left px-3 py-3 rounded-lg flex items-start gap-3 transition-all ${
                currentId === item.id ? 'bg-slate-100 ring-1 ring-slate-200' : 'hover:bg-slate-50'
              }`}
            >
              <div className={`mt-1 w-6 h-6 rounded flex items-center justify-center text-[10px] ${
                item.mode === AppMode.TEXT_GEN ? 'bg-purple-100 text-purple-600' :
                item.mode === AppMode.QA ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'
              }`}>
                <i className={`fas ${getIcon(item.mode)}`}></i>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700 truncate">{item.input}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </button>
          ))
        )}
      </div>

      <div className="p-4 border-t bg-slate-50/50">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white border border-slate-200">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-xs font-medium text-slate-600">System Online</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
