import type {
  ActiveGameState,
  AppSettings,
  HistoryEntry,
  SavedPlayerProfile,
} from '../types/game';
import { DECKS } from '../data/decks';

/**
 * STRICTLY SCOPED STORAGE NAMESPACE
 * Every key is prefixed with `smart_or_dumb_pwa_v2__` so this app NEVER reads,
 * modifies, or deletes localStorage keys belonging to other apps hosted on the
 * same GitHub Pages origin (`username.github.io/other-app`).
 */
export const STORAGE_PREFIX = 'smart_or_dumb_pwa_v2__';

const KEYS = {
  ACTIVE_GAME: `${STORAGE_PREFIX}active_game`,
  SAVED_PLAYERS: `${STORAGE_PREFIX}saved_players`,
  PLAYED_IDS: `${STORAGE_PREFIX}played_question_ids`,
  HISTORY: `${STORAGE_PREFIX}played_history`,
  SETTINGS: `${STORAGE_PREFIX}settings`,
  MIGRATED: `${STORAGE_PREFIX}migrated_v1`,
} as const;

export const PLAYER_AVATARS = ['😎', '🦊', '🤠', '🦄', '🦁', '🐱', '🐼', '🤖', '🐙', '🦉', '🐸', '🐯'];
export const PLAYER_COLORS = [
  '#10B981', // Emerald
  '#F59E0B', // Amber
  '#38BDF8', // Sky
  '#F43F5E', // Rose
  '#A855F7', // Violet
  '#14B8A6', // Teal
  '#FB923C', // Orange
  '#6366F1', // Indigo
];

export function getNextUniqueColor(
  usedColors: string[],
  currentColor?: string
): string {
  const used = new Set(usedColors);
  const startIdx = currentColor
    ? (PLAYER_COLORS.indexOf(currentColor) + 1) % PLAYER_COLORS.length
    : 0;
  for (let i = 0; i < PLAYER_COLORS.length; i++) {
    const candidate = PLAYER_COLORS[(startIdx + i) % PLAYER_COLORS.length];
    if (!used.has(candidate)) return candidate;
  }
  return PLAYER_COLORS[startIdx];
}

export const DEFAULT_PLAYERS: SavedPlayerProfile[] = [
  { id: 'pl_1', name: 'Анна', avatar: '🦊', color: PLAYER_COLORS[0] },
  { id: 'pl_2', name: 'Максим', avatar: '😎', color: PLAYER_COLORS[1] },
  { id: 'pl_3', name: 'Лера', avatar: '🦄', color: PLAYER_COLORS[2] },
];

export const DEFAULT_SETTINGS: AppSettings = {
  language: 'ru',
  theme: 'dark',
  wakeLockEnabled: true,
  soundEnabled: true,
  hapticsEnabled: true,
  defaultConfig: {
    selectedDeckIds: [DECKS[0].id, DECKS[1].id],
    timerSeconds: 45,
    winMode: 'score',
    targetScore: 7,
    roundLimit: 8,
    deciderMode: 'host-announces',
  },
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or restricted mode
  }
}

function safeRemove(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

/**
 * One-time safe migration from legacy prototype keys (`shitty_*`) if present.
 * Leaves any unrelated GitHub Pages app keys completely untouched.
 */
export function runSafeMigration(): void {
  try {
    if (window.localStorage.getItem(KEYS.MIGRATED)) return;
    const legacyPlayed = window.localStorage.getItem('shitty_played_question_ids');
    if (legacyPlayed && !window.localStorage.getItem(KEYS.PLAYED_IDS)) {
      const parsed = JSON.parse(legacyPlayed);
      if (Array.isArray(parsed)) {
        safeWrite(KEYS.PLAYED_IDS, parsed);
      }
    }
    window.localStorage.setItem(KEYS.MIGRATED, '1');
  } catch {
    // Ignore
  }
}

export const AppStorage = {
  loadActiveGame(): ActiveGameState | null {
    const game = safeRead<ActiveGameState | null>(KEYS.ACTIVE_GAME, null);
    if (!game || !Array.isArray(game.players) || game.players.length < 2 || !game.round) {
      return null;
    }
    return {
      ...game,
      recentRejectedIds: Array.isArray(game.recentRejectedIds) ? game.recentRejectedIds : [],
      config: {
        ...DEFAULT_SETTINGS.defaultConfig,
        ...game.config,
      },
    };
  },

  saveActiveGame(game: ActiveGameState | null): void {
    if (!game) {
      safeRemove(KEYS.ACTIVE_GAME);
      return;
    }
    safeWrite(KEYS.ACTIVE_GAME, { ...game, updatedAt: Date.now() });
  },

  clearActiveGame(): void {
    safeRemove(KEYS.ACTIVE_GAME);
  },

  loadSavedPlayers(): SavedPlayerProfile[] {
    const list = safeRead<SavedPlayerProfile[]>(KEYS.SAVED_PLAYERS, DEFAULT_PLAYERS);
    return Array.isArray(list) && list.length > 0 ? list : DEFAULT_PLAYERS;
  },

  savePlayersRoster(players: SavedPlayerProfile[]): void {
    safeWrite(KEYS.SAVED_PLAYERS, players);
  },

  loadPlayedIds(): string[] {
    const ids = safeRead<string[]>(KEYS.PLAYED_IDS, []);
    return Array.isArray(ids) ? ids : [];
  },

  savePlayedIds(ids: string[]): void {
    safeWrite(KEYS.PLAYED_IDS, Array.from(new Set(ids)));
  },

  markQuestionPlayed(
    questionId: string,
    questionText: string,
    deckId: string,
    hostName: string,
    round: number
  ): { playedIds: string[]; history: HistoryEntry[] } {
    const playedIds = this.loadPlayedIds();
    if (!playedIds.includes(questionId)) {
      playedIds.push(questionId);
      this.savePlayedIds(playedIds);
    }

    const history = this.loadHistory();
    const existingIdx = history.findIndex(
      (h) => h.questionId === questionId && h.round === round && Date.now() - h.timestamp < 3600_000
    );
    const entry: HistoryEntry = {
      questionId,
      questionText,
      deckId,
      hostName,
      round,
      timestamp: Date.now(),
      chosenScreen: null,
    };

    if (existingIdx >= 0) {
      history[existingIdx] = { ...history[existingIdx], ...entry };
    } else {
      history.unshift(entry);
    }
    if (history.length > 500) history.length = 500;
    safeWrite(KEYS.HISTORY, history);
    return { playedIds, history };
  },

  updateLastHistoryScreen(questionId: string, chosenScreen: 'smart' | 'dumb'): HistoryEntry[] {
    const history = this.loadHistory();
    const target = history.find((h) => h.questionId === questionId);
    if (target) {
      target.chosenScreen = chosenScreen;
      safeWrite(KEYS.HISTORY, history);
    }
    return history;
  },

  resetDeckPlayedIds(questionIdsToClear: string[]): string[] {
    const toClear = new Set(questionIdsToClear);
    const remaining = this.loadPlayedIds().filter((id) => !toClear.has(id));
    this.savePlayedIds(remaining);
    return remaining;
  },

  loadHistory(): HistoryEntry[] {
    const list = safeRead<HistoryEntry[]>(KEYS.HISTORY, []);
    return Array.isArray(list) ? list : [];
  },

  resetAllQuestionRegistry(): void {
    safeRemove(KEYS.PLAYED_IDS);
    safeRemove(KEYS.HISTORY);
  },

  loadSettings(): AppSettings {
    const saved = safeRead<Partial<AppSettings>>(KEYS.SETTINGS, {});
    return {
      ...DEFAULT_SETTINGS,
      ...saved,
      defaultConfig: {
        ...DEFAULT_SETTINGS.defaultConfig,
        ...(saved.defaultConfig ?? {}),
      },
    };
  },

  saveSettings(settings: AppSettings): void {
    safeWrite(KEYS.SETTINGS, settings);
  },
};
