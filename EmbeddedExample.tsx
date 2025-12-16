// examples/EmbeddedExample.tsx
// Example: Using BeatTheCloser as an embedded section within another page

import React from 'react';
import { BeatTheCloser } from '@/components/BeatTheCloser';

const LandingPageWithGame: React.FC = () => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-black text-white mb-6">
            Learn to <span className="text-red-500">Resist</span> High-Pressure Sales
          </h1>
          <p className="text-xl text-slate-400 mb-8">
            Practice against an AI salesperson who uses every trick in the book.
            Build your resistance before facing the real thing.
          </p>
        </div>
      </section>

      {/* Embedded Game Section */}
      <section className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-8">
            Try It Now — Free
          </h2>
          
          {/* The embedded game component */}
          <BeatTheCloser
            apiKey={apiKey}
            embedded={true}
            maxHeight="650px"
            showHints={true}
            onGameEnd={(result) => {
              console.log('Game ended:', result);
              // Could trigger a conversion event here
            }}
            className="shadow-2xl shadow-red-900/20"
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready for More Training?
          </h2>
          <p className="text-slate-400 mb-8">
            Get access to advanced scenarios, detailed analytics, and personalized coaching.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl font-bold text-white hover:from-blue-500 hover:to-blue-600 transition-all">
            Get Full Access
          </button>
        </div>
      </section>
    </div>
  );
};

export default LandingPageWithGame;
