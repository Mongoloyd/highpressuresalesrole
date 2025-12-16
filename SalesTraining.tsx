// pages/SalesTraining.tsx
// Example: Using BeatTheCloser as a full-page experience

import React from 'react';
import { BeatTheCloser } from '@/components/BeatTheCloser';

const SalesTrainingPage: React.FC = () => {
  // Get API key from environment or config
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';

  const handleGameEnd = (result: any) => {
    console.log('Game ended:', result);
    // Track analytics, save to database, etc.
  };

  const handleEmailRequest = (result: any) => {
    console.log('Email requested for:', result);
    // Open email modal, send via API, etc.
  };

  return (
    <BeatTheCloser
      apiKey={apiKey}
      embedded={false}
      onGameEnd={handleGameEnd}
      onRequestEmail={handleEmailRequest}
      showHints={true}
    />
  );
};

export default SalesTrainingPage;
