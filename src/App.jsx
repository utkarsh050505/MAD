import React, { useState } from 'react';
import './App.css';
import Navigation from './components/Navigation';
import Dashboard from './views/Dashboard';
import Leaderboard from './views/Leaderboard';
import Events from './views/Events';
import ProofUpload from './views/ProofUpload';
import Auth from './views/Auth';

import { todayChallenge as initialToday, activeChallenges as initialActive, leaderboardData as initialLeaderboard, upcomingEvents } from './data/mockData';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentTab, setCurrentTab] = useState('dashboard');
  
  // Data State
  const [todayChallenge, setTodayChallenge] = useState(initialToday);
  const [activeChallenges, setActiveChallenges] = useState(initialActive);
  const [leaderboardData, setLeaderboardData] = useState(initialLeaderboard);
  const [userPoints, setUserPoints] = useState(320); // Sync with mockData
  
  // Modal State
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleCompleteClick = (challenge) => {
    setSelectedChallenge(challenge);
  };

  const handleProofSubmit = (challenge) => {
    setSelectedChallenge(null);
    setShowSuccess(true);
    
    // Reward points
    setUserPoints(prev => prev + challenge.points);
    
    // Mark as completed
    if (challenge.id === todayChallenge.id) {
      setTodayChallenge({ ...todayChallenge, completed: true });
    } else {
      setActiveChallenges(activeChallenges.map(c => 
        c.id === challenge.id ? { ...c, completed: true } : c
      ));
    }

    // Update Leaderboard mockly
    setLeaderboardData(prev => {
      const newData = [...prev];
      const meIndex = newData.findIndex(u => u.name.includes('You'));
      if (meIndex !== -1) {
        newData[meIndex].points += challenge.points;
      }
      return newData.sort((a, b) => b.points - a.points).map((u, i) => ({ ...u, rank: i + 1 }));
    });

    // Hide success message after 2.5s
    setTimeout(() => {
      setShowSuccess(false);
    }, 2500);
  };

  if (!isAuthenticated) {
    return <Auth onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="app-container">
      <div className="content-area">
        {currentTab === 'dashboard' && (
          <Dashboard 
            userPoints={userPoints}
            todayChallenge={todayChallenge}
            activeChallenges={activeChallenges}
            onComplete={handleCompleteClick}
          />
        )}
        {currentTab === 'leaderboard' && (
          <Leaderboard leaderboardData={leaderboardData} />
        )}
        {currentTab === 'events' && (
          <Events eventsData={upcomingEvents} />
        )}
      </div>

      <Navigation currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Overlays */}
      {selectedChallenge && (
        <ProofUpload 
          challenge={selectedChallenge} 
          onClose={() => setSelectedChallenge(null)}
          onSubmit={handleProofSubmit}
        />
      )}

      {showSuccess && (
        <div className="success-screen">
          <div className="success-icon">🌱</div>
          <h2 className="success-title">Awesome Job!</h2>
          <p className="success-subtitle">You earned points for helping the planet.</p>
        </div>
      )}
    </div>
  );
}

export default App;
