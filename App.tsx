import React, { useState, useCallback } from 'react';
import Welcome from './views/Welcome';
import Survey from './views/Survey';
import Results from './views/Results';
import type { View } from './types';
import { AppContext } from './contexts/AppContext';

const App: React.FC = () => {
  const [view, setView] = useState<View>('welcome');

  const startSurvey = useCallback(() => {
    setView('survey');
  }, []);

  const showResults = useCallback(() => {
    setView('results');
  }, []);
  
  const goToWelcome = useCallback(() => {
    setView('welcome');
  }, []);

  const appContextValue = {
    view,
    startSurvey,
    showResults,
    goToWelcome,
  };

  return (
    <AppContext.Provider value={appContextValue}>
      <div key={view} className="animate-fade-in">
        {view === 'welcome' ? (
          <Welcome />
        ) : (
          <div className="flex flex-col items-center p-4 sm:p-8 lg:p-10 min-h-screen">
            <header className="w-full max-w-6xl mb-8 text-left">
              <h1 className="text-2xl font-bold text-white">
                AI트랜스포메이션 역량진단 (Demo)
              </h1>
              <p className="mt-1 text-base text-slate-400">현재 조직의 AI트랜스포메이션 역량을 진단하고 성장전략을 수립하세요.</p>
            </header>
            <main className="w-full max-w-6xl flex-grow">
              {view === 'survey' && <Survey />}
              {view === 'results' && <Results />}
            </main>
            <footer className="w-full max-w-6xl mt-8 text-center text-slate-500 text-sm">
              <p>&copy; {new Date().getFullYear()} AI Capability Diagnosis. All Rights Reserved.</p>
            </footer>
          </div>
        )}
      </div>
    </AppContext.Provider>
  );
};

export default App;