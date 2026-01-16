
import React, { useState, useEffect } from 'react';
import { Page, AppState } from './types';
import { loadState, saveState } from './utils/storage';
import { ErrorBoundary } from './components/ErrorBoundary';
import BottomNav from './components/BottomNav';

// Pages
import BoardsPage from './pages/BoardsPage';
import BingoPage from './pages/BingoPage';
import RewardsPage from './pages/RewardsPage';
import HistoryPage from './pages/HistoryPage';
import SettingsPage from './pages/SettingsPage';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => loadState());
  const [currentPage, setCurrentPage] = useState<Page>(Page.Boards);

  // Persistence
  useEffect(() => {
    saveState(state);
  }, [state]);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Boards:
        return <BoardsPage state={state} setState={setState} />;
      case Page.Bingo:
        return <BingoPage state={state} setState={setState} />;
      case Page.Rewards:
        return <RewardsPage state={state} setState={setState} />;
      case Page.History:
        return <HistoryPage state={state} />;
      case Page.Settings:
        return <SettingsPage state={state} setState={setState} />;
      default:
        return <BoardsPage state={state} setState={setState} />;
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-purple-50 text-purple-900 font-sans antialiased selection:bg-purple-200">
        <main className="max-w-md mx-auto min-h-screen">
          {renderPage()}
        </main>
        
        <BottomNav 
          currentPage={currentPage} 
          onNavigate={setCurrentPage} 
        />
      </div>
    </ErrorBoundary>
  );
};

export default App;
