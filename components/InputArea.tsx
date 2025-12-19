
import React from 'react';
import { AppMode } from '../types';

interface InputAreaProps {
  mode: AppMode;
  value: string;
  onChange: (val: string) => void;
  onProcess: () => void;
  isLoading: boolean;
}

const InputArea: React.FC<InputAreaProps> = ({ mode, value, onChange, onProcess, isLoading }) => {
  const getPlaceholder = () => {
    switch (mode) {
      case AppMode.TEXT_GEN: return "What would you like me to write? (e.g. 'A professional LinkedIn post about AI ethics'...)";
      case AppMode.QA: return "Ask me anything... (e.g. 'How do neural networks differ from classic algorithms?'...)";
      case AppMode.SUMMARIZATION: return "Paste the text or article you want summarized here...";
    }
  };

  const getButtonLabel = () => {
    if (isLoading) return "Processing...";
    switch (mode) {
      case AppMode.TEXT_GEN: return "Generate Draft";
      case AppMode.QA: return "Get Answer";
      case AppMode.SUMMARIZATION: return "Create Summary";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
      <textarea
        className="w-full h-40 p-6 resize-none border-none outline-none text-slate-700 placeholder:text-slate-300 bg-transparent leading-relaxed"
        placeholder={getPlaceholder()}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={isLoading}
      />
      
      <div className="px-6 py-4 bg-slate-50/80 border-t flex items-center justify-between">
        <div className="flex gap-4 text-slate-400">
          <button className="hover:text-indigo-600 transition-colors">
            <i className="fas fa-paperclip"></i>
          </button>
          <button className="hover:text-indigo-600 transition-colors">
            <i className="fas fa-microphone"></i>
          </button>
          <button className="hover:text-indigo-600 transition-colors">
            <i className="fas fa-image"></i>
          </button>
        </div>
        
        <button
          onClick={onProcess}
          disabled={isLoading || !value.trim()}
          className={`px-6 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 ${
            isLoading || !value.trim() 
            ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
            : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-100 hover:shadow-indigo-200 hover:-translate-y-0.5'
          }`}
        >
          {isLoading ? <i className="fas fa-circle-notch fa-spin"></i> : <i className="fas fa-paper-plane"></i>}
          {getButtonLabel()}
        </button>
      </div>
    </div>
  );
};

export default InputArea;
