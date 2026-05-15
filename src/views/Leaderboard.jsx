import React from 'react';

const Leaderboard = ({ leaderboardData }) => {
  return (
    <div className="animate-slide-up">
      <header className="page-header">
        <h1 className="page-title">Top Eco-Warriors</h1>
        <p className="page-subtitle">See who's making the biggest impact this week</p>
      </header>

      <div className="leaderboard-list">
        {leaderboardData.map((user) => (
          <div key={user.id} className={`leaderboard-item ${user.name.includes('You') ? 'is-me' : ''}`}>
             <div className={`rank rank-${user.rank}`}>
               {user.rank <= 3 ? ['🥇', '🥈', '🥉'][user.rank - 1] : `#${user.rank}`}
             </div>
             <div className="lb-avatar">{user.avatar}</div>
             <div className="lb-details">
               <div className="lb-name">{user.name}</div>
             </div>
             <div className="lb-points">{user.points} pts</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
