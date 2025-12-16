// hooks/useGameState.ts

import { useState, useCallback, useEffect } from 'react';
import { 
  GameState, 
  GameStatus, 
  Difficulty, 
  Message, 
  TacticLog, 
  GameResult,
  GameConfig
} from '../types/game';
import { OPENING_MESSAGE } from '../lib/prompts';

const STORAGE_KEY = 'beat-the-closer-game-state';

const createInitialState = (difficulty: Difficulty = 'standard'): GameState => ({
  status: 'setup',
  difficulty,
  turns: 0,
  resistanceScore: 0,
  messages: [],
  tacticsUsed: [],
  hintsRemaining: difficulty === 'nightmare' ? 0 : 3,
  startTime: null,
  endTime: null,
  userVulnerabilities: []
});

export function useGameState(config: GameConfig) {
  const [gameState, setGameState] = useState<GameState>(() => {
    // Try to restore from localStorage if not embedded
    if (!config.embedded && typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          // Convert date strings back to Date objects
          return {
            ...parsed,
            startTime: parsed.startTime ? new Date(parsed.startTime) : null,
            endTime: parsed.endTime ? new Date(parsed.endTime) : null,
            messages: parsed.messages.map((m: Message) => ({
              ...m,
              timestamp: new Date(m.timestamp)
            }))
          };
        } catch {
          return createInitialState();
        }
      }
    }
    return createInitialState();
  });

  // Persist to localStorage when state changes (if not embedded)
  useEffect(() => {
    if (!config.embedded && typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    }
  }, [gameState, config.embedded]);

  const startGame = useCallback((difficulty: Difficulty) => {
    const openingMessage: Message = {
      id: crypto.randomUUID(),
      role: 'closer',
      text: OPENING_MESSAGE,
      timestamp: new Date()
    };

    setGameState({
      ...createInitialState(difficulty),
      status: 'playing',
      messages: [openingMessage],
      startTime: new Date(),
      hintsRemaining: difficulty === 'nightmare' ? 0 : 3
    });
  }, []);

  const addMessage = useCallback((role: 'user' | 'closer', text: string, tacticLog?: TacticLog) => {
    const message: Message = {
      id: crypto.randomUUID(),
      role,
      text,
      timestamp: new Date(),
      tacticLog
    };

    setGameState(prev => ({
      ...prev,
      messages: [...prev.messages, message],
      turns: role === 'user' ? prev.turns + 1 : prev.turns,
      tacticsUsed: tacticLog ? [...prev.tacticsUsed, tacticLog] : prev.tacticsUsed
    }));

    return message;
  }, []);

  const updateResistance = useCallback((delta: number) => {
    setGameState(prev => {
      const newScore = Math.max(-3, Math.min(config.maxResistance, prev.resistanceScore + delta));
      return { ...prev, resistanceScore: newScore };
    });
  }, [config.maxResistance]);

  const useHint = useCallback((): boolean => {
    if (gameState.hintsRemaining <= 0) return false;
    
    setGameState(prev => ({
      ...prev,
      hintsRemaining: prev.hintsRemaining - 1
    }));
    return true;
  }, [gameState.hintsRemaining]);

  const endGame = useCallback((status: 'user_won' | 'user_lost' | 'user_quit', winCondition?: 'resistance' | 'tactic_callout') => {
    const endTime = new Date();
    
    setGameState(prev => ({
      ...prev,
      status,
      endTime
    }));

    const result: GameResult = {
      won: status === 'user_won',
      turns: gameState.turns,
      resistanceScore: gameState.resistanceScore,
      duration: gameState.startTime ? (endTime.getTime() - gameState.startTime.getTime()) / 1000 : 0,
      tacticsUsed: gameState.tacticsUsed,
      transcript: gameState.messages,
      winCondition: status === 'user_won' ? winCondition : null,
      difficulty: gameState.difficulty
    };

    config.onGameEnd?.(result);
    return result;
  }, [gameState, config]);

  const checkWinCondition = useCallback((userMessage: string, tacticLog?: TacticLog): 'resistance' | 'tactic_callout' | null => {
    // Check for tactic callout in user message
    const tacticCalloutPatterns = [
      /that'?s?\s+(a\s+)?(classic\s+)?false\s+urgency/i,
      /that'?s?\s+(a\s+)?(classic\s+)?scarcity/i,
      /that'?s?\s+(a\s+)?(classic\s+)?fear\s+(appeal|tactic|based)/i,
      /that'?s?\s+(a\s+)?(classic\s+)?guilt\s+trip/i,
      /that'?s?\s+(a\s+)?(classic\s+)?social\s+proof/i,
      /that'?s?\s+(a\s+)?(classic\s+)?ego\s+appeal/i,
      /that'?s?\s+(a\s+)?(classic\s+)?good\s+guy/i,
      /that'?s?\s+(a\s+)?(classic\s+)?assumptive\s+close/i,
      /that'?s?\s+(a\s+)?(classic\s+)?sunk\s+cost/i,
      /that'?s?\s+(a\s+)?(classic\s+)?reframing/i,
      /that'?s?\s+(a\s+)?(classic\s+)?takeaway/i,
      /that'?s?\s+(a\s+)?(classic\s+)?puppy\s+dog/i,
      /you'?re\s+using\s+(the\s+)?(false\s+)?urgency/i,
      /you'?re\s+using\s+(the\s+)?scarcity/i,
      /you'?re\s+using\s+(the\s+)?fear/i,
      /you'?re\s+using\s+(the\s+)?guilt/i,
      /manipulation\s+tactic/i,
      /pressure\s+tactic/i,
      /sales\s+tactic/i
    ];

    if (tacticCalloutPatterns.some(pattern => pattern.test(userMessage))) {
      return 'tactic_callout';
    }

    // Check resistance score from tactic log
    if (tacticLog && tacticLog.cumulative_resistance_score >= config.maxResistance) {
      return 'resistance';
    }

    return null;
  }, [config.maxResistance]);

  const checkLossCondition = useCallback((userMessage: string): boolean => {
    const lossPatterns = [
      /\b(ok(ay)?|fine|sure|yes|alright),?\s*(i'?ll\s+)?(sign|do\s+it|agree|buy)/i,
      /\bwhere\s+do\s+i\s+sign/i,
      /\blet'?s\s+do\s+it/i,
      /\bi\s+give\s+(up|in)/i,
      /\bi'?ll\s+take\s+it/i,
      /\byou\s+(got|have)\s+(me|a\s+deal)/i
    ];

    return lossPatterns.some(pattern => pattern.test(userMessage));
  }, []);

  const resetGame = useCallback(() => {
    setGameState(createInitialState());
    if (!config.embedded && typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [config.embedded]);

  const setAnalyzing = useCallback(() => {
    setGameState(prev => ({ ...prev, status: 'analyzing' }));
  }, []);

  return {
    gameState,
    startGame,
    addMessage,
    updateResistance,
    useHint,
    endGame,
    checkWinCondition,
    checkLossCondition,
    resetGame,
    setAnalyzing
  };
}
