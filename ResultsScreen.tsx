// components/BeatTheCloser/ResultsScreen.tsx

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { GameResult, AnalysisResult, ScoreCard } from '../../types/game';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { 
  Trophy, 
  XCircle, 
  RotateCcw, 
  Mail, 
  ChevronDown, 
  ChevronUp,
  Clock,
  Target,
  Zap,
  BookOpen,
  Shield,
  Loader2
} from 'lucide-react';

interface ResultsScreenProps {
  result: GameResult;
  analysis: AnalysisResult | null;
  isAnalyzing: boolean;
  onPlayAgain: () => void;
  onEmailResults?: () => void;
  className?: string;
}

const ScoreBar: React.FC<{ label: string; score: number; max?: number }> = ({ 
  label, 
  score, 
  max = 10 
}) => {
  const percentage = (score / max) * 100;
  const getColor = () => {
    if (percentage >= 80) return 'bg-emerald-500';
    if (percentage >= 60) return 'bg-amber-500';
    if (percentage >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-slate-400">{label}</span>
        <span className="text-white font-medium">{score}/{max}</span>
      </div>
      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
        <div 
          className={cn("h-full rounded-full transition-all duration-700", getColor())}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

const GradeDisplay: React.FC<{ grade: string }> = ({ grade }) => {
  const getGradeColor = () => {
    if (grade.startsWith('A')) return 'text-emerald-400 border-emerald-500/50 bg-emerald-500/10';
    if (grade.startsWith('B')) return 'text-blue-400 border-blue-500/50 bg-blue-500/10';
    if (grade.startsWith('C')) return 'text-amber-400 border-amber-500/50 bg-amber-500/10';
    return 'text-red-400 border-red-500/50 bg-red-500/10';
  };

  return (
    <div className={cn(
      "inline-flex items-center justify-center w-16 h-16 rounded-xl border-2 font-black text-2xl",
      getGradeColor()
    )}>
      {grade}
    </div>
  );
};

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  result,
  analysis,
  isAnalyzing,
  onPlayAgain,
  onEmailResults,
  className
}) => {
  const [showFullAnalysis, setShowFullAnalysis] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [email, setEmail] = useState('');

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEmailSubmit = () => {
    // TODO: Implement email sending
    onEmailResults?.();
    setShowEmailModal(false);
  };

  return (
    <div className={cn(
      "flex flex-col min-h-full px-4 py-6 overflow-y-auto",
      "bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950",
      className
    )}>
      {/* Result Header */}
      <div className="text-center mb-6">
        {result.won ? (
          <>
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-900/30 border-2 border-emerald-500/50 mb-4 animate-in zoom-in duration-500">
              <Trophy className="w-10 h-10 text-emerald-400" />
            </div>
            <h1 className="text-3xl font-black text-emerald-400 mb-2">YOU WON!</h1>
            <p className="text-slate-400">
              {result.winCondition === 'tactic_callout' 
                ? "You identified their manipulation tactic!"
                : "You held firm and resisted the pressure!"
              }
            </p>
          </>
        ) : (
          <>
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-900/30 border-2 border-red-500/50 mb-4 animate-in zoom-in duration-500">
              <XCircle className="w-10 h-10 text-red-400" />
            </div>
            <h1 className="text-3xl font-black text-red-400 mb-2">YOU LOST</h1>
            <p className="text-slate-400">The Closer got you this time. Learn from it!</p>
          </>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-slate-800/50 rounded-xl p-3 text-center border border-slate-700/50">
          <Clock className="w-5 h-5 text-slate-400 mx-auto mb-1" />
          <div className="text-lg font-bold text-white">{formatDuration(result.duration)}</div>
          <div className="text-[10px] text-slate-500 uppercase">Duration</div>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-3 text-center border border-slate-700/50">
          <Target className="w-5 h-5 text-slate-400 mx-auto mb-1" />
          <div className="text-lg font-bold text-white">{result.turns}</div>
          <div className="text-[10px] text-slate-500 uppercase">Turns</div>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-3 text-center border border-slate-700/50">
          <Zap className="w-5 h-5 text-slate-400 mx-auto mb-1" />
          <div className="text-lg font-bold text-white">{result.tacticsUsed.length}</div>
          <div className="text-[10px] text-slate-500 uppercase">Tactics Used</div>
        </div>
      </div>

      {/* Scorecard */}
      {isAnalyzing ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-blue-400 mx-auto mb-3 animate-spin" />
            <p className="text-slate-400">Analyzing your performance...</p>
          </div>
        </div>
      ) : analysis ? (
        <>
          {/* Grade & Scores */}
          <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50 mb-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
                Performance
              </h3>
              <GradeDisplay grade={analysis.scoreCard.overallGrade} />
            </div>
            
            <div className="space-y-3">
              <ScoreBar label="Composure" score={analysis.scoreCard.composure} />
              <ScoreBar label="Firmness" score={analysis.scoreCard.firmness} />
              <ScoreBar label="Tactic Recognition" score={analysis.scoreCard.tacticRecognition} />
              <ScoreBar label="Objection Quality" score={analysis.scoreCard.objectionQuality} />
              <ScoreBar label="Vulnerability Resistance" score={analysis.scoreCard.vulnerabilityResistance} />
            </div>
          </div>

          {/* Key Lessons */}
          {analysis.lessons.length > 0 && (
            <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50 mb-4">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
                  Key Lessons
                </h3>
              </div>
              <ul className="space-y-2">
                {analysis.lessons.slice(0, 3).map((lesson, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                    <span className="text-amber-400 font-bold">{i + 1}.</span>
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Power Phrases */}
          {analysis.powerPhrases.length > 0 && (
            <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50 mb-4">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
                  Power Phrases
                </h3>
              </div>
              <div className="space-y-2">
                {analysis.powerPhrases.slice(0, 3).map((phrase, i) => (
                  <div 
                    key={i} 
                    className="px-3 py-2 bg-emerald-900/20 rounded-lg border border-emerald-800/30 text-sm text-emerald-300"
                  >
                    "{phrase}"
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Expand Full Analysis */}
          <button
            onClick={() => setShowFullAnalysis(!showFullAnalysis)}
            className="flex items-center justify-center gap-2 w-full py-3 text-sm text-slate-400 hover:text-slate-300 transition-colors"
          >
            {showFullAnalysis ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Hide Full Analysis
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                Show Full Analysis
              </>
            )}
          </button>

          {/* Full Analysis Expansion */}
          {showFullAnalysis && (
            <div className="space-y-4 mb-4 animate-in slide-in-from-top-2 duration-300">
              {/* Tactics Breakdown */}
              {analysis.tacticsBreakdown.length > 0 && (
                <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                  <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider mb-3">
                    Tactics Used Against You
                  </h3>
                  <div className="space-y-4">
                    {analysis.tacticsBreakdown.map((item, i) => (
                      <div key={i} className="border-l-2 border-red-800/50 pl-3">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs text-slate-500">Turn {item.turn}</span>
                          <span className="px-2 py-0.5 rounded text-xs bg-red-900/30 text-red-400">
                            {item.tacticName}
                          </span>
                        </div>
                        <p className="text-sm text-slate-300 italic mb-2">"{item.quote}"</p>
                        <p className="text-xs text-slate-500">{item.explanation}</p>
                        {item.betterCounter && (
                          <div className="mt-2 px-2 py-1.5 bg-emerald-900/20 rounded text-xs text-emerald-400">
                            <strong>Better response:</strong> "{item.betterCounter}"
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Vulnerable Moments */}
              {analysis.vulnerableMoments.length > 0 && (
                <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                  <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-3">
                    Vulnerable Moments
                  </h3>
                  <div className="space-y-3">
                    {analysis.vulnerableMoments.map((moment, i) => (
                      <div key={i} className="p-3 bg-amber-900/10 rounded-lg border border-amber-800/30">
                        <div className="font-medium text-amber-300 text-sm">{moment.title}</div>
                        <p className="text-xs text-slate-400 mt-1">{moment.description}</p>
                        {moment.lesson && (
                          <p className="text-xs text-amber-400/70 mt-1">💡 {moment.lesson}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Strong Moments */}
              {analysis.strongMoments.length > 0 && (
                <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                  <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-3">
                    Your Strongest Moments
                  </h3>
                  <div className="space-y-3">
                    {analysis.strongMoments.map((moment, i) => (
                      <div key={i} className="p-3 bg-emerald-900/10 rounded-lg border border-emerald-800/30">
                        <div className="font-medium text-emerald-300 text-sm">{moment.title}</div>
                        <p className="text-xs text-slate-400 mt-1">{moment.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* All Power Phrases */}
              {analysis.powerPhrases.length > 3 && (
                <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                  <h3 className="text-sm font-bold text-blue-400 uppercase tracking-wider mb-3">
                    All Power Phrases
                  </h3>
                  <div className="space-y-2">
                    {analysis.powerPhrases.map((phrase, i) => (
                      <div 
                        key={i} 
                        className="px-3 py-2 bg-blue-900/20 rounded-lg border border-blue-800/30 text-sm text-blue-300"
                      >
                        "{phrase}"
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-slate-500">Analysis unavailable</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-auto pt-4 space-y-3">
        <Button
          onClick={onPlayAgain}
          size="lg"
          className={cn(
            "w-full h-12 font-bold",
            "bg-gradient-to-r from-blue-600 to-blue-700",
            "hover:from-blue-500 hover:to-blue-600",
            "shadow-lg shadow-blue-900/30"
          )}
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Play Again
        </Button>

        {onEmailResults && (
          <Button
            onClick={() => setShowEmailModal(true)}
            variant="outline"
            size="lg"
            className="w-full h-12 border-slate-600 text-slate-300 hover:bg-slate-800"
          >
            <Mail className="w-5 h-5 mr-2" />
            Email Results
          </Button>
        )}
      </div>

      {/* Email Modal */}
      <Dialog open={showEmailModal} onOpenChange={setShowEmailModal}>
        <DialogContent className="bg-slate-900 border-slate-700 max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-white">📧 Email Your Results</DialogTitle>
            <DialogDescription className="text-slate-400">
              Get a copy of your transcript, analysis, and tactics breakdown.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 mt-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className={cn(
                "w-full px-4 py-3 rounded-lg",
                "bg-slate-800 border border-slate-700",
                "text-slate-100 placeholder:text-slate-500",
                "focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              )}
            />
            
            <Button
              onClick={handleEmailSubmit}
              disabled={!email.includes('@')}
              className="w-full bg-blue-600 hover:bg-blue-500"
            >
              Send Results
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ResultsScreen;
