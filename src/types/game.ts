export type Language = 'ru' | 'en';

export type ThemeMode = 'dark' | 'light';

export type ScreenRating = 'smart' | 'dumb';

export type TimerOption = 0 | 30 | 45 | 60;

export type WinMode = 'score' | 'rounds';

export type DeciderMode = 'host-announces' | 'pass-phone';

export interface Question {
  id: string;
  text: string;
}

export interface AuthenticCard {
  cardId: string;
  label?: string;
  questions: [Question, Question, Question];
}

export interface Deck {
  id: string;
  icon: string;
  accent: 'emerald' | 'amber' | 'sky' | 'rose' | 'violet';
  featured?: boolean;
  name: Record<Language, string>;
  description: Record<Language, string>;
  questions: Record<Language, Question[]>;
  /** Optional grouped 3-question authentic cards (each card has 3 varied-tone prompts) */
  authenticCards?: Record<Language, AuthenticCard[]>;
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
  deciderMode: DeciderMode;
}

export type RoundPhase =
  | 'host-handoff'     // Pass phone to host -> Hold button to open secret 3 questions
  | 'host-pick'        // Host picks 1 of 3 questions + confirms
  | 'read-question'    // Read question aloud + optional timer
  | 'listen-player'    // Current responder speaks aloud -> Host taps "Rate answer"
  | 'rate-player'      // Host selects Smart/Dumb & explicitly taps Confirm
  | 'host-review'      // Host secretly reviews all assignments (can toggle to fix mistakes)
  | 'decider-handoff'  // Optional pass phone to last responder -> Hold to choose screen
  | 'decider-choose'   // Decider picks (or calls out) Smart or Dumb screen -> Open!
  | 'reveal'           // Animated two-screen curtain lift + optional peek at 2nd screen
  | 'scoreboard';      // Visual vertical progress track / Victory finale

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
  /** Cooldown queue of recently skipped candidate IDs so they don't repeat immediately */
  recentRejectedIds: string[];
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
  theme: ThemeMode;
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
  | 'setup-host'
  | 'game';
