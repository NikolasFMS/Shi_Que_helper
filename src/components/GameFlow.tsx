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
} from 'lucide-react';
import type {
  ActiveGameState,
  Language,
  ScreenRating,
} from '../types/game';
import { getT } from '../i18n/translations';
import { HoldToRevealButton } from './HoldToRevealButton';
import { playSound, triggerHaptic } from '../utils/feedback';

interface GameFlowProps {
  game: ActiveGameState;
  language: Language;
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
  const hostIdx = game.hostIndex % game.players.length;
  const host = game.players[hostIdx];
  const responders = game.players.filter((_, idx) => idx !== hostIdx);
  const currentResponder = responders[game.round.currentResponderIndex] ?? responders[0];
  const lastResponder = responders[responders.length - 1] ?? responders[0];

  // Local transient selections (require explicit confirm to avoid mis-taps & double-voting!)
  const [pickedQId, setPickedQId] = useState<string | null>(null);
  const [draftRating, setDraftRating] = useState<ScreenRating | null>(null);
  const [draftScreen, setDraftScreen] = useState<ScreenRating | null>(null);
  const [showReminder, setShowReminder] = useState(false);

  // Anti-double-tap debounce guard for voting transitions
  const voteLockRef = useRef(false);

  // Interactive round timer state (on read-question screen)
  const [secondsLeft, setSecondsLeft] = useState<number>(game.config.timerSeconds);
  const [timerRunning, setTimerRunning] = useState(false);

  // Reset local transient selections whenever phase or responder changes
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
  }, [game.round.phase, game.round.currentResponderIndex, game.currentRound, game.config.timerSeconds]);

  // Countdown tick effect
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

  const sortedLeaderboard = [...game.players].sort((a, b) => b.score - a.score);
  const hasWinner =
    game.config.winMode === 'rounds'
      ? game.currentRound >= game.config.roundLimit
      : sortedLeaderboard[0].score >= game.config.targetScore;

  const phaseKey = `${game.currentRound}-${game.round.phase}-${game.round.currentResponderIndex}`;

  return (
    <div className="h-full flex flex-col px-4 pt-3 pb-4 sm:px-6 sm:py-6 max-w-xl mx-auto w-full">
      {/* Compact Unboxed Round Context Line */}
      <div className="shrink-0 flex items-center justify-between text-xs text-slate-400 mb-3 tabular-nums">
        <span>
          <strong className="text-slate-100 font-semibold">
            {t.roundShort} {game.currentRound}
          </strong>
          {game.config.winMode === 'rounds' && (
            <span className="text-slate-500"> / {game.config.roundLimit}</span>
          )}
          <span className="mx-1.5" aria-hidden="true">·</span>
          <span>
            {t.hostBadge}: <span className="text-slate-200">{host.name}</span>
          </span>
        </span>
        {game.config.winMode === 'score' && (
          <span className="text-slate-500">{t.goalScoreText(game.config.targetScore)}</span>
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
                  className="w-24 h-24 rounded-[28px] flex items-center justify-center text-5xl shadow-xl mb-5"
                  style={{
                    backgroundColor: `${host.color}22`,
                    border: `1.5px solid ${host.color}66`,
                  }}
                >
                  {host.avatar}
                </div>
                <div className="text-xs font-semibold text-emerald-400 tracking-wide">
                  {t.hostBadge}
                </div>
                <h2 className="font-display text-3xl font-extrabold text-slate-50 mt-1 text-balance">
                  {host.name}
                </h2>
                <p className="text-sm font-medium text-slate-200 mt-4">
                  {t.passToHostTitle}
                </p>
                <p className="text-xs text-slate-400 mt-1.5 max-w-xs leading-relaxed">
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

          {/* PHASE 2: HOST PICKS 1 OF 3 QUESTIONS */}
          {game.round.phase === 'host-pick' && (
            <>
              <div className="flex-1 min-h-0 flex flex-col">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <h2 className="font-display text-xl font-extrabold text-slate-50">
                      {t.pickQuestionTitle}
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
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
                    className="min-h-[40px] px-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-semibold text-slate-300 flex items-center gap-1.5 hover:bg-white/10 active:scale-[0.96] transition shrink-0"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.rerollQuestions}</span>
                  </button>
                </div>

                {/* 3 Cards neatly filling available vertical space */}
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
                        className={`w-full rounded-2xl border p-4 text-left flex items-start gap-3 transition active:scale-[0.985] ${
                          selected
                            ? 'bg-emerald-500/12 border-emerald-400/75 shadow-lg shadow-emerald-950/30'
                            : 'bg-[#151A22] border-white/[0.08] hover:border-white/20'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold tabular-nums shrink-0 mt-0.5 transition ${
                            selected
                              ? 'bg-emerald-400 text-[#0C0F14]'
                              : 'bg-white/[0.06] text-slate-400'
                          }`}
                        >
                          {selected ? <Check className="w-4 h-4 stroke-[3]" /> : idx + 1}
                        </span>
                        <span className="text-[14px] sm:text-[15px] font-medium text-slate-100 leading-snug">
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
                  className="w-full min-h-[56px] rounded-2xl bg-slate-50 text-[#0C0F14] text-[15px] font-bold flex items-center justify-center gap-2 disabled:opacity-35 hover:bg-white active:scale-[0.98] transition"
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
                <div className="text-xs font-semibold text-emerald-400 mb-3">
                  {t.readAloudBadge}
                </div>

                <div className="w-full rounded-3xl bg-[#151A22] border border-white/10 px-6 py-8 shadow-xl">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-50 leading-snug text-balance">
                    «{game.round.selectedQuestion.text}»
                  </h2>
                </div>

                {/* Optional Interactive Timer */}
                {game.config.timerSeconds > 0 && (
                  <div className="mt-5 w-full rounded-2xl bg-[#151A22] border border-white/[0.08] p-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`font-mono text-2xl font-bold tabular-nums pl-1 ${
                          secondsLeft === 0
                            ? 'text-rose-400'
                            : secondsLeft <= 5
                              ? 'text-amber-400'
                              : 'text-slate-100'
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
                          className="min-h-[44px] px-4 rounded-xl bg-slate-100 text-[#0C0F14] text-xs font-bold flex items-center gap-1.5 hover:bg-white active:scale-[0.96] transition"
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
                          className="min-h-[44px] min-w-[44px] rounded-xl bg-white/[0.06] border border-white/10 text-slate-300 flex items-center justify-center hover:bg-white/10 active:scale-[0.96] transition"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Timer progress bar (compositor-only scaleX) */}
                    <div className="mt-3 h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
                      <div
                        className={`h-full origin-left transition-transform duration-300 ${
                          secondsLeft <= 5 ? 'bg-rose-400' : 'bg-emerald-400'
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

                <p className="text-xs text-slate-400 mt-4 max-w-xs">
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
                  className="min-h-[54px] px-4 rounded-2xl bg-[#151A22] border border-white/10 text-slate-300 text-xs font-semibold hover:bg-[#1C232E] active:scale-[0.97] transition shrink-0"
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
                  className="flex-1 min-h-[54px] rounded-2xl bg-slate-50 text-[#0C0F14] text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-white active:scale-[0.98] transition"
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
                <div className="text-xs text-slate-400 tabular-nums mb-4">
                  {t.responderProgress(
                    game.round.currentResponderIndex + 1,
                    responders.length
                  )}
                </div>

                {/* Progress dots per responder */}
                <div className="flex items-center gap-1.5 mb-6">
                  {responders.map((r, i) => (
                    <div
                      key={r.id}
                      className={`h-1.5 rounded-full transition-all ${
                        i < game.round.currentResponderIndex
                          ? 'w-5 bg-emerald-400'
                          : i === game.round.currentResponderIndex
                            ? 'w-8 bg-slate-100'
                            : 'w-4 bg-white/15'
                      }`}
                    />
                  ))}
                </div>

                <div
                  className="w-24 h-24 rounded-[28px] flex items-center justify-center text-5xl shadow-xl mb-4"
                  style={{
                    backgroundColor: `${currentResponder.color}22`,
                    border: `1.5px solid ${currentResponder.color}66`,
                  }}
                >
                  {currentResponder.avatar}
                </div>

                <div className="text-xs font-semibold text-amber-400">
                  {t.speaksAloud}
                </div>
                <h2 className="font-display text-3xl font-extrabold text-slate-50 mt-1">
                  {currentResponder.name}
                </h2>
                <p className="text-xs text-slate-400 mt-3 max-w-xs leading-relaxed">
                  {t.listenInstruction}
                </p>

                {/* Optional Question Reminder Toggle */}
                {game.round.selectedQuestion && (
                  <div className="mt-5 w-full max-w-sm">
                    <button
                      type="button"
                      onClick={() => setShowReminder((v) => !v)}
                      className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 py-1.5 px-3 rounded-lg"
                    >
                      {showReminder ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                      <span>{showReminder ? t.hideQuestion : t.showQuestion}</span>
                    </button>
                    {showReminder && (
                      <p className="mt-2 rounded-xl bg-[#151A22] border border-white/[0.07] p-3 text-xs text-slate-300 leading-relaxed">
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
                  className="w-full min-h-[58px] rounded-2xl bg-slate-50 text-[#0C0F14] text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-white active:scale-[0.98] transition"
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
                  <div className="text-xs text-slate-400 tabular-nums">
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
                        backgroundColor: `${currentResponder.color}22`,
                        border: `1px solid ${currentResponder.color}55`,
                      }}
                    >
                      {currentResponder.avatar}
                    </span>
                    <h2 className="font-display text-2xl font-extrabold text-slate-50">
                      {currentResponder.name}
                    </h2>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">
                    {t.chooseCategoryHint}
                  </p>
                </div>

                {/* Two Distinct Choice Cards (select only — never auto-advances!) */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setDraftRating('smart');
                      playSound('select', soundEnabled);
                      triggerHaptic('light', hapticsEnabled);
                    }}
                    className={`rounded-3xl border-2 p-5 flex flex-col items-center text-center gap-2.5 transition active:scale-[0.97] ${
                      draftRating === 'smart'
                        ? 'bg-emerald-500/15 border-emerald-400 shadow-lg shadow-emerald-950/40'
                        : 'bg-[#151A22] border-white/[0.08] hover:border-emerald-400/40'
                    }`}
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition ${
                        draftRating === 'smart'
                          ? 'bg-emerald-400 text-[#0C0F14]'
                          : 'bg-emerald-500/15 text-emerald-400'
                      }`}
                    >
                      <Lightbulb className="w-7 h-7" />
                    </div>
                    <div className="font-display text-lg font-extrabold text-emerald-300">
                      {t.smartTitle}
                    </div>
                    <div className="text-[11px] text-slate-400 leading-snug">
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
                    className={`rounded-3xl border-2 p-5 flex flex-col items-center text-center gap-2.5 transition active:scale-[0.97] ${
                      draftRating === 'dumb'
                        ? 'bg-amber-500/15 border-amber-400 shadow-lg shadow-amber-950/40'
                        : 'bg-[#151A22] border-white/[0.08] hover:border-amber-400/40'
                    }`}
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition ${
                        draftRating === 'dumb'
                          ? 'bg-amber-400 text-[#0C0F14]'
                          : 'bg-amber-500/15 text-amber-400'
                      }`}
                    >
                      <Laugh className="w-7 h-7" />
                    </div>
                    <div className="font-display text-lg font-extrabold text-amber-300">
                      {t.dumbTitle}
                    </div>
                    <div className="text-[11px] text-slate-400 leading-snug">
                      {t.dumbSub}
                    </div>
                  </button>
                </div>
              </div>

              {/* Separate Thumb-Zone Confirm Button (physically isolated from Smart/Dumb buttons) */}
              <div className="shrink-0 pt-3">
                <button
                  type="button"
                  disabled={!draftRating}
                  onClick={handleConfirmVote}
                  className={`w-full min-h-[58px] rounded-2xl text-[15px] font-bold flex items-center justify-center gap-2 transition active:scale-[0.98] disabled:opacity-35 ${
                    draftRating === 'smart'
                      ? 'bg-emerald-400 text-[#0C0F14] hover:bg-emerald-300'
                      : draftRating === 'dumb'
                        ? 'bg-amber-400 text-[#0C0F14] hover:bg-amber-300'
                        : 'bg-white/10 text-slate-400'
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
                <h2 className="font-display text-xl font-extrabold text-slate-50">
                  {t.hostReviewTitle}
                </h2>
                <p className="text-xs text-slate-400 mt-1">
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
                        className="w-full flex items-center justify-between gap-3 rounded-2xl bg-[#151A22] border border-white/[0.08] px-3.5 py-3 hover:border-white/20 active:scale-[0.99] transition"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                            style={{
                              backgroundColor: `${p.color}22`,
                              border: `1px solid ${p.color}55`,
                            }}
                          >
                            {p.avatar}
                          </span>
                          <span className="text-sm font-semibold text-slate-100 truncate">
                            {p.name}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span
                            className={`text-xs font-bold flex items-center gap-1 ${
                              isSmart ? 'text-emerald-400' : 'text-amber-400'
                            }`}
                          >
                            {isSmart ? (
                              <Lightbulb className="w-3.5 h-3.5" />
                            ) : (
                              <Laugh className="w-3.5 h-3.5" />
                            )}
                            <span>{isSmart ? t.smartTitle : t.dumbTitle}</span>
                          </span>
                          <ArrowLeftRight className="w-3.5 h-3.5 text-slate-500" />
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
                  className="w-full min-h-[58px] rounded-2xl bg-slate-50 text-[#0C0F14] text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-white active:scale-[0.98] transition"
                >
                  <EyeOff className="w-4 h-4" />
                  <span>{t.hideAndPass}</span>
                </button>
              </div>
            </>
          )}

          {/* PHASE 5: DECIDER HANDOFF (Hold-to-Reveal Privacy Guard) */}
          {game.round.phase === 'decider-handoff' && lastResponder && (
            <>
              <div className="flex-1 flex flex-col items-center justify-center text-center px-2">
                <div
                  className="w-24 h-24 rounded-[28px] flex items-center justify-center text-5xl shadow-xl mb-5"
                  style={{
                    backgroundColor: `${lastResponder.color}22`,
                    border: `1.5px solid ${lastResponder.color}66`,
                  }}
                >
                  {lastResponder.avatar}
                </div>
                <div className="text-xs font-semibold text-amber-400 tracking-wide">
                  {t.deciderBadge}
                </div>
                <p className="text-sm text-slate-300 mt-2">
                  {t.passToDeciderTitle}
                </p>
                <h2 className="font-display text-3xl font-extrabold text-slate-50 mt-0.5 text-balance">
                  {lastResponder.name}
                </h2>
                <p className="text-xs text-slate-400 mt-3 max-w-xs leading-relaxed">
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
                  <div className="text-xs font-semibold text-amber-400">
                    {lastResponder.name}
                  </div>
                  <h2 className="font-display text-2xl font-extrabold text-slate-50 mt-1 text-balance">
                    {t.deciderChooseTitle}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1.5 max-w-xs mx-auto">
                    {t.deciderChooseHint}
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
                    className={`rounded-3xl border-2 p-5 flex flex-col items-center text-center gap-3 transition active:scale-[0.97] ${
                      draftScreen === 'smart'
                        ? 'bg-emerald-500/15 border-emerald-400 shadow-lg shadow-emerald-950/40'
                        : 'bg-[#151A22] border-white/[0.08] hover:border-emerald-400/40'
                    }`}
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition ${
                        draftScreen === 'smart'
                          ? 'bg-emerald-400 text-[#0C0F14]'
                          : 'bg-emerald-500/15 text-emerald-400'
                      }`}
                    >
                      <Lightbulb className="w-7 h-7" />
                    </div>
                    <div className="font-display text-base font-extrabold text-emerald-300 leading-tight">
                      {t.smartScreenTitle}
                    </div>
                    <div className="text-[11px] text-slate-400 leading-snug">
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
                    className={`rounded-3xl border-2 p-5 flex flex-col items-center text-center gap-3 transition active:scale-[0.97] ${
                      draftScreen === 'dumb'
                        ? 'bg-amber-500/15 border-amber-400 shadow-lg shadow-amber-950/40'
                        : 'bg-[#151A22] border-white/[0.08] hover:border-amber-400/40'
                    }`}
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition ${
                        draftScreen === 'dumb'
                          ? 'bg-amber-400 text-[#0C0F14]'
                          : 'bg-amber-500/15 text-amber-400'
                      }`}
                    >
                      <Laugh className="w-7 h-7" />
                    </div>
                    <div className="font-display text-base font-extrabold text-amber-300 leading-tight">
                      {t.dumbScreenTitle}
                    </div>
                    <div className="text-[11px] text-slate-400 leading-snug">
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
                  className={`w-full min-h-[58px] rounded-2xl text-[15px] font-extrabold flex items-center justify-center gap-2 transition active:scale-[0.98] disabled:opacity-35 ${
                    draftScreen === 'smart'
                      ? 'bg-emerald-400 text-[#0C0F14] hover:bg-emerald-300'
                      : draftScreen === 'dumb'
                        ? 'bg-amber-400 text-[#0C0F14] hover:bg-amber-300'
                        : 'bg-white/10 text-slate-400'
                  }`}
                >
                  <span>{t.openSelectedScreen}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}

          {/* PHASE 7: DRAMATIC ANIMATED REVEAL */}
          {game.round.phase === 'reveal' && game.round.chosenScreen && (
            <>
              <div className="flex-1 min-h-0 flex flex-col">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className={`rounded-3xl border p-5 text-center mb-4 ${
                    game.round.chosenScreen === 'smart'
                      ? 'bg-emerald-500/12 border-emerald-400/40'
                      : 'bg-amber-500/12 border-amber-400/40'
                  }`}
                >
                  <div
                    className={`w-12 h-12 mx-auto rounded-2xl flex items-center justify-center mb-2.5 ${
                      game.round.chosenScreen === 'smart'
                        ? 'bg-emerald-400 text-[#0C0F14]'
                        : 'bg-amber-400 text-[#0C0F14]'
                    }`}
                  >
                    {game.round.chosenScreen === 'smart' ? (
                      <Lightbulb className="w-6 h-6" />
                    ) : (
                      <Laugh className="w-6 h-6" />
                    )}
                  </div>
                  <h2
                    className={`font-display text-xl font-extrabold ${
                      game.round.chosenScreen === 'smart'
                        ? 'text-emerald-300'
                        : 'text-amber-300'
                    }`}
                  >
                    {game.round.chosenScreen === 'smart'
                      ? t.revealSmartHeading
                      : t.revealDumbHeading}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {t.chosenBy(lastResponder.name)}
                  </p>
                </motion.div>

                <div className="flex-1 min-h-0 overflow-y-auto space-y-2 pr-0.5">
                  {responders.map((p, idx) => {
                    const ans = game.round.answers.find((a) => a.playerId === p.id);
                    const won = ans?.rating === game.round.chosenScreen;
                    return (
                      <motion.div
                        key={p.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08 + idx * 0.05, duration: 0.2 }}
                        className={`flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 ${
                          won
                            ? 'bg-emerald-500/10 border-emerald-400/40'
                            : 'bg-[#151A22] border-white/[0.07]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                            style={{
                              backgroundColor: `${p.color}22`,
                              border: `1px solid ${p.color}55`,
                            }}
                          >
                            {p.avatar}
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-slate-100 truncate">
                              {p.name}
                            </div>
                            <div className="text-[11px] text-slate-400">
                              {ans?.rating === 'smart' ? t.putInSmart : t.putInDumb}
                            </div>
                          </div>
                        </div>

                        <div
                          className={`font-mono text-sm font-extrabold tabular-nums shrink-0 ${
                            won ? 'text-emerald-400' : 'text-slate-500'
                          }`}
                        >
                          {won ? t.pointPlusOne : t.pointZero}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="shrink-0 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    playSound(hasWinner ? 'victory' : 'select', soundEnabled);
                    triggerHaptic('medium', hapticsEnabled);
                    onGoToScoreboard();
                  }}
                  className="w-full min-h-[58px] rounded-2xl bg-slate-50 text-[#0C0F14] text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-white active:scale-[0.98] transition"
                >
                  <span>{t.toScoreboard}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          )}

          {/* PHASE 8: SCOREBOARD / FINAL VICTORY */}
          {game.round.phase === 'scoreboard' && (
            <>
              <div className="flex-1 min-h-0 flex flex-col">
                <div className="text-center mb-4">
                  {hasWinner && (
                    <motion.div
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="w-14 h-14 mx-auto rounded-2xl bg-amber-400/15 border border-amber-400/40 text-amber-400 flex items-center justify-center mb-3"
                    >
                      <Trophy className="w-7 h-7" />
                    </motion.div>
                  )}
                  <h2 className="font-display text-2xl font-extrabold text-slate-50 text-balance">
                    {hasWinner ? t.winnerTitle : t.scoreboardTitle(game.currentRound)}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1 tabular-nums">
                    {hasWinner
                      ? `${sortedLeaderboard[0].name} · ${t.pointsUnit(sortedLeaderboard[0].score)}`
                      : game.config.winMode === 'score'
                        ? t.goalScoreText(game.config.targetScore)
                        : t.goalRoundsText(game.currentRound, game.config.roundLimit)}
                  </p>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto space-y-2 pr-0.5">
                  {sortedLeaderboard.map((p, idx) => (
                    <div
                      key={p.id}
                      className={`flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 ${
                        idx === 0
                          ? 'bg-amber-400/10 border-amber-400/40'
                          : 'bg-[#151A22] border-white/[0.07]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-6 text-center font-mono text-sm font-bold tabular-nums ${
                            idx === 0 ? 'text-amber-400' : 'text-slate-500'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                          style={{
                            backgroundColor: `${p.color}22`,
                            border: `1px solid ${p.color}55`,
                          }}
                        >
                          {p.avatar}
                        </span>
                        <span className="text-sm font-bold text-slate-100 truncate">
                          {p.name}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-base font-extrabold tabular-nums shrink-0 ${
                          idx === 0 ? 'text-amber-400' : 'text-slate-200'
                        }`}
                      >
                        {t.pointsUnit(p.score)}
                      </span>
                    </div>
                  ))}
                </div>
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
                      className="min-h-[54px] rounded-2xl bg-[#151A22] border border-white/10 text-slate-200 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#1C232E] active:scale-[0.98] transition"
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
                      className="min-h-[54px] rounded-2xl bg-emerald-400 text-[#0C0F14] text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-emerald-300 active:scale-[0.98] transition"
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
                    className="w-full min-h-[58px] rounded-2xl bg-slate-50 text-[#0C0F14] text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-white active:scale-[0.98] transition"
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
