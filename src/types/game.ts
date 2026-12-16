export type Language = 'ru' | 'en';

export type ScreenRating = 'smart' | 'dumb';

export type TimerOption = 0 | 30 | 45 | 60;

export type WinMode = 'score' | 'rounds';

export interface Question {
  id: string;
  text: string;
}

export interface Deck {
  id: string;
  icon: string;
  accent: 'emerald' | 'amber' | 'sky' | 'rose';
  name: Record<Language, string>;
  description: Record<Language, string>;
  questions: Record<Language, Question[]>;
}

export interface Player {
  id: string;
  name: string;
  avatar: string;
  color: string;
  score: number;
}

export interface SavedPlayerProfile {
  id: string;
  name: string;
  avatar: string;
  color: string;
}

export interface RoundAnswer {
  playerId: string;
  rating: ScreenRating;
}

export interface GameConfig {
  selectedDeckIds: string[];
  timerSeconds: TimerOption;
  winMode: WinMode;
  targetScore: number;
  roundLimit: number;
}

export type RoundPhase =
  | 'host-handoff'     // Pass phone to host -> Hold button to open secret 3 questions
  | 'host-pick'        // Host picks 1 of 3 questions + confirms
  | 'read-question'    // Read question aloud + optional timer
  | 'listen-player'    // Current responder speaks aloud -> Host taps "Rate answer"
  | 'rate-player'      // Host selects Smart/Dumb & explicitly taps Confirm (prevents double-voting!)
  | 'host-review'      // Host secretly reviews all assignments (can toggle to fix mistakes) before hiding
  | 'decider-handoff'  // Pass phone to last responder -> Hold button to open screen choice
  | 'decider-choose'   // Decider picks Smart or Dumb screen & taps Open Screen
  | 'reveal'           // Dramatic animated reveal of opened screen + round points
  | 'scoreboard';      // Ranked leaderboard / Victory screen

export interface RoundState {
  phase: RoundPhase;
  candidateQuestions: Question[];
  selectedQuestion: Question | null;
  currentResponderIndex: number;
  answers: RoundAnswer[];
  chosenScreen: ScreenRating | null;
  pointsAwarded: boolean;
}

export interface ActiveGameState {
  id: string;
  startedAt: number;
  updatedAt: number;
  players: Player[];
  config: GameConfig;
  currentRound: number;
  hostIndex: number;
  round: RoundState;
}

export interface HistoryEntry {
  questionId: string;
  questionText: string;
  deckId: string;
  hostName: string;
  round: number;
  timestamp: number;
  chosenScreen: ScreenRating | null;
}

export interface AppSettings {
  language: Language;
  wakeLockEnabled: boolean;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  defaultConfig: GameConfig;
}

export type AppScreen =
  | 'home'
  | 'setup-players'
  | 'setup-decks'
  | 'setup-rules'
  | 'game';
