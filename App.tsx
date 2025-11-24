import React, { useState, useEffect } from 'react';
import { Quiz, AppState } from './types';
import { DATA_SOURCES, DEMO_DATA_STRING } from './constants';
import { parseQuizData } from './utils/dataParser';
import { LibraryView } from './components/LibraryView';
import { PlayingView } from './components/PlayingView';
import { ResultView } from './components/ResultView';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LIBRARY); 
  const [quizLibrary, setQuizLibrary] = useState<Quiz[]>([]);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [finalScore, setFinalScore] = useState(0);
  
  // UI State
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // 1. Fetch configured data on mount
  useEffect(() => {
    const fetchConfiguredFiles = async () => {
      if (DATA_SOURCES.length === 0) return;
      
      setIsLoading(true);
      const loadedQuizzes: Quiz[] = [];

      for (const source of DATA_SOURCES) {
        try {
          const response = await fetch(`/data/${source.filename}`);
          if (!response.ok) throw new Error('404 Not Found');
          const jsonData = await response.json();
          const quiz = parseQuizData(jsonData, source.filename);
          
          quiz.title = source.name || quiz.title;
          quiz.source = 'server';
          
          loadedQuizzes.push(quiz);
        } catch (err) {
          console.warn(`Failed to load ${source.filename}`, err);
        }
      }

      setQuizLibrary(prev => [...prev, ...loadedQuizzes]);
      setIsLoading(false);
    };

    fetchConfiguredFiles();
  }, []);

  // 2. Handle File Upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setUploadError(null);
    setIsLoading(true);

    const fileList = Array.from(files);
    
    // Process files with a slight delay to allow UI to show loading state
    setTimeout(() => {
      let errorMsg = '';
      
      fileList.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const content = e.target?.result;
            if (typeof content === 'string') {
              const newQuiz = parseQuizData(content, file.name);
              setQuizLibrary(prev => [newQuiz, ...prev]);
            }
          } catch (err: any) {
            errorMsg = `Error in ${file.name}: ${err.message}`;
            setUploadError(errorMsg);
          }
        };
        reader.readAsText(file);
      });
      
      setIsLoading(false);
      // Reset input
      event.target.value = '';
    }, 600);
  };

  const handleLoadDemo = () => {
    try {
      const demoQuiz = parseQuizData(DEMO_DATA_STRING, 'demo.json');
      demoQuiz.source = 'demo';
      setQuizLibrary(prev => [demoQuiz, ...prev]);
    } catch (e) {
      console.error("Demo load error", e);
    }
  }

  // 3. Navigation & Actions
  const startQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setAppState(AppState.PLAYING);
    setFinalScore(0);
  };

  const handleFinishQuiz = (score: number) => {
    setFinalScore(score);
    setAppState(AppState.RESULT);
  };

  const deleteQuiz = (id: string) => {
    setQuizLibrary(prev => prev.filter(q => q.id !== id));
  };

  const handleBackToLibrary = () => {
    setAppState(AppState.LIBRARY);
    setActiveQuiz(null);
  };

  const handleRetry = () => {
    if (activeQuiz) {
      // Force a re-render of PlayingView by briefly setting state or using a key
      // Simple way: re-set playing state
      setAppState(AppState.PLAYING);
      setFinalScore(0);
    }
  };

  // --- RENDER ---
  
  if (appState === AppState.PLAYING && activeQuiz) {
    return (
      <PlayingView 
        quiz={activeQuiz}
        onBack={handleBackToLibrary}
        onFinish={handleFinishQuiz}
      />
    );
  }

  if (appState === AppState.RESULT && activeQuiz) {
    return (
      <ResultView 
        score={finalScore} 
        totalQuestions={activeQuiz.questions.length}
        title={activeQuiz.title}
        onRetry={handleRetry}
        onHome={handleBackToLibrary}
      />
    );
  }

  // Default: Library
  return (
    <LibraryView 
      quizzes={quizLibrary}
      isLoading={isLoading}
      uploadError={uploadError}
      onSelectQuiz={startQuiz}
      onUpload={handleFileUpload}
      onDelete={deleteQuiz}
      onLoadDemo={handleLoadDemo}
    />
  );
};

export default App;