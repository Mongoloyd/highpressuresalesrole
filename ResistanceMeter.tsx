// components/BeatTheCloser/ResistanceMeter.tsx

import React from 'react';
import { cn } from '@/lib/utils';

interface ResistanceMeterProps {
  current: number;
  max: number;
  className?: string;
}

export const ResistanceMeter: React.FC<ResistanceMeterProps> = ({ 
  current, 
  max, 
  className 
}) => {
  const dots = Array.from({ length: max }, (_, i) => i < current);
  const percentage = (current / max) * 100;

  return (
    <div className={cn("flex flex-col items-end gap-1", className)}>
      <span className="text-[10px] uppercase tracking-widest text-slate-400 font-medium">
        Resistance
      </span>
      
      {/* Mobile: Progress bar */}
      <div className="sm:hidden w-full">
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
          <div 
            className={cn(
              "h-full transition-all duration-500 ease-out rounded-full",
              percentage >= 100 ? "bg-emerald-500 animate-pulse" :
              percentage >= 70 ? "bg-emerald-500" :
              percentage >= 40 ? "bg-amber-500" :
              "bg-slate-600"
            )}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-slate-500">{current}/{max}</span>
          {current >= max && (
            <span className="text-[10px] text-emerald-400 font-bold animate-pulse">
              VICTORY!
            </span>
          )}
        </div>
      </div>

      {/* Desktop: Dot indicators */}
      <div className="hidden sm:flex items-center gap-1.5">
        {dots.map((filled, index) => (
          <div
            key={index}
            className={cn(
              "w-3 h-3 rounded-full border-2 transition-all duration-300",
              filled 
                ? "bg-emerald-500 border-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]" 
                : "bg-transparent border-slate-600",
              filled && index === current - 1 && "animate-pulse scale-110"
            )}
          />
        ))}
      </div>
    </div>
  );
};

export default ResistanceMeter;
