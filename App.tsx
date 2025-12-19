
import React, { useState, useCallback, useEffect } from 'react';
import { AppMode, AppState, HistoryItem } from './types';
import { generateResponse } from './geminiService';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ModeSelector from './components/ModeSelector';
import InputArea from './components/InputArea';
import OutputArea from './components/OutputArea';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    mode: AppMode.TEXT_GEN,
    isLoading: false,
    currentInput: '',
    currentOutput: '',
    history: [],
    error: null,
  });

  const handleModeChange = (mode: AppMode) => {
    setState(prev => ({ ...prev, mode, currentInput: '', currentOutput: '', error: null }));
  };

  const handleProcess = async () => {
    if (!state.currentInput.trim()) return;

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const result = await generateResponse(state.mode, state.currentInput);
      
      const newHistoryItem: HistoryItem = {
        id: Date.now().toString(),
        mode: state.mode,
        input: state.currentInput,
        output: result,
        timestamp: Date.now(),
      };

      setState(prev => ({
        ...prev,
        isLoading: false,
        currentOutput: result,
        history: [newHistoryItem, ...prev.history].slice(0, 50), // Keep last 50
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || "Failed to generate response",
      }));
    }
  };

  const loadHistoryItem = (item: HistoryItem) => {
    setState(prev => ({
      ...prev,
      mode: item.mode,
      currentInput: item.input,
      currentOutput: item.output,
      error: null
    }));
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-900">
      <Sidebar 
        history={state.history} 
        onSelect={loadHistoryItem} 
        currentId={state.history[0]?.id} 
      />
      
      <main className="flex-1 flex flex-col relative overflow-y-auto">
        <Header />
        
        <div className="max-w-4xl mx-auto w-full px-6 py-8 flex-1 space-y-8">
          <ModeSelector activeMode={state.mode} onSelect={handleModeChange} />
          
          <div className="space-y-6">
            <InputArea 
              mode={state.mode}
              value={state.currentInput} 
              onChange={(val) => setState(prev => ({ ...prev, currentInput: val }))}
              onProcess={handleProcess}
              isLoading={state.isLoading}
            />

            {state.error && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                <i className="fas fa-exclamation-circle"></i>
                <span>{state.error}</span>
              </div>
            )}

            <OutputArea 
              mode={state.mode}
              output={state.currentOutput} 
              isLoading={state.isLoading} 
            />
          </div>
        </div>

        <footer className="p-6 text-center text-xs text-slate-400 border-t bg-white/50">
          Powered by Gemini 3 Flash • Enterprise Grade Generative AI
        </footer>
      </main>
    </div>
  );
};

export default App;
