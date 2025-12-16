// components/BeatTheCloser/GameSetup.tsx

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Difficulty } from '../../types/game';
import { Button } from '@/components/ui/button';
import { Shield, Flame, Skull, ChevronRight, Target } from 'lucide-react';

interface GameSetupProps {
  onStart: (difficulty: Difficulty) => void;
  className?: string;
}

const DIFFICULTY_OPTIONS: {
  id: Difficulty;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  features: string[];
}[] = [
  {
    id: 'rookie',
    name: 'Rookie',
    description: 'Learning the ropes',
    icon: <Shield className="w-6 h-6" />,
    color: 'emerald',
    features: [
      '3 hints available',
      'Slower pressure escalation',
      'More obvious tactics',
      'Great for first-timers'
    ]
  },
  {
    id: 'standard',
    name: 'Standard',
    description: 'The real experience',
    icon: <Target className="w-6 h-6" />,
    color: 'amber',
    features: [
      '3 hints available',
      'Balanced pressure',
      'Full tactic arsenal',
      'Recommended difficulty'
    ]
  },
  {
    id: 'nightmare',
    name: 'Nightmare',
    description: 'No mercy. No hints.',
    icon: <Skull className="w-6 h-6" />,
    color: 'red',
    features: [
      'No hints',
      'Rapid escalation',
      'Stacked tactics',
      'Maximum aggression'
    ]
  }
];

export const GameSetup: React.FC<GameSetupProps> = ({ onStart, className }) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('standard');

  const selectedOption = DIFFICULTY_OPTIONS.find(d => d.id === selectedDifficulty);

  return (
    <div className={cn(
      "flex flex-col items-center justify-center min-h-full px-4 py-8",
      "bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950",
      className
    )}>
      {/* Header */}
      <div className="text-center mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-900/30 border border-red-800/50 mb-4">
          <Flame className="w-4 h-4 text-red-400" />
          <span className="text-xs font-medium text-red-400 uppercase tracking-wider">
            Sales Resistance Training
          </span>
        </div>
        
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
          Beat The <span className="text-red-500">Closer</span>
        </h1>
        
        <p className="text-slate-400 max-w-md mx-auto text-sm sm:text-base">
          A high-pressure salesperson will try every trick to get you to sign.
          Hold your ground or expose their tactics to win.
        </p>
      </div>

      {/* How to Win */}
      <div className="w-full max-w-md mb-8 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
        <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-3">
          How to Win
        </h3>
        <div className="space-y-2 text-sm text-slate-400">
          <div className="flex items-start gap-2">
            <span className="text-emerald-400 font-bold">1.</span>
            <span>Say <strong className="text-white">NO firmly 7 times</strong> without wavering</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-emerald-400 font-bold">2.</span>
            <span>Or <strong className="text-white">identify their manipulation tactic</strong> by name</span>
          </div>
        </div>
      </div>

      {/* Difficulty Selection */}
      <div className="w-full max-w-md mb-8">
        <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-4 text-center">
          Select Difficulty
        </h3>
        
        <div className="grid gap-3">
          {DIFFICULTY_OPTIONS.map((option) => (
            <button
              key={option.id}
              onClick={() => setSelectedDifficulty(option.id)}
              className={cn(
                "relative flex items-center gap-4 p-4 rounded-xl",
                "border-2 transition-all duration-200",
                "text-left",
                selectedDifficulty === option.id
                  ? option.color === 'emerald'
                    ? "bg-emerald-900/20 border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.15)]"
                    : option.color === 'amber'
                    ? "bg-amber-900/20 border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.15)]"
                    : "bg-red-900/20 border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.15)]"
                  : "bg-slate-800/30 border-slate-700/50 hover:border-slate-600"
              )}
            >
              {/* Icon */}
              <div className={cn(
                "w-12 h-12 rounded-lg flex items-center justify-center",
                option.color === 'emerald' ? "bg-emerald-900/50 text-emerald-400" :
                option.color === 'amber' ? "bg-amber-900/50 text-amber-400" :
                "bg-red-900/50 text-red-400"
              )}>
                {option.icon}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="font-bold text-white">{option.name}</div>
                <div className="text-xs text-slate-400">{option.description}</div>
              </div>

              {/* Checkmark */}
              {selectedDifficulty === option.id && (
                <div className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center",
                  option.color === 'emerald' ? "bg-emerald-500" :
                  option.color === 'amber' ? "bg-amber-500" :
                  "bg-red-500"
                )}>
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Selected Features */}
        {selectedOption && (
          <div className="mt-4 p-3 rounded-lg bg-slate-800/30 border border-slate-700/30">
            <div className="flex flex-wrap gap-2">
              {selectedOption.features.map((feature, i) => (
                <span
                  key={i}
                  className={cn(
                    "px-2 py-1 rounded text-xs",
                    selectedOption.color === 'emerald' ? "bg-emerald-900/30 text-emerald-400" :
                    selectedOption.color === 'amber' ? "bg-amber-900/30 text-amber-400" :
                    "bg-red-900/30 text-red-400"
                  )}
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Start Button */}
      <Button
        onClick={() => onStart(selectedDifficulty)}
        size="lg"
        className={cn(
          "w-full max-w-md h-14 text-lg font-bold",
          "bg-gradient-to-r from-red-600 to-red-700",
          "hover:from-red-500 hover:to-red-600",
          "shadow-lg shadow-red-900/30",
          "group"
        )}
      >
        Enter The Room
        <ChevronRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
      </Button>

      {/* Disclaimer */}
      <p className="mt-6 text-[10px] sm:text-xs text-slate-500 text-center max-w-sm">
        This is a training simulation. Learn to recognize and resist real-world manipulation tactics.
      </p>
    </div>
  );
};

export default GameSetup;
