import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RefreshCw,
  ArrowRight,
  Play,
  Pause,
  RotateCcw,
  Check,
  Lightbulb,
  Laugh,
  Eye,
  EyeOff,
  Trophy,
  Home,
  Lock,
  ArrowLeftRight,
  Crown,
} from 'lucide-react';
import type {
  ActiveGameState,
  Language,
  ScreenRating,
} from '../types/game';
import { getRespondersInOrder } from '../data/decks';
import { getT } from '../i18n/translations';
import { HoldToRevealButton } from './HoldToRevealButton';
import { VictoryCelebration } from './VictoryCelebration';
import { ScreenRevealStage } from './ScreenRevealStage';
import { ProgressTrack } from './ProgressTrack';
import { playSound, triggerHaptic } from '../utils/feedback';

interface GameFlowProps {
  game: ActiveGameState;
  language: Language;
  isDark: boolean;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  onUnlockHostQuestions: () => void;
  onRerollQuestions: () => void;
  onSelectQuestion: (questionId: string) => void;
  onBackToPickQuestion: () => void;
  onStartAnswering: () => void;
  onEnterRateCurrentPlayer: () => void;
  onCommitPlayerVote: (rating: ScreenRating) => void;
  onFlipReviewVote: (playerId: string) => void;
  onFinishHostReview: () => void;
  onUnlockDeciderChoice: () => void;
  onOpenScreen: (screen: ScreenRating) => void;
  onGoToScoreboard: () => void;
  onNextRound: () => void;
  onPlayAgainSamePlayers: () => void;
  onExitHomeDirect: () => void;
}

export const GameFlow: React.FC<GameFlowProps> = ({
  game,
  language,
  isDark,
  soundEnabled,
  hapticsEnabled,
  onUnlockHostQuestions,
  onRerollQuestions,
  onSelectQuestion,
  onBackToPickQuestion,
  onStartAnswering,
  onEnterRateCurrentPlayer,
  onCommitPlayerVote,
  onFlipReviewVote,
  onFinishHostReview,
  onUnlockDeciderChoice,
  onOpenScreen,
  onGoToScoreboard,
  onNextRound,
  onPlayAgainSamePlayers,
  onExitHomeDirect,
}) => {
  const t = getT(language);
  const hostIdx = ((game.hostIndex % game.players.length) + game.players.length) % game.players.length;
  const host = game.players[hostIdx];

  // Strict clockwise order starting left of the Host!
  const responders = getRespondersInOrder(game.players, hostIdx);
  const currentResponder = responders[game.round.currentResponderIndex] ?? responders[0];
  const lastResponder = responders[responders.length - 1] ?? responders[0];

  const [pickedQId, setPickedQId] = useState<string | null>(null);
  const [draftRating, setDraftRating] = useState<ScreenRating | null>(null);
  const [draftScreen, setDraftScreen] = useState<ScreenRating | null>(null);
  const [showReminder, setShowReminder] = useState(false);
  const [victoryBurst, setVictoryBurst] = useState(0);

  const voteLockRef = useRef(false);

  const [secondsLeft, setSecondsLeft] = useState<number>(game.config.timerSeconds);
  const [timerRunning, setTimerRunning] = useState(false);

  const sortedLeaderboard = [...game.players].sort((a, b) => b.score - a.score);
  const hasWinner =
    game.config.winMode === 'rounds'
      ? game.currentRound >= game.config.roundLimit
      : sortedLeaderboard[0].score >= game.config.targetScore;
  const topScore = sortedLeaderboard[0]?.score ?? 0;
  const champions = sortedLeaderboard.filter((p) => p.score === topScore);

  useEffect(() => {
    setPickedQId(null);
    setDraftRating(null);
    setDraftScreen(null);
    setShowReminder(false);
    voteLockRef.current = false;

    if (game.round.phase === 'read-question') {
      setSecondsLeft(game.config.timerSeconds);
      setTimerRunning(false);
    } else {
      setTimerRunning(false);
    }
  }, [
    game.round.phase,
    game.round.currentResponderIndex,
    game.currentRound,
    game.config.timerSeconds,
  ]);

  useEffect(() => {
    if (game.round.phase === 'scoreboard' && hasWinner) {
      setVictoryBurst((n) => n + 1);
      playSound('victory', soundEnabled);
      triggerHaptic('reveal', hapticsEnabled);
    }
  }, [game.round.phase, hasWinner, soundEnabled, hapticsEnabled]);

  useEffect(() => {
    if (!timerRunning || game.config.timerSeconds === 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          playSound('alarm', soundEnabled);
          triggerHaptic('warning', hapticsEnabled);
          return 0;
        }
        const next = prev - 1;
        if (next <= 5) {
          playSound('tick', soundEnabled);
          triggerHaptic('light', hapticsEnabled);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, game.config.timerSeconds, soundEnabled, hapticsEnabled]);

  const handleConfirmVote = () => {
    if (!draftRating || voteLockRef.current) return;
    voteLockRef.current = true;
    playSound('lock', soundEnabled);
    triggerHaptic('confirm', hapticsEnabled);
    onCommitPlayerVote(draftRating);
  };

  const phaseKey = `${game.currentRound}-${game.round.phase}-${game.round.currentResponderIndex}`;
  const isHostAnnounceMode = game.config.deciderMode === 'host-announces';

  return (
    <div className="relative h-full flex flex-col px-4 pt-3 pb-4 sm:px-6 sm:py-6 max-w-xl mx-auto w-full">
      {/* Victory Confetti Canvas Overlay */}
      {game.round.phase === 'scoreboard' && hasWinner && (
        <VictoryCelebration burstTrigger={victoryBurst} isDark={isDark} />
      )}

      {/* Compact Unboxed Round Context Line */}
      <div className="shrink-0 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3 tabular-nums">
        <span>
          <strong className="text-slate-900 dark:text-slate-100 font-semibold">
            {t.roundShort} {game.currentRound}
          </strong>
          {game.config.winMode === 'rounds' && (
            <span className="text-slate-400 dark:text-slate-500"> / {game.config.roundLimit}</span>
          )}
          <span className="mx-1.5" aria-hidden="true">·</span>
          <span>
            {t.hostBadge}: <span className="text-slate-700 dark:text-slate-200">{host.name}</span>
          </span>
        </span>
        {game.config.winMode === 'score' && (
          <span className="text-slate-400 dark:text-slate-500">
            {t.goalScoreText(game.config.targetScore)}
          </span>
        )}
      </div>

      {/* Animated Single-Screen Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={phaseKey}
          initial={{ opacity: 0, y: 14, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.99 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 min-h-0 flex flex-col justify-between"
        >
          {/* PHASE 1: HOST HANDOFF (Anti-peek Hold Button) */}
          {game.round.phase === 'host-handoff' && (
            <>
              <div className="flex-1 flex flex-col items-center justify-center text-center px-2">
                <div
                  className="w-24 h-24 rounded-[28px] flex items-center justify-center text-5xl shadow-lg mb-5"
                  style={{
                    backgroundColor: `${host.color}24`,
                    border: `2px solid ${host.color}`,
                  }}
                >
                  {host.avatar}
                </div>
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 tracking-wide">
                  {t.hostBadge}
                </div>
                <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-slate-50 mt-1 text-balance">
                  {host.name}
                </h2>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mt-4">
                  {t.passToHostTitle}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 max-w-xs leading-relaxed">
                  {t.passToHostHint}
                </p>
              </div>

              <div className="shrink-0 pt-3">
                <HoldToRevealButton
                  label={t.holdToOpenQuestions}
                  holdingLabel={t.holdingHint}
                  onComplete={onUnlockHostQuestions}
                  soundEnabled={soundEnabled}
                  hapticsEnabled={hapticsEnabled}
                />
              </div>
            </>
          )}

          {/* PHASE 2: HOST PICKS 1 OF 3 QUESTIONS FROM THE CARD */}
          {game.round.phase === 'host-pick' && (
            <>
              <div className="flex-1 min-h-0 flex flex-col">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-slate-50">
                      {t.pickQuestionTitle}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {t.pickQuestionHint}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPickedQId(null);
                      playSound('tap', soundEnabled);
                      triggerHaptic('light', hapticsEnabled);
                      onRerollQuestions();
                    }}
                    className="theme-surface min-h-[40px] px-3 rounded-xl bg-white dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-white/10 active:scale-[0.96] transition shrink-0 shadow-xs dark:shadow-none"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.rerollQuestions}</span>
                  </button>
                </div>

                {/* 3 Prompts neatly stacked on one mobile screen */}
                <div className="flex-1 min-h-0 flex flex-col justify-center gap-2.5">
                  {game.round.candidateQuestions.map((q, idx) => {
                    const selected = pickedQId === q.id;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setPickedQId(q.id);
                          playSound('select', soundEnabled);
                          triggerHaptic('light', hapticsEnabled);
                        }}
                        className={`theme-surface w-full rounded-2xl border p-4 text-left flex items-start gap-3 transition active:scale-[0.985] ${
                          selected
                            ? 'bg-emerald-500/10 dark:bg-emerald-500/12 border-emerald-500/75 dark:border-emerald-400/75 shadow-sm dark:shadow-lg dark:shadow-emerald-950/30'
                            : 'bg-white dark:bg-[#151A22] border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/20 shadow-xs dark:shadow-none'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold tabular-nums shrink-0 mt-0.5 transition ${
                            selected
                              ? 'bg-emerald-600 dark:bg-emerald-400 text-white dark:text-[#0C0F14]'
                              : 'bg-slate-100 dark:bg-white/[0.06] text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {selected ? <Check className="w-4 h-4 stroke-[3]" /> : idx + 1}
                        </span>
                        <span className="text-[14px] sm:text-[15px] font-medium text-slate-900 dark:text-slate-100 leading-snug">
                          {q.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="shrink-0 pt-3">
                <button
                  type="button"
                  disabled={!pickedQId}
                  onClick={() => {
                    if (!pickedQId) return;
                    playSound('lock', soundEnabled);
                    triggerHaptic('confirm', hapticsEnabled);
                    onSelectQuestion(pickedQId);
                  }}
                  className="w-full min-h-[56px] rounded-2xl bg-slate-900 dark:bg-slate-50 text-white dark:text-[#0C0F14] text-[15px] font-bold flex items-center justify-center gap-2 disabled:opacity-35 hover:bg-slate-800 dark:hover:bg-white active:scale-[0.98] transition"
                >
                  <span>{t.confirmQuestion}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}

          {/* PHASE 3: READ QUESTION ALOUD + OPTIONAL TIMER */}
          {game.round.phase === 'read-question' && game.round.selectedQuestion && (
            <>
              <div className="flex-1 flex flex-col items-center justify-center text-center px-1">
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-3">
                  {t.readAloudBadge}
                </div>

                <div className="theme-surface w-full rounded-3xl bg-white dark:bg-[#151A22] border border-slate-200 dark:border-white/10 px-6 py-8 shadow-md shadow-slate-900/[0.04] dark:shadow-xl">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 leading-snug text-balance">
                    «{game.round.selectedQuestion.text}»
                  </h2>
                </div>

                {game.config.timerSeconds > 0 && (
                  <div className="theme-surface mt-5 w-full rounded-2xl bg-white dark:bg-[#151A22] border border-slate-200 dark:border-white/[0.08] p-3.5 shadow-xs dark:shadow-none">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`font-mono text-2xl font-bold tabular-nums pl-1 ${
                          secondsLeft === 0
                            ? 'text-rose-600 dark:text-rose-400'
                            : secondsLeft <= 5
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {secondsLeft === 0
                          ? t.timerDone
                          : `00:${String(secondsLeft).padStart(2, '0')}`}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (secondsLeft === 0) {
                              setSecondsLeft(game.config.timerSeconds);
                              setTimerRunning(true);
                            } else {
                              setTimerRunning((r) => !r);
                            }
                            playSound('tap', soundEnabled);
                            triggerHaptic('light', hapticsEnabled);
                          }}
                          className="min-h-[44px] px-4 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-[#0C0F14] text-xs font-bold flex items-center gap-1.5 hover:bg-slate-800 dark:hover:bg-white active:scale-[0.96] transition"
                        >
                          {timerRunning ? (
                            <>
                              <Pause className="w-3.5 h-3.5" />
                              <span>{t.timerPause}</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 fill-current" />
                              <span>{t.timerStart}</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setTimerRunning(false);
                            setSecondsLeft(game.config.timerSeconds);
                            playSound('tap', soundEnabled);
                          }}
                          aria-label={t.timerReset}
                          className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 flex items-center justify-center hover:bg-slate-200/70 dark:hover:bg-white/10 active:scale-[0.96] transition"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-3 h-1.5 w-full rounded-full bg-slate-200 dark:bg-white/[0.07] overflow-hidden">
                      <div
                        className={`h-full origin-left transition-transform duration-300 ${
                          secondsLeft <= 5
                            ? 'bg-rose-500 dark:bg-rose-400'
                            : 'bg-emerald-500 dark:bg-emerald-400'
                        }`}
                        style={{
                          transform: `scaleX(${
                            game.config.timerSeconds > 0
                              ? secondsLeft / game.config.timerSeconds
                              : 0
                          })`,
                        }}
                      />
                    </div>
                  </div>
                )}

                <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 max-w-xs">
                  {t.readAloudHint}
                </p>
              </div>

              <div className="shrink-0 pt-3 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    playSound('tap', soundEnabled);
                    onBackToPickQuestion();
                  }}
                  className="theme-surface min-h-[54px] px-4 rounded-2xl bg-white dark:bg-[#151A22] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-[#1C232E] active:scale-[0.97] transition shrink-0 shadow-xs dark:shadow-none"
                >
                  {t.changeQuestion}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSound('select', soundEnabled);
                    triggerHaptic('medium', hapticsEnabled);
                    onStartAnswering();
                  }}
                  className="flex-1 min-h-[54px] rounded-2xl bg-slate-900 dark:bg-slate-50 text-white dark:text-[#0C0F14] text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-white active:scale-[0.98] transition"
                >
                  <span>{t.startAnswers}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}

          {/* PHASE 4A (VOTING STEP 1): LISTEN TO CURRENT PLAYER FIRST */}
          {game.round.phase === 'listen-player' && currentResponder && (
            <>
              <div className="flex-1 flex flex-col items-center justify-center text-center px-2">
                <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mb-4">
                  {t.responderProgress(
                    game.round.currentResponderIndex + 1,
                    responders.length
                  )}
                </div>

                {/* Progress dots colored by responder order */}
                <div className="flex items-center gap-1.5 mb-6">
                  {responders.map((r, i) => (
                    <div
                      key={r.id}
                      className={`h-1.5 rounded-full transition-all ${
                        i < game.round.currentResponderIndex
                          ? 'w-5 bg-emerald-500 dark:bg-emerald-400'
                          : i === game.round.currentResponderIndex
                            ? 'w-8'
                            : 'w-4 bg-slate-200 dark:bg-white/15'
                      }`}
                      style={
                        i === game.round.currentResponderIndex
                          ? { backgroundColor: r.color }
                          : undefined
                      }
                    />
                  ))}
                </div>

                <div
                  className="w-24 h-24 rounded-[28px] flex items-center justify-center text-5xl shadow-lg mb-4"
                  style={{
                    backgroundColor: `${currentResponder.color}26`,
                    border: `2.5px solid ${currentResponder.color}`,
                  }}
                >
                  {currentResponder.avatar}
                </div>

                <div className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                  {t.speaksAloud}
                </div>
                <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-slate-50 mt-1">
                  {currentResponder.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 max-w-xs leading-relaxed">
                  {t.listenInstruction}
                </p>

                {game.round.selectedQuestion && (
                  <div className="mt-5 w-full max-w-sm">
                    <button
                      type="button"
                      onClick={() => setShowReminder((v) => !v)}
                      className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 py-1.5 px-3 rounded-lg"
                    >
                      {showReminder ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                      <span>{showReminder ? t.hideQuestion : t.showQuestion}</span>
                    </button>
                    {showReminder && (
                      <p className="mt-2 rounded-xl bg-white dark:bg-[#151A22] border border-slate-200 dark:border-white/[0.07] p-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed shadow-xs dark:shadow-none">
                        «{game.round.selectedQuestion.text}»
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="shrink-0 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    playSound('select', soundEnabled);
                    triggerHaptic('light', hapticsEnabled);
                    onEnterRateCurrentPlayer();
                  }}
                  className="w-full min-h-[58px] rounded-2xl bg-slate-900 dark:bg-slate-50 text-white dark:text-[#0C0F14] text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-white active:scale-[0.98] transition"
                >
                  <Lock className="w-4 h-4" />
                  <span>{t.rateThisAnswer}</span>
                </button>
              </div>
            </>
          )}

          {/* PHASE 4B (VOTING STEP 2): SELECT SMART/DUMB + EXPLICIT CONFIRM */}
          {game.round.phase === 'rate-player' && currentResponder && (
            <>
              <div className="flex-1 flex flex-col justify-center">
                <div className="text-center mb-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {t.secretSorting} ·{' '}
                    {t.responderProgress(
                      game.round.currentResponderIndex + 1,
                      responders.length
                    )}
                  </div>
                  <div className="mt-3 inline-flex items-center gap-2.5">
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                      style={{
                        backgroundColor: `${currentResponder.color}24`,
                        border: `2px solid ${currentResponder.color}`,
                      }}
                    >
                      {currentResponder.avatar}
                    </span>
                    <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50">
                      {currentResponder.name}
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                    {t.chooseCategoryHint}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setDraftRating('smart');
                      playSound('select', soundEnabled);
                      triggerHaptic('light', hapticsEnabled);
                    }}
                    className={`theme-surface rounded-3xl border-2 p-5 flex flex-col items-center text-center gap-2.5 transition active:scale-[0.97] ${
                      draftRating === 'smart'
                        ? 'bg-emerald-500/12 dark:bg-emerald-500/15 border-emerald-500 dark:border-emerald-400 shadow-md dark:shadow-lg dark:shadow-emerald-950/40'
                        : 'bg-white dark:bg-[#151A22] border-slate-200 dark:border-white/[0.08] hover:border-emerald-400/60 shadow-xs dark:shadow-none'
                    }`}
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition ${
                        draftRating === 'smart'
                          ? 'bg-emerald-600 dark:bg-emerald-400 text-white dark:text-[#0C0F14]'
                          : 'bg-emerald-500/12 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      <Lightbulb className="w-7 h-7" />
                    </div>
                    <div className="font-display text-lg font-extrabold text-emerald-700 dark:text-emerald-300">
                      {t.smartTitle}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      {t.smartSub}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setDraftRating('dumb');
                      playSound('select', soundEnabled);
                      triggerHaptic('light', hapticsEnabled);
                    }}
                    className={`theme-surface rounded-3xl border-2 p-5 flex flex-col items-center text-center gap-2.5 transition active:scale-[0.97] ${
                      draftRating === 'dumb'
                        ? 'bg-amber-500/12 dark:bg-amber-500/15 border-amber-500 dark:border-amber-400 shadow-md dark:shadow-lg dark:shadow-amber-950/40'
                        : 'bg-white dark:bg-[#151A22] border-slate-200 dark:border-white/[0.08] hover:border-amber-400/60 shadow-xs dark:shadow-none'
                    }`}
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition ${
                        draftRating === 'dumb'
                          ? 'bg-amber-500 dark:bg-amber-400 text-white dark:text-[#0C0F14]'
                          : 'bg-amber-500/12 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      <Laugh className="w-7 h-7" />
                    </div>
                    <div className="font-display text-lg font-extrabold text-amber-700 dark:text-amber-300">
                      {t.dumbTitle}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      {t.dumbSub}
                    </div>
                  </button>
                </div>
              </div>

              <div className="shrink-0 pt-3">
                <button
                  type="button"
                  disabled={!draftRating}
                  onClick={handleConfirmVote}
                  className={`w-full min-h-[58px] rounded-2xl text-[15px] font-bold flex items-center justify-center gap-2 transition active:scale-[0.98] disabled:opacity-40 ${
                    draftRating === 'smart'
                      ? 'bg-emerald-600 dark:bg-emerald-400 text-white dark:text-[#0C0F14] hover:bg-emerald-500 dark:hover:bg-emerald-300'
                      : draftRating === 'dumb'
                        ? 'bg-amber-500 dark:bg-amber-400 text-white dark:text-[#0C0F14] hover:bg-amber-400 dark:hover:bg-amber-300'
                        : 'bg-slate-200 dark:bg-white/10 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Check className="w-5 h-5 stroke-[2.5]" />
                  <span>
                    {draftRating
                      ? t.confirmVoteFor(currentResponder.name)
                      : t.selectOptionFirst}
                  </span>
                </button>
              </div>
            </>
          )}

          {/* PHASE 4C (VOTING STEP 3): HOST SECRET REVIEW BEFORE HIDING */}
          {game.round.phase === 'host-review' && (
            <>
              <div className="flex-1 min-h-0 flex flex-col">
                <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-slate-50">
                  {t.hostReviewTitle}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {t.hostReviewHint}
                </p>

                <div className="mt-4 flex-1 min-h-0 overflow-y-auto space-y-2 pr-0.5">
                  {responders.map((p) => {
                    const ans = game.round.answers.find((a) => a.playerId === p.id);
                    const isSmart = ans?.rating === 'smart';
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          playSound('select', soundEnabled);
                          triggerHaptic('light', hapticsEnabled);
                          onFlipReviewVote(p.id);
                        }}
                        className="theme-surface w-full flex items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#151A22] border border-slate-200 dark:border-white/[0.08] px-3.5 py-3 hover:border-slate-300 dark:hover:border-white/20 active:scale-[0.99] transition shadow-xs dark:shadow-none"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                            style={{
                              backgroundColor: `${p.color}24`,
                              border: `1.5px solid ${p.color}`,
                            }}
                          >
                            {p.avatar}
                          </span>
                          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                            {p.name}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span
                            className={`text-xs font-bold flex items-center gap-1 ${
                              isSmart
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-amber-700 dark:text-amber-400'
                            }`}
                          >
                            {isSmart ? (
                              <Lightbulb className="w-3.5 h-3.5" />
                            ) : (
                              <Laugh className="w-3.5 h-3.5" />
                            )}
                            <span>{isSmart ? t.smartTitle : t.dumbTitle}</span>
                          </span>
                          <ArrowLeftRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="shrink-0 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    playSound('lock', soundEnabled);
                    triggerHaptic('confirm', hapticsEnabled);
                    onFinishHostReview();
                  }}
                  className="w-full min-h-[58px] rounded-2xl bg-slate-900 dark:bg-slate-50 text-white dark:text-[#0C0F14] text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-white active:scale-[0.98] transition"
                >
                  {isHostAnnounceMode ? (
                    <>
                      <span>{t.goToScreenCall}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-4 h-4" />
                      <span>{t.hideAndPass}</span>
                    </>
                  )}
                </button>
              </div>
            </>
          )}

          {/* PHASE 5: DECIDER HANDOFF (Only in Pass-Phone Mode) */}
          {game.round.phase === 'decider-handoff' && lastResponder && (
            <>
              <div className="flex-1 flex flex-col items-center justify-center text-center px-2">
                <div
                  className="w-24 h-24 rounded-[28px] flex items-center justify-center text-5xl shadow-lg mb-5"
                  style={{
                    backgroundColor: `${lastResponder.color}24`,
                    border: `2px solid ${lastResponder.color}`,
                  }}
                >
                  {lastResponder.avatar}
                </div>
                <div className="text-xs font-semibold text-amber-600 dark:text-amber-400 tracking-wide">
                  {t.deciderBadge}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
                  {t.passToDeciderTitle}
                </p>
                <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-slate-50 mt-0.5 text-balance">
                  {lastResponder.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 max-w-xs leading-relaxed">
                  {t.passToDeciderHint}
                </p>
              </div>

              <div className="shrink-0 pt-3">
                <HoldToRevealButton
                  label={t.holdToChooseScreen}
                  holdingLabel={t.holdingHint}
                  accent="amber"
                  onComplete={onUnlockDeciderChoice}
                  soundEnabled={soundEnabled}
                  hapticsEnabled={hapticsEnabled}
                />
              </div>
            </>
          )}

          {/* PHASE 6: DECIDER CHOOSES SMART OR DUMB SCREEN */}
          {game.round.phase === 'decider-choose' && lastResponder && (
            <>
              <div className="flex-1 flex flex-col justify-center">
                <div className="text-center mb-5">
                  <div className="inline-flex items-center gap-2 mb-1">
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-sm"
                      style={{
                        backgroundColor: `${lastResponder.color}24`,
                        border: `1.5px solid ${lastResponder.color}`,
                      }}
                    >
                      {lastResponder.avatar}
                    </span>
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                      {lastResponder.name}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 mt-1 text-balance">
                    {t.deciderChooseTitle}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 max-w-xs mx-auto leading-relaxed">
                    {isHostAnnounceMode
                      ? t.deciderHostAnnounceHint(lastResponder.name)
                      : t.deciderChooseHint}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setDraftScreen('smart');
                      playSound('select', soundEnabled);
                      triggerHaptic('medium', hapticsEnabled);
                    }}
                    className={`theme-surface rounded-3xl border-2 p-5 flex flex-col items-center text-center gap-3 transition active:scale-[0.97] ${
                      draftScreen === 'smart'
                        ? 'bg-emerald-500/12 dark:bg-emerald-500/15 border-emerald-500 dark:border-emerald-400 shadow-md dark:shadow-lg dark:shadow-emerald-950/40'
                        : 'bg-white dark:bg-[#151A22] border-slate-200 dark:border-white/[0.08] hover:border-emerald-400/60 shadow-xs dark:shadow-none'
                    }`}
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition ${
                        draftScreen === 'smart'
                          ? 'bg-emerald-600 dark:bg-emerald-400 text-white dark:text-[#0C0F14]'
                          : 'bg-emerald-500/12 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      <Lightbulb className="w-7 h-7" />
                    </div>
                    <div className="font-display text-base font-extrabold text-emerald-700 dark:text-emerald-300 leading-tight">
                      {t.smartScreenTitle}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      {t.smartScreenSub}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setDraftScreen('dumb');
                      playSound('select', soundEnabled);
                      triggerHaptic('medium', hapticsEnabled);
                    }}
                    className={`theme-surface rounded-3xl border-2 p-5 flex flex-col items-center text-center gap-3 transition active:scale-[0.97] ${
                      draftScreen === 'dumb'
                        ? 'bg-amber-500/12 dark:bg-amber-500/15 border-amber-500 dark:border-amber-400 shadow-md dark:shadow-lg dark:shadow-amber-950/40'
                        : 'bg-white dark:bg-[#151A22] border-slate-200 dark:border-white/[0.08] hover:border-amber-400/60 shadow-xs dark:shadow-none'
                    }`}
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition ${
                        draftScreen === 'dumb'
                          ? 'bg-amber-500 dark:bg-amber-400 text-white dark:text-[#0C0F14]'
                          : 'bg-amber-500/12 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      <Laugh className="w-7 h-7" />
                    </div>
                    <div className="font-display text-base font-extrabold text-amber-700 dark:text-amber-300 leading-tight">
                      {t.dumbScreenTitle}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      {t.dumbScreenSub}
                    </div>
                  </button>
                </div>
              </div>

              <div className="shrink-0 pt-3">
                <button
                  type="button"
                  disabled={!draftScreen}
                  onClick={() => {
                    if (!draftScreen) return;
                    playSound('reveal', soundEnabled);
                    triggerHaptic('reveal', hapticsEnabled);
                    onOpenScreen(draftScreen);
                  }}
                  className={`w-full min-h-[58px] rounded-2xl text-[15px] font-extrabold flex items-center justify-center gap-2 transition active:scale-[0.98] disabled:opacity-40 ${
                    draftScreen === 'smart'
                      ? 'bg-emerald-600 dark:bg-emerald-400 text-white dark:text-[#0C0F14] hover:bg-emerald-500 dark:hover:bg-emerald-300'
                      : draftScreen === 'dumb'
                        ? 'bg-amber-500 dark:bg-amber-400 text-white dark:text-[#0C0F14] hover:bg-amber-400 dark:hover:bg-amber-300'
                        : 'bg-slate-200 dark:bg-white/10 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <span>{t.openSelectedScreen}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}

          {/* PHASE 7: ANIMATED TWO-SCREEN BOOTH LIFT REVEAL */}
          {game.round.phase === 'reveal' && game.round.chosenScreen && (
            <>
              <ScreenRevealStage
                language={language}
                chosenScreen={game.round.chosenScreen}
                deciderName={lastResponder.name}
                responders={responders}
                answers={game.round.answers}
                soundEnabled={soundEnabled}
                hapticsEnabled={hapticsEnabled}
              />

              <div className="shrink-0 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    playSound('select', soundEnabled);
                    triggerHaptic('medium', hapticsEnabled);
                    onGoToScoreboard();
                  }}
                  className="w-full min-h-[58px] rounded-2xl bg-slate-900 dark:bg-slate-50 text-white dark:text-[#0C0F14] text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-white active:scale-[0.98] transition"
                >
                  <span>{t.toScoreboard}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}

          {/* PHASE 8: VERTICAL TABLETOP PROGRESS TRACK & VICTORY CELEBRATION */}
          {game.round.phase === 'scoreboard' && (
            <>
              <div className="flex-1 min-h-0 flex flex-col">
                {hasWinner ? (
                  <div className="relative text-center mb-3 pt-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setVictoryBurst((n) => n + 1);
                        playSound('victory', soundEnabled);
                        triggerHaptic('reveal', hapticsEnabled);
                      }}
                      aria-label={t.winnerTitle}
                      className="relative mx-auto inline-flex items-center justify-center mb-2 active:scale-95 transition-transform focus-visible:outline-none"
                    >
                      <div
                        aria-hidden="true"
                        className="victory-rays absolute -inset-6 rounded-full opacity-35 dark:opacity-40 blur-md pointer-events-none"
                        style={{
                          background:
                            'conic-gradient(from 0deg, rgba(245,158,11,0.7), transparent 22%, rgba(16,185,129,0.65) 45%, transparent 68%, rgba(245,158,11,0.7))',
                        }}
                      />

                      <motion.div
                        initial={{ scale: 0.45, rotate: -10, opacity: 0 }}
                        animate={{ scale: 1, rotate: 0, opacity: 1 }}
                        transition={{
                          type: 'spring',
                          stiffness: 340,
                          damping: 18,
                          delay: 0.05,
                        }}
                        className="relative flex items-center justify-center"
                      >
                        <div
                          className="w-16 h-16 rounded-[22px] flex items-center justify-center text-3xl shadow-xl border-2 border-amber-400 bg-white dark:bg-[#171D26]"
                          style={{
                            boxShadow: '0 10px 28px -6px rgba(245,158,11,0.35)',
                          }}
                        >
                          {champions.length === 1 ? champions[0].avatar : '🏆'}
                        </div>
                        <motion.div
                          initial={{ y: 8, scale: 0, rotate: -18 }}
                          animate={{ y: 0, scale: 1, rotate: 12 }}
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 16,
                            delay: 0.22,
                          }}
                          className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-lg bg-amber-400 text-[#0C0F14] flex items-center justify-center shadow-md"
                        >
                          <Crown className="w-3.5 h-3.5 fill-current" />
                        </motion.div>
                      </motion.div>
                    </button>

                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.14, duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        {champions.length > 1 ? t.winnersTitle : t.winnerTitle}
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-50 mt-0.5 text-balance">
                        {champions.map((c) => c.name).join(' & ')}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums flex items-center justify-center gap-1">
                        <Trophy className="w-3.5 h-3.5 text-amber-500" />
                        <span>{t.pointsUnit(topScore)}</span>
                      </p>
                    </motion.div>
                  </div>
                ) : (
                  <div className="text-center mb-3 shrink-0">
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-50 text-balance">
                      {t.scoreboardTitle(game.currentRound)}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                      {game.config.winMode === 'score'
                        ? t.goalScoreText(game.config.targetScore)
                        : t.goalRoundsText(game.currentRound, game.config.roundLimit)}
                    </p>
                  </div>
                )}

                {/* Visual Tabletop Vertical Track (zero scrolling, colored cubes climb to FINISH!) */}
                <ProgressTrack
                  players={game.players}
                  winMode={game.config.winMode}
                  targetScore={game.config.targetScore}
                  language={language}
                  highlightWinners={hasWinner}
                />
              </div>

              <div className="shrink-0 pt-3">
                {hasWinner ? (
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        playSound('tap', soundEnabled);
                        onExitHomeDirect();
                      }}
                      className="theme-surface min-h-[54px] rounded-2xl bg-white dark:bg-[#151A22] border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-[#1C232E] active:scale-[0.98] transition shadow-xs dark:shadow-none"
                    >
                      <Home className="w-4 h-4" />
                      <span>{t.backHome}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playSound('hold-complete', soundEnabled);
                        triggerHaptic('confirm', hapticsEnabled);
                        onPlayAgainSamePlayers();
                      }}
                      className="min-h-[54px] rounded-2xl bg-emerald-600 dark:bg-emerald-400 text-white dark:text-[#0C0F14] text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-emerald-500 dark:hover:bg-emerald-300 active:scale-[0.98] transition shadow-lg shadow-emerald-600/20"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{t.playAgainSamePlayers}</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      playSound('select', soundEnabled);
                      triggerHaptic('medium', hapticsEnabled);
                      onNextRound();
                    }}
                    className="w-full min-h-[58px] rounded-2xl bg-slate-900 dark:bg-slate-50 text-white dark:text-[#0C0F14] text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-white active:scale-[0.98] transition"
                  >
                    <span>{t.nextRound}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
