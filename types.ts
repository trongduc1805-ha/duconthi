export interface Question {
  id: string | number;
  question: string; // HTML supported
  options: string[]; // HTML supported
  correctIndexes: number[];
  explanation: string; // HTML supported
}

export interface Quiz {
  id: string;
  title: string;
  questions: Question[];
  createdAt: string;
  source: 'server' | 'uploaded' | 'demo';
}

export interface DataSource {
  id: string;
  filename: string;
  name: string;
}

export enum AppState {
  LIBRARY = 'library',
  PLAYING = 'playing',
  RESULT = 'result',
}