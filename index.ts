// components/BeatTheCloser/index.ts

// Main component
export { BeatTheCloser, default } from './BeatTheCloser';

// Sub-components (for custom implementations)
export { GameSetup } from './GameSetup';
export { GameHeader } from './GameHeader';
export { ChatArea } from './ChatArea';
export { MessageBubble } from './MessageBubble';
export { InputArea } from './InputArea';
export { ActionButtons } from './ActionButtons';
export { ResistanceMeter } from './ResistanceMeter';
export { ResultsScreen } from './ResultsScreen';

// Re-export types
export type {
  GameState,
  GameConfig,
  GameResult,
  Message,
  TacticLog,
  Difficulty,
  AnalysisResult,
  ScoreCard
} from '../../types/game';

// Re-export utilities
export { TACTICS_LIBRARY, TACTIC_LIST, findTacticByName } from '../../lib/tactics';
