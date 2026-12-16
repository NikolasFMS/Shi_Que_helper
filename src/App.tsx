import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { WifiOff } from 'lucide-react';
import type {
  ActiveGameState,
  AppScreen,
  AppSettings,
  GameConfig,
  HistoryEntry,
  SavedPlayerProfile,
  ScreenRating,
} from './types/game';
import { DECKS, drawThreeQuestions, getPoolQuestions } from './data/decks';
import { getT } from './i18n/translations';
import { AppStorage, runSafeMigration } from './utils/storage';
import {
  isReloadGuardBypassed,
  safeReinstallApp,
  useOnlineStatus,
  usePWAInstall,
  useWakeLock,
} from './utils/pwa';
import { playSound, triggerHaptic } from './utils/feedback';
import { Header } from './components/Header';
import { HomeScreen } from './components/HomeScreen';
import { SetupWizard } from './components/SetupWizard';
import { GameFlow } from './components/GameFlow';
import { SettingsModal } from './components/SettingsModal';
import { ConfirmModal } from './components/ConfirmModal';

type ModalKind =
  | null
  | 'exit-home'
  | 'delete-game'
  | 'overwrite-game'
  | 'reinstall-app'
  | 'reset-history';

export default function App() {
  // Run safe one-time migration before initial state hydration
  const [initialized] = useState(() => {
    runSafeMigration();
    return true;
  });

  const [settings, setSettings] = useState<AppSettings>(() =>
    AppStorage.loadSettings()
  );
  const [savedPlayers, setSavedPlayers] = useState<SavedPlayerProfile[]>(() =>
    AppStorage.loadSavedPlayers()
  );
  const [setupConfig, setSetupConfig] = useState<GameConfig>(() =>
    AppStorage.loadSettings().defaultConfig
  );
  const [activeGame, setActiveGame] = useState<ActiveGameState | null>(() =>
    AppStorage.loadActiveGame()
  );
  const [playedIds, setPlayedIds] = useState<string[]>(() =>
    AppStorage.loadPlayedIds()
  );
  const [history, setHistory] = useState<HistoryEntry[]>(() =>
    AppStorage.loadHistory()
  );

  // Always land on Home screen on cold start (so Continue / Delete / New Game are immediately accessible)
  const [screen, setScreen] = useState<AppScreen>('home');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [toastText, setToastText] = useState<string | null>(null);

  const t = getT(settings.language);
  const isOnline = useOnlineStatus();
  const pwaInstall = usePWAInstall();
  const wakeLock = useWakeLock(settings.wakeLockEnabled);

  const showToast = useCallback((msg: string) => {
    setToastText(msg);
  }, []);

  useEffect(() => {
    if (!toastText) return;
    const id = window.setTimeout(() => setToastText(null), 3200);
    return () => window.clearTimeout(id);
  }, [toastText]);

  // Keep HTML lang attribute synced
  useEffect(() => {
    document.documentElement.lang = settings.language;
  }, [settings.language]);

  // Persist every change immediately (zero data loss on crash/refresh)
  useEffect(() => {
    if (!initialized) return;
    AppStorage.saveSettings(settings);
  }, [settings, initialized]);

  useEffect(() => {
    if (!initialized) return;
    AppStorage.savePlayersRoster(savedPlayers);
  }, [savedPlayers, initialized]);

  useEffect(() => {
    if (!initialized) return;
    AppStorage.saveActiveGame(activeGame);
  }, [activeGame, initialized]);

  // Accidental reload / tab close guard while in an active match
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      AppStorage.saveActiveGame(activeGame);
      AppStorage.savePlayersRoster(savedPlayers);
      AppStorage.saveSettings(settings);

      if (screen === 'game' && activeGame && !isReloadGuardBypassed()) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [screen, activeGame, savedPlayers, settings]);

  // Helper to draw 3 non-repeating questions and auto-cycle only if selected decks are exhausted
  const drawCandidates = useCallback(
    (deckIds: string[], excludeIds: string[] = []) => {
      const { picks, deckExhaustedReset } = drawThreeQuestions(
        deckIds,
        settings.language,
        playedIds,
        excludeIds
      );

      if (deckExhaustedReset) {
        const poolIds = getPoolQuestions(deckIds, settings.language).map((q) => q.id);
        const remaining = AppStorage.resetDeckPlayedIds(poolIds);
        setPlayedIds(remaining);
        showToast(t.deckResetToast);
      }

      return picks;
    },
    [playedIds, settings.language, showToast, t.deckResetToast]
  );

  // Sync language switch seamlessly for active candidate/selected question if possible
  const handleToggleLanguage = () => {
    const nextLang = settings.language === 'ru' ? 'en' : 'ru';
    playSound('tap', settings.soundEnabled);
    triggerHaptic('light', settings.hapticsEnabled);
    setSettings((prev) => ({ ...prev, language: nextLang }));

    // Translate current active round questions by ID if found in target language
    if (activeGame) {
      const targetPool = getPoolQuestions(activeGame.config.selectedDeckIds, nextLang);
      const byId = new Map(targetPool.map((q) => [q.id, q]));
      setActiveGame((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          round: {
            ...prev.round,
            candidateQuestions: prev.round.candidateQuestions.map(
              (q) => byId.get(q.id) ?? q
            ),
            selectedQuestion: prev.round.selectedQuestion
              ? byId.get(prev.round.selectedQuestion.id) ?? prev.round.selectedQuestion
              : null,
          },
        };
      });
    }
  };

  const handleUpdateSettings = (patch: Partial<AppSettings>) => {
    playSound('tap', settings.soundEnabled);
    triggerHaptic('light', settings.hapticsEnabled);
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleStartNewGameClick = () => {
    playSound('select', settings.soundEnabled);
    triggerHaptic('light', settings.hapticsEnabled);
    if (activeGame) {
      setActiveModal('overwrite-game');
    } else {
      setScreen('setup-players');
    }
  };

  const handleBeginMatch = () => {
    // Save preferred config defaults
    setSettings((prev) => ({ ...prev, defaultConfig: setupConfig }));

    const candidates = drawCandidates(setupConfig.selectedDeckIds);
    const newGame: ActiveGameState = {
      id: `game_${Date.now()}`,
      startedAt: Date.now(),
      updatedAt: Date.now(),
      players: savedPlayers.map((p) => ({ ...p, score: 0 })),
      config: { ...setupConfig },
      currentRound: 1,
      hostIndex: 0,
      round: {
        phase: 'host-handoff',
        candidateQuestions: candidates,
        selectedQuestion: null,
        currentResponderIndex: 0,
        answers: [],
        chosenScreen: null,
        pointsAwarded: false,
      },
    };
    setActiveGame(newGame);
    setScreen('game');
  };

  // --- ROUND STATE TRANSITIONS ---

  const updateGame = (updater: (g: ActiveGameState) => ActiveGameState) => {
    setActiveGame((prev) => (prev ? updater(prev) : prev));
  };

  const handleUnlockHostQuestions = () => {
    updateGame((g) => {
      const candidates =
        g.round.candidateQuestions.length >= 3
          ? g.round.candidateQuestions
          : drawCandidates(g.config.selectedDeckIds);
      return {
        ...g,
        round: {
          ...g.round,
          candidateQuestions: candidates,
          phase: 'host-pick',
        },
      };
    });
  };

  const handleRerollQuestions = () => {
    updateGame((g) => {
      const currentIds = g.round.candidateQuestions.map((q) => q.id);
      const nextPicks = drawCandidates(g.config.selectedDeckIds, currentIds);
      return {
        ...g,
        round: {
          ...g.round,
          candidateQuestions: nextPicks,
        },
      };
    });
  };

  const handleSelectQuestion = (questionId: string) => {
    if (!activeGame) return;
    const picked = activeGame.round.candidateQuestions.find((q) => q.id === questionId);
    if (!picked) return;

    const host = activeGame.players[activeGame.hostIndex % activeGame.players.length];
    const deckId =
      DECKS.find((d) =>
        d.questions[settings.language].some((q) => q.id === picked.id)
      )?.id ?? activeGame.config.selectedDeckIds[0];

    const updated = AppStorage.markQuestionPlayed(
      picked.id,
      picked.text,
      deckId,
      host.name,
      activeGame.currentRound
    );
    setPlayedIds(updated.playedIds);
    setHistory(updated.history);

    updateGame((g) => ({
      ...g,
      round: {
        ...g.round,
        selectedQuestion: picked,
        phase: 'read-question',
      },
    }));
  };

  const handleBackToPickQuestion = () => {
    updateGame((g) => ({
      ...g,
      round: {
        ...g.round,
        phase: 'host-pick',
      },
    }));
  };

  const handleStartAnswering = () => {
    updateGame((g) => ({
      ...g,
      round: {
        ...g.round,
        phase: 'listen-player',
        currentResponderIndex: 0,
        answers: [],
      },
    }));
  };

  const handleEnterRateCurrentPlayer = () => {
    updateGame((g) => ({
      ...g,
      round: {
        ...g.round,
        phase: 'rate-player',
      },
    }));
  };

  const handleCommitPlayerVote = (rating: ScreenRating) => {
    updateGame((g) => {
      const hostIdx = g.hostIndex % g.players.length;
      const responders = g.players.filter((_, idx) => idx !== hostIdx);
      const responder = responders[g.round.currentResponderIndex];
      if (!responder) return g;

      const filtered = g.round.answers.filter((a) => a.playerId !== responder.id);
      const nextAnswers = [...filtered, { playerId: responder.id, rating }];

      const isLastResponder = g.round.currentResponderIndex >= responders.length - 1;
      return {
        ...g,
        round: {
          ...g.round,
          answers: nextAnswers,
          currentResponderIndex: isLastResponder
            ? g.round.currentResponderIndex
            : g.round.currentResponderIndex + 1,
          phase: isLastResponder ? 'host-review' : 'listen-player',
        },
      };
    });
  };

  const handleFlipReviewVote = (playerId: string) => {
    updateGame((g) => ({
      ...g,
      round: {
        ...g.round,
        answers: g.round.answers.map((a) =>
          a.playerId === playerId
            ? { ...a, rating: a.rating === 'smart' ? 'dumb' : 'smart' }
            : a
        ),
      },
    }));
  };

  const handleFinishHostReview = () => {
    updateGame((g) => ({
      ...g,
      round: {
        ...g.round,
        phase: 'decider-handoff',
      },
    }));
  };

  const handleUnlockDeciderChoice = () => {
    updateGame((g) => ({
      ...g,
      round: {
        ...g.round,
        phase: 'decider-choose',
      },
    }));
  };

  const handleOpenScreen = (chosen: ScreenRating) => {
    if (activeGame?.round.selectedQuestion) {
      const nextHistory = AppStorage.updateLastHistoryScreen(
        activeGame.round.selectedQuestion.id,
        chosen
      );
      setHistory(nextHistory);
    }

    updateGame((g) => ({
      ...g,
      round: {
        ...g.round,
        chosenScreen: chosen,
        phase: 'reveal',
      },
    }));
  };

  const handleGoToScoreboard = () => {
    updateGame((g) => {
      if (g.round.pointsAwarded) {
        return { ...g, round: { ...g.round, phase: 'scoreboard' } };
      }
      const updatedPlayers = g.players.map((p) => {
        const ans = g.round.answers.find((a) => a.playerId === p.id);
        const earned = ans && ans.rating === g.round.chosenScreen ? 1 : 0;
        return { ...p, score: p.score + earned };
      });
      return {
        ...g,
        players: updatedPlayers,
        round: {
          ...g.round,
          pointsAwarded: true,
          phase: 'scoreboard',
        },
      };
    });
  };

  const handleNextRound = () => {
    if (!activeGame) return;
    const nextCandidates = drawCandidates(activeGame.config.selectedDeckIds);
    updateGame((g) => ({
      ...g,
      currentRound: g.currentRound + 1,
      hostIndex: g.hostIndex + 1,
      round: {
        phase: 'host-handoff',
        candidateQuestions: nextCandidates,
        selectedQuestion: null,
        currentResponderIndex: 0,
        answers: [],
        chosenScreen: null,
        pointsAwarded: false,
      },
    }));
  };

  const handlePlayAgainSamePlayers = () => {
    if (!activeGame) return;
    const nextCandidates = drawCandidates(activeGame.config.selectedDeckIds);
    setActiveGame({
      ...activeGame,
      id: `game_${Date.now()}`,
      startedAt: Date.now(),
      updatedAt: Date.now(),
      currentRound: 1,
      hostIndex: 0,
      players: activeGame.players.map((p) => ({ ...p, score: 0 })),
      round: {
        phase: 'host-handoff',
        candidateQuestions: nextCandidates,
        selectedQuestion: null,
        currentResponderIndex: 0,
        answers: [],
        chosenScreen: null,
        pointsAwarded: false,
      },
    });
  };

  const handleSafeReinstall = () => {
    setActiveModal(null);
    setSettingsOpen(false);
    void safeReinstallApp(() => {
      AppStorage.saveActiveGame(activeGame);
      AppStorage.savePlayersRoster(savedPlayers);
      AppStorage.saveSettings(settings);
      AppStorage.savePlayedIds(playedIds);
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-[100dvh] w-full overflow-hidden bg-[#080A0E] text-slate-100 flex items-center justify-center">
        {/* Subtle Desktop Tabletop Ambient Field (invisible on small mobile full-bleed) */}
        <div
          aria-hidden="true"
          className="hidden lg:block fixed inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 22% 20%, rgba(16,185,129,0.09), transparent 70%), radial-gradient(ellipse 55% 45% at 78% 82%, rgba(245,158,11,0.08), transparent 70%)',
          }}
        />

        {/* Responsive Mobile-First App Shell (Full-bleed 100dvh on phones, crisp framed companion on wide desktops) */}
        <div
          className="relative z-10 w-full h-full lg:h-[min(860px,92dvh)] lg:max-w-[500px] lg:rounded-[34px] lg:border lg:border-white/[0.09] lg:shadow-2xl lg:shadow-black/70 bg-[#0C0F14] flex flex-col overflow-hidden"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          {/* Minimalist Top Header: Logo Exit Modal + Language + Settings */}
          <Header
            language={settings.language}
            canExit={screen !== 'home'}
            onLogoClick={() => {
              playSound('tap', settings.soundEnabled);
              if (screen !== 'home') {
                setActiveModal('exit-home');
              }
            }}
            onToggleLanguage={handleToggleLanguage}
            onOpenSettings={() => {
              playSound('tap', settings.soundEnabled);
              setSettingsOpen(true);
            }}
          />

          {/* Main Single-Viewport Stage */}
          <main className="flex-1 min-h-0 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {screen === 'home' && (
                <motion.div
                  key="screen-home"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="h-full"
                >
                  <HomeScreen
                    language={settings.language}
                    activeGame={activeGame}
                    onContinueGame={() => {
                      playSound('select', settings.soundEnabled);
                      triggerHaptic('medium', settings.hapticsEnabled);
                      setScreen('game');
                    }}
                    onStartNewGame={handleStartNewGameClick}
                    onRequestDeleteGame={() => {
                      playSound('tap', settings.soundEnabled);
                      setActiveModal('delete-game');
                    }}
                    pwaInstall={pwaInstall}
                  />
                </motion.div>
              )}

              {(screen === 'setup-players' ||
                screen === 'setup-decks' ||
                screen === 'setup-rules') && (
                <motion.div
                  key="screen-setup"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.18 }}
                  className="h-full"
                >
                  <SetupWizard
                    step={screen}
                    language={settings.language}
                    players={savedPlayers}
                    config={setupConfig}
                    playedIds={playedIds}
                    soundEnabled={settings.soundEnabled}
                    hapticsEnabled={settings.hapticsEnabled}
                    onChangePlayers={setSavedPlayers}
                    onChangeConfig={setSetupConfig}
                    onNavigate={setScreen}
                    onStartMatch={handleBeginMatch}
                  />
                </motion.div>
              )}

              {screen === 'game' && activeGame && (
                <motion.div
                  key="screen-game"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="h-full"
                >
                  <GameFlow
                    game={activeGame}
                    language={settings.language}
                    soundEnabled={settings.soundEnabled}
                    hapticsEnabled={settings.hapticsEnabled}
                    onUnlockHostQuestions={handleUnlockHostQuestions}
                    onRerollQuestions={handleRerollQuestions}
                    onSelectQuestion={handleSelectQuestion}
                    onBackToPickQuestion={handleBackToPickQuestion}
                    onStartAnswering={handleStartAnswering}
                    onEnterRateCurrentPlayer={handleEnterRateCurrentPlayer}
                    onCommitPlayerVote={handleCommitPlayerVote}
                    onFlipReviewVote={handleFlipReviewVote}
                    onFinishHostReview={handleFinishHostReview}
                    onUnlockDeciderChoice={handleUnlockDeciderChoice}
                    onOpenScreen={handleOpenScreen}
                    onGoToScoreboard={handleGoToScoreboard}
                    onNextRound={handleNextRound}
                    onPlayAgainSamePlayers={handlePlayAgainSamePlayers}
                    onExitHomeDirect={() => {
                      setActiveGame(null);
                      setScreen('home');
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Non-intrusive Deck Reset Toast */}
            <AnimatePresence>
              {toastText && (
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="absolute top-3 left-4 right-4 z-30 rounded-xl bg-[#1A2230] border border-emerald-400/35 px-4 py-2.5 text-center text-xs font-semibold text-emerald-200 shadow-lg"
                >
                  {toastText}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quiet Offline Indicator when browser drops connection */}
            {!isOnline && (
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 pointer-events-none flex items-center gap-1.5 text-[11px] font-medium text-amber-300/90 bg-[#151A22]/95 border border-amber-400/25 px-3 py-1 rounded-lg shadow">
                <WifiOff className="w-3 h-3" />
                <span>{t.offlineBanner}</span>
              </div>
            )}
          </main>
        </div>

        {/* Settings Sheet (Rules, Wake Lock, Sound, Haptics, Question History, PWA Install, Safe Reinstall) */}
        <SettingsModal
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
          wakeLockSupported={wakeLock.supported}
          playedIds={playedIds}
          history={history}
          onRequestResetHistory={() => setActiveModal('reset-history')}
          onRequestReinstall={() => setActiveModal('reinstall-app')}
          pwaInstall={pwaInstall}
        />

        {/* Confirmation Modals (ONLY for explicit action confirmation) */}
        <ConfirmModal
          open={activeModal === 'exit-home'}
          title={t.exitModalTitle}
          body={t.exitModalBody}
          confirmLabel={t.exitConfirm}
          cancelLabel={t.cancel}
          onCancel={() => setActiveModal(null)}
          onConfirm={() => {
            setActiveModal(null);
            setScreen('home');
          }}
        />

        <ConfirmModal
          open={activeModal === 'delete-game'}
          title={t.deleteGameModalTitle}
          body={t.deleteGameModalBody}
          confirmLabel={t.deleteConfirm}
          cancelLabel={t.cancel}
          danger
          onCancel={() => setActiveModal(null)}
          onConfirm={() => {
            setActiveModal(null);
            setActiveGame(null);
            AppStorage.clearActiveGame();
            playSound('tap', settings.soundEnabled);
            triggerHaptic('medium', settings.hapticsEnabled);
          }}
        />

        <ConfirmModal
          open={activeModal === 'overwrite-game'}
          title={t.overwriteModalTitle}
          body={t.overwriteModalBody}
          confirmLabel={t.overwriteConfirm}
          cancelLabel={t.cancel}
          onCancel={() => setActiveModal(null)}
          onConfirm={() => {
            setActiveModal(null);
            setScreen('setup-players');
          }}
        />

        <ConfirmModal
          open={activeModal === 'reinstall-app'}
          title={t.reinstallModalTitle}
          body={t.reinstallModalBody}
          confirmLabel={t.reinstallConfirm}
          cancelLabel={t.cancel}
          onCancel={() => setActiveModal(null)}
          onConfirm={handleSafeReinstall}
        />

        <ConfirmModal
          open={activeModal === 'reset-history'}
          title={t.resetHistoryModalTitle}
          body={t.resetHistoryModalBody}
          confirmLabel={t.resetConfirm}
          cancelLabel={t.cancel}
          danger
          onCancel={() => setActiveModal(null)}
          onConfirm={() => {
            AppStorage.resetAllQuestionRegistry();
            setPlayedIds([]);
            setHistory([]);
            setActiveModal(null);
            playSound('tap', settings.soundEnabled);
          }}
        />
      </div>
    </MotionConfig>
  );
}
