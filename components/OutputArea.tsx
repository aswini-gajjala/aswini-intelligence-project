
import React from 'react';
import { AppMode } from '../types';

interface OutputAreaProps {
  mode: AppMode;
  output: string;
  isLoading: boolean;
}

const OutputArea: React.FC<OutputAreaProps> = ({ mode, output, isLoading }) => {
  if (!output && !isLoading) return null;

  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-500">
      <div className="px-6 py-4 border-b flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
            {isLoading ? 'Generating Result' : 'AI Output'}
          </span>
        </div>
        
        {!isLoading && (
          <div className="flex gap-2">
            <button 
              onClick={() => navigator.clipboard.writeText(output)}
              className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-lg transition-all border border-transparent hover:border-slate-100"
              title="Copy to clipboard"
            >
              <i className="fas fa-copy"></i>
            </button>
            <button 
              className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-lg transition-all border border-transparent hover:border-slate-100"
              title="Save to file"
            >
              <i className="fas fa-save"></i>
            </button>
          </div>
        )}
      </div>

      <div className="p-8">
        {isLoading ? (
          <div className="space-y-4">
            <div className="h-4 bg-slate-100 rounded w-3/4 animate-pulse"></div>
            <div className="h-4 bg-slate-100 rounded w-full animate-pulse"></div>
            <div className="h-4 bg-slate-100 rounded w-5/6 animate-pulse"></div>
            <div className="h-4 bg-slate-100 rounded w-2/3 animate-pulse"></div>
          </div>
        ) : (
          <div className="prose prose-slate max-w-none">
            <div className="text-slate-700 leading-relaxed whitespace-pre-wrap font-medium">
              {output}
            </div>
          </div>
        )}
      </div>
      
      {!isLoading && (
        <div className="px-8 py-4 bg-indigo-50/30 border-t flex items-center justify-between">
          <span className="text-[10px] text-slate-400">Word count: {output.split(/\s+/).length}</span>
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-slate-400">Helpful?</span>
            <div className="flex gap-2">
              <button className="text-slate-300 hover:text-indigo-600 transition-colors"><i className="far fa-thumbs-up"></i></button>
              <button className="text-slate-300 hover:text-red-600 transition-colors"><i className="far fa-thumbs-down"></i></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OutputArea;
