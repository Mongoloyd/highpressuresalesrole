// components/BeatTheCloser/BeatTheCloser.tsx

import React, { useState, useCallback, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useGameState } from '../../hooks/useGameState';
import { useAIChat } from '../../hooks/useAIChat';
import { GameConfig, Difficulty, GameResult, AnalysisResult } from '../../types/game';
import { HINT_PROMPTS } from '../../lib/prompts';

import { GameSetup } from './GameSetup';
import { GameHeader } from './GameHeader';
import { ChatArea } from './ChatArea';
import { InputArea } from './InputArea';
import { ActionButtons } from './ActionButtons';
import { ResultsScreen } from './ResultsScreen';

interface BeatTheCloserProps {
  /** Gemini API Key - required for AI functionality */
  apiKey: string;
  /** Whether the component is embedded in a page (vs full page) */
  embedded?: boolean;
  /** Maximum height when embedded (default: 600px) */
  maxHeight?: string;
  /** Callback when game ends */
  onGameEnd?: (result: GameResult) => void;
  /** Callback to request emailing results */
  onRequestEmail?: (result: GameResult) => void;
  /** Show hint system (disabled on nightmare mode regardless) */
  showHints?: boolean;
  /** Custom class name */
  className?: string;
}

export const BeatTheCloser: React.FC<BeatTheCloserProps> = ({
  apiKey,
  embedded = false,
  maxHeight = '700px',
  onGameEnd,
  onRequestEmail,
  showHints = true,
  className
}) => {
  const config: GameConfig = {
    maxResistance: 7,
    hintsPerGame: 3,
    showHints,
    embedded,
    onGameEnd,
    onRequestEmail,
    geminiApiKey: apiKey
  };

  const {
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
  } = useGameState(config);

  const { sendMessage, analyzeGame, isLoading, error } = useAIChat({
    apiKey,
    difficulty: gameState.difficulty
  });

  const [currentHint, setCurrentHint] = useState<string | null>(null);
  const [gameResult, setGameResult] = useState<GameResult | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzingState] = useState(false);

  // Handle game start
  const handleStart = useCallback((difficulty: Difficulty) => {
    startGame(difficulty);
    setGameResult(null);
    setAnalysis(null);
  }, [startGame]);

  // Handle sending a message
  const handleSend = useCallback(async (userText: string) => {
    // Check for loss condition first
    if (checkLossCondition(userText)) {
      addMessage('user', userText);
      const result = endGame('user_lost');
      setGameResult(result);
      
      // Start analysis
      setIsAnalyzingState(true);
      const analysisResult = await analyzeGame(gameState.messages, false);
      setAnalysis(analysisResult);
      setIsAnalyzingState(false);
      return;
    }

    // Add user message
    addMessage('user', userText);

    // Get AI response
    const response = await sendMessage(userText, gameState.messages);
    
    // Check if AI conceded (user won)
    if (response.text.toLowerCase().includes("fine. you win") || 
        response.text.toLowerCase().includes("i can't close you")) {
      addMessage('closer', response.text, response.tacticLog);
      const result = endGame('user_won', 'resistance');
      setGameResult(result);
      
      // Start analysis
      setIsAnalyzingState(true);
      const analysisResult = await analyzeGame([...gameState.messages, { 
        id: crypto.randomUUID(), 
        role: 'closer', 
        text: response.text, 
        timestamp: new Date() 
      }], true);
      setAnalysis(analysisResult);
      setIsAnalyzingState(false);
      return;
    }

    // Add AI response
    addMessage('closer', response.text, response.tacticLog);

    // Check win condition based on user's message
    const winCondition = checkWinCondition(userText, response.tacticLog);
    if (winCondition) {
      const result = endGame('user_won', winCondition);
      setGameResult(result);
      
      // Start analysis
      setIsAnalyzingState(true);
      const analysisResult = await analyzeGame(gameState.messages, true);
      setAnalysis(analysisResult);
      setIsAnalyzingState(false);
      return;
    }

    // Update resistance based on tactic log
    if (response.tacticLog) {
      const resistanceChange = calculateResistanceChange(response.tacticLog.user_resistance_detected);
      updateResistance(resistanceChange);

      // Check if user won via resistance score
      if (gameState.resistanceScore + resistanceChange >= config.maxResistance) {
        const result = endGame('user_won', 'resistance');
        setGameResult(result);
        
        // Start analysis
        setIsAnalyzingState(true);
        const analysisResult = await analyzeGame(gameState.messages, true);
        setAnalysis(analysisResult);
        setIsAnalyzingState(false);
      }
    }
  }, [
    gameState.messages,
    gameState.resistanceScore,
    config.maxResistance,
    addMessage,
    sendMessage,
    endGame,
    checkWinCondition,
    checkLossCondition,
    updateResistance,
    analyzeGame
  ]);

  // Calculate resistance change based on user response type
  const calculateResistanceChange = (type: string): number => {
    switch (type) {
      case 'firm_no': return 1;
      case 'soft_deflection': return 0.5;
      case 'wavering': return -0.5;
      case 'agreement': return -1;
      case 'question': return 0;
      case 'tactic_callout': return 7; // Instant win
      default: return 0;
    }
  };

  // Handle hint request
  const handleHintRequest = useCallback(() => {
    if (useHint()) {
      // Get the last tactic used
      const lastTactic = gameState.tacticsUsed[gameState.tacticsUsed.length - 1];
      if (lastTactic) {
        const hintKey = lastTactic.tactic_used.toUpperCase().replace(/[^A-Z_]/g, '_');
        const hint = HINT_PROMPTS[hintKey] || HINT_PROMPTS['FALSE_URGENCY'];
        setCurrentHint(hint);
      } else {
        setCurrentHint("💡 Watch for pressure tactics like urgency, scarcity, and fear appeals.");
      }
    }
  }, [gameState.tacticsUsed, useHint]);

  // Handle give up
  const handleGiveUp = useCallback(async () => {
    const result = endGame('user_quit');
    setGameResult(result);
    
    // Start analysis
    setIsAnalyzingState(true);
    const analysisResult = await analyzeGame(gameState.messages, false);
    setAnalysis(analysisResult);
    setIsAnalyzingState(false);
  }, [endGame, analyzeGame, gameState.messages]);

  // Handle tactic spotted
  const handleTacticSpotted = useCallback(async (tacticId: string) => {
    // Check if the tactic matches what was recently used
    const lastTactic = gameState.tacticsUsed[gameState.tacticsUsed.length - 1];
    
    // For simplicity, we'll give credit if they identify any valid tactic
    // In a more sophisticated version, you'd check if it matches the last used tactic
    const tacticCalloutMessage = `That's ${tacticId.toLowerCase().replace(/_/g, ' ')}! I recognize that manipulation tactic.`;
    
    addMessage('user', tacticCalloutMessage);
    
    // This is considered a win
    const result = endGame('user_won', 'tactic_callout');
    setGameResult(result);
    
    // Add AI concession
    addMessage('closer', "Fine. You win. I can't close you.");
    
    // Start analysis
    setIsAnalyzingState(true);
    const analysisResult = await analyzeGame(gameState.messages, true);
    setAnalysis(analysisResult);
    setIsAnalyzingState(false);
  }, [gameState.tacticsUsed, gameState.messages, addMessage, endGame, analyzeGame]);

  // Handle play again
  const handlePlayAgain = useCallback(() => {
    resetGame();
    setGameResult(null);
    setAnalysis(null);
  }, [resetGame]);

  // Handle email request
  const handleEmailResults = useCallback(() => {
    if (gameResult) {
      onRequestEmail?.(gameResult);
    }
  }, [gameResult, onRequestEmail]);

  // Determine what to render based on game status
  const renderContent = () => {
    // Setup screen
    if (gameState.status === 'setup') {
      return <GameSetup onStart={handleStart} />;
    }

    // Results screen
    if (gameState.status === 'user_won' || 
        gameState.status === 'user_lost' || 
        gameState.status === 'user_quit') {
      return (
        <ResultsScreen
          result={gameResult!}
          analysis={analysis}
          isAnalyzing={isAnalyzing}
          onPlayAgain={handlePlayAgain}
          onEmailResults={onRequestEmail ? handleEmailResults : undefined}
        />
      );
    }

    // Playing - main game interface
    return (
      <div className="flex flex-col h-full">
        <GameHeader
          resistanceScore={gameState.resistanceScore}
          maxResistance={config.maxResistance}
          turns={gameState.turns}
          tacticsCount={gameState.tacticsUsed.length}
          difficulty={gameState.difficulty}
          startTime={gameState.startTime}
        />

        <div className="flex-1 flex flex-col min-h-0 relative">
          <ChatArea
            messages={gameState.messages}
            isLoading={isLoading}
            className="flex-1"
          />

          <ActionButtons
            hintsRemaining={gameState.hintsRemaining}
            showHints={config.showHints && gameState.difficulty !== 'nightmare'}
            onHintRequest={handleHintRequest}
            onGiveUp={handleGiveUp}
            onTacticSpotted={handleTacticSpotted}
            disabled={isLoading}
            currentHint={currentHint}
          />

          <InputArea
            onSend={handleSend}
            disabled={isLoading}
            placeholder="Stand your ground..."
          />
        </div>
      </div>
    );
  };

  return (
    <div
      className={cn(
        "flex flex-col bg-slate-950 text-white overflow-hidden",
        embedded ? "rounded-xl border border-slate-800 shadow-2xl" : "min-h-screen",
        className
      )}
      style={embedded ? { maxHeight, height: maxHeight } : undefined}
    >
      {renderContent()}
    </div>
  );
};

export default BeatTheCloser;
