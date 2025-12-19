
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-10 glass-morphism border-b px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-200">
          <i className="fas fa-bolt text-xl"></i>
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Lumina <span className="text-indigo-600">AI</span></h1>
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Intelligent Workspace</p>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
          <i className="fas fa-cog"></i>
        </button>
        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center border border-white shadow-sm overflow-hidden">
          <img src="https://picsum.photos/32/32?random=1" alt="Avatar" />
        </div>
      </div>
    </header>
  );
};

export default Header;
