
export enum AppMode {
  TEXT_GEN = 'TEXT_GEN',
  QA = 'QA',
  SUMMARIZATION = 'SUMMARIZATION'
}

export interface HistoryItem {
  id: string;
  mode: AppMode;
  input: string;
  output: string;
  timestamp: number;
}

export interface AppState {
  mode: AppMode;
  isLoading: boolean;
  currentInput: string;
  currentOutput: string;
  history: HistoryItem[];
  error: string | null;
}
