import React, { useState } from 'react';

const ProofUpload = ({ challenge, onClose, onSubmit }) => {
  const [uploaded, setUploaded] = useState(false);

  const handleUpload = () => {
    // Simulate user choosing a file
    setUploaded(true);
  };

  const handleSubmit = () => {
    if (uploaded) {
      onSubmit(challenge);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Complete Challenge</h2>
          <button className="btn-close" onClick={onClose}>×</button>
        </div>
        
        <p style={{ marginBottom: '20px', color: 'var(--text-light)' }}>
          To complete the "{challenge.title}" challenge and earn {challenge.points} points, please upload a photo as proof.
        </p>

        <div className="upload-area" onClick={handleUpload}>
          <div className="upload-icon">{uploaded ? '📸' : '⬆️'}</div>
          <div className="upload-text">
            {uploaded ? 'Photo attached! Click below to submit.' : 'Tap here to upload photo'}
          </div>
        </div>

        <button 
          className={`btn-submit ${!uploaded ? 'btn-disabled' : ''}`} 
          onClick={handleSubmit}
          disabled={!uploaded}
        >
          Submit Proof
        </button>
      </div>
    </div>
  );
};

export default ProofUpload;
