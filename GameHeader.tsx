// components/BeatTheCloser/GameHeader.tsx

import React from 'react';
import { cn } from '@/lib/utils';
import { ResistanceMeter } from './ResistanceMeter';
import { Flame, Clock, Zap } from 'lucide-react';
import { Difficulty } from '../../types/game';

interface GameHeaderProps {
  resistanceScore: number;
  maxResistance: number;
  turns: number;
  tacticsCount: number;
  difficulty: Difficulty;
  startTime: Date | null;
  className?: string;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  resistanceScore,
  maxResistance,
  turns,
  tacticsCount,
  difficulty,
  startTime,
  className
}) => {
  const [elapsed, setElapsed] = React.useState(0);

  React.useEffect(() => {
    if (!startTime) return;
    
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime.getTime()) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyBadge = () => {
    switch (difficulty) {
      case 'rookie':
        return { label: 'Rookie', color: 'text-emerald-400 bg-emerald-900/30 border-emerald-700/50' };
      case 'nightmare':
        return { label: 'Nightmare', color: 'text-red-400 bg-red-900/30 border-red-700/50' };
      default:
        return { label: 'Standard', color: 'text-amber-400 bg-amber-900/30 border-amber-700/50' };
    }
  };

  const diffBadge = getDifficultyBadge();

  return (
    <div className={cn(
      "flex items-center justify-between gap-2 px-3 py-2.5 sm:px-4 sm:py-3",
      "bg-slate-900/95 backdrop-blur-sm border-b border-slate-800",
      "sticky top-0 z-10",
      className
    )}>
      {/* Left: Logo & Difficulty */}
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="flex items-center gap-1.5">
          <Flame className="w-5 h-5 text-red-500" />
          <span className="font-black text-white text-sm sm:text-base hidden sm:block">
            Beat The Closer
          </span>
        </div>
        
        <div className={cn(
          "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border",
          diffBadge.color
        )}>
          {diffBadge.label}
        </div>
      </div>

      {/* Center: Stats (Mobile: hidden, shown below) */}
      <div className="hidden sm:flex items-center gap-4 text-xs text-slate-400">
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          <span>{formatTime(elapsed)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span>Turn {turns}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5" />
          <span>{tacticsCount} tactics</span>
        </div>
      </div>

      {/* Right: Resistance Meter */}
      <ResistanceMeter 
        current={resistanceScore} 
        max={maxResistance}
      />
    </div>
  );
};

export default GameHeader;
