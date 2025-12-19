
import React from 'react';
import { AppMode } from '../types';

interface ModeSelectorProps {
  activeMode: AppMode;
  onSelect: (mode: AppMode) => void;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({ activeMode, onSelect }) => {
  const modes = [
    { 
      id: AppMode.TEXT_GEN, 
      label: 'Drafting', 
      icon: 'fa-feather', 
      desc: 'Content generation',
      color: 'purple'
    },
    { 
      id: AppMode.QA, 
      label: 'Insight', 
      icon: 'fa-brain', 
      desc: 'Expert Q&A',
      color: 'emerald'
    },
    { 
      id: AppMode.SUMMARIZATION, 
      label: 'Briefing', 
      icon: 'fa-layer-group', 
      desc: 'Document summary',
      color: 'blue'
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {modes.map((mode) => (
        <button
          key={mode.id}
          onClick={() => onSelect(mode.id)}
          className={`relative p-5 rounded-2xl border-2 text-left transition-all duration-300 group ${
            activeMode === mode.id 
            ? `bg-white border-indigo-600 shadow-xl shadow-indigo-50` 
            : 'bg-white border-transparent hover:border-slate-200 hover:shadow-lg'
          }`}
        >
          <div className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center transition-transform group-hover:scale-110 ${
            activeMode === mode.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'
          }`}>
            <i className={`fas ${mode.icon} text-lg`}></i>
          </div>
          <h3 className={`font-bold transition-colors ${activeMode === mode.id ? 'text-slate-900' : 'text-slate-600'}`}>
            {mode.label}
          </h3>
          <p className="text-xs text-slate-400 mt-1">{mode.desc}</p>
          
          {activeMode === mode.id && (
            <div className="absolute top-4 right-4 text-indigo-600">
              <i className="fas fa-check-circle"></i>
            </div>
          )}
        </button>
      ))}
    </div>
  );
};

export default ModeSelector;
