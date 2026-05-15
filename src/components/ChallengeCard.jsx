import React from 'react';

const ChallengeCard = ({ challenge, isFeatured, onComplete }) => {
  const getCategoryClass = (cat) => {
    switch (cat.toLowerCase()) {
      case 'green': return 'category-green';
      case 'health': return 'category-health';
      case 'community': return 'category-community';
      default: return '';
    }
  };

  return (
    <div className={`challenge-card ${isFeatured ? 'featured' : ''} animate-slide-up`}>
      <span className={`challenge-category ${getCategoryClass(challenge.category)}`}>
        {challenge.category} Challenge
      </span>
      <div className="challenge-info">
        <div>
          <h3 className="challenge-title">{challenge.title}</h3>
          <div className="challenge-points">
            ✨ +{challenge.points} pts
          </div>
        </div>
        <button 
          className={challenge.completed ? 'btn-disabled' : 'btn-complete'}
          onClick={() => onComplete(challenge)}
          disabled={challenge.completed}
        >
          {challenge.completed ? 'Done ✓' : 'Complete'}
        </button>
      </div>
    </div>
  );
};

export default ChallengeCard;
