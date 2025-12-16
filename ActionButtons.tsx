// components/BeatTheCloser/ActionButtons.tsx

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Lightbulb, DoorOpen, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { TACTIC_LIST } from '../../lib/tactics';

interface ActionButtonsProps {
  hintsRemaining: number;
  showHints: boolean;
  onHintRequest: () => void;
  onGiveUp: () => void;
  onTacticSpotted: (tacticId: string) => void;
  disabled?: boolean;
  currentHint?: string | null;
  className?: string;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  hintsRemaining,
  showHints,
  onHintRequest,
  onGiveUp,
  onTacticSpotted,
  disabled = false,
  currentHint,
  className
}) => {
  const [showTacticModal, setShowTacticModal] = useState(false);
  const [showGiveUpConfirm, setShowGiveUpConfirm] = useState(false);
  const [showHintDisplay, setShowHintDisplay] = useState(false);

  const handleHintClick = () => {
    if (hintsRemaining > 0) {
      onHintRequest();
      setShowHintDisplay(true);
      // Auto-hide hint after 8 seconds
      setTimeout(() => setShowHintDisplay(false), 8000);
    }
  };

  const handleTacticSelect = (tacticId: string) => {
    setShowTacticModal(false);
    onTacticSpotted(tacticId);
  };

  const handleGiveUpConfirm = () => {
    setShowGiveUpConfirm(false);
    onGiveUp();
  };

  return (
    <>
      {/* Hint Display Banner */}
      {showHintDisplay && currentHint && (
        <div className="absolute top-16 left-2 right-2 sm:left-4 sm:right-4 z-20 animate-in slide-in-from-top-2 duration-300">
          <div className="bg-amber-900/90 backdrop-blur-sm border border-amber-700/50 rounded-xl px-4 py-3 shadow-lg">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-100 flex-1">{currentHint}</p>
              <button 
                onClick={() => setShowHintDisplay(false)}
                className="text-amber-400 hover:text-amber-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons Row */}
      <div className={cn(
        "flex items-center justify-center gap-2 sm:gap-3 px-3 py-2 border-t border-slate-800/50 bg-slate-900/50",
        className
      )}>
        {/* Hint Button */}
        {showHints && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleHintClick}
            disabled={disabled || hintsRemaining <= 0}
            className={cn(
              "text-xs sm:text-sm gap-1.5",
              "text-amber-400 hover:text-amber-300 hover:bg-amber-900/20",
              "disabled:text-slate-600 disabled:hover:bg-transparent"
            )}
          >
            <Lightbulb className="w-4 h-4" />
            <span className="hidden sm:inline">Hint</span>
            <span className="text-[10px] text-amber-500/70">({hintsRemaining})</span>
          </Button>
        )}

        {/* Tactic Spotter Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowTacticModal(true)}
          disabled={disabled}
          className={cn(
            "text-xs sm:text-sm gap-1.5",
            "text-emerald-400 hover:text-emerald-300 hover:bg-emerald-900/20"
          )}
        >
          <Search className="w-4 h-4" />
          <span className="hidden sm:inline">Spot Tactic</span>
          <span className="sm:hidden">Tactic</span>
        </Button>

        {/* Give Up Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowGiveUpConfirm(true)}
          disabled={disabled}
          className={cn(
            "text-xs sm:text-sm gap-1.5",
            "text-slate-400 hover:text-red-400 hover:bg-red-900/20"
          )}
        >
          <DoorOpen className="w-4 h-4" />
          <span className="hidden sm:inline">Give Up</span>
          <span className="sm:hidden">Quit</span>
        </Button>
      </div>

      {/* Tactic Spotter Modal */}
      <Dialog open={showTacticModal} onOpenChange={setShowTacticModal}>
        <DialogContent className="bg-slate-900 border-slate-700 max-w-md max-h-[80vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="text-emerald-400">🎯 Spot the Tactic</DialogTitle>
            <DialogDescription className="text-slate-400">
              Which manipulation tactic is The Closer using right now? 
              Identify it correctly to win instantly!
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex-1 overflow-y-auto pr-2 -mr-2">
            <div className="grid gap-2 py-2">
              {TACTIC_LIST.map((tactic) => (
                <button
                  key={tactic.id}
                  onClick={() => handleTacticSelect(tactic.id)}
                  className={cn(
                    "text-left px-4 py-3 rounded-lg",
                    "bg-slate-800/50 border border-slate-700/50",
                    "hover:bg-emerald-900/30 hover:border-emerald-700/50",
                    "transition-all duration-200",
                    "group"
                  )}
                >
                  <div className="font-medium text-slate-200 group-hover:text-emerald-300">
                    {tactic.name}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                    {tactic.description}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Give Up Confirmation Modal */}
      <Dialog open={showGiveUpConfirm} onOpenChange={setShowGiveUpConfirm}>
        <DialogContent className="bg-slate-900 border-slate-700 max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-red-400">🚪 Give Up?</DialogTitle>
            <DialogDescription className="text-slate-400">
              Are you sure you want to give up? The Closer wins if you quit now.
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => setShowGiveUpConfirm(false)}
              className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-800"
            >
              Keep Fighting
            </Button>
            <Button
              variant="destructive"
              onClick={handleGiveUpConfirm}
              className="flex-1"
            >
              I Give Up
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ActionButtons;
