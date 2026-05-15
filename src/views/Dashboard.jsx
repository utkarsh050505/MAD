import React from 'react';
import ChallengeCard from '../components/ChallengeCard';

const Dashboard = ({ userPoints, todayChallenge, activeChallenges, onComplete }) => {
  return (
    <div className="animate-slide-up">
      <header className="dashboard-header">
        <div className="user-profile">
          <div className="avatar">🧑‍🎓</div>
          <div className="greeting">
            <h2>Welcome back,</h2>
            <h1>Alex!</h1>
          </div>
        </div>
        <div className="points-badge">
          ✨ {userPoints} pts
        </div>
      </header>

      <section className="dashboard-section">
        <h2 className="section-title">Today's Highlighted Challenge</h2>
        <ChallengeCard 
          challenge={todayChallenge} 
          isFeatured={true} 
          onComplete={onComplete}
        />
      </section>

      <section className="dashboard-section" style={{ marginTop: '24px' }}>
        <h2 className="section-title">More Active Challenges</h2>
        {activeChallenges.map(challenge => (
          <ChallengeCard 
            key={challenge.id} 
            challenge={challenge} 
            onComplete={onComplete}
          />
        ))}
      </section>
    </div>
  );
};

export default Dashboard;
