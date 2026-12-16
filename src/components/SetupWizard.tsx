import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Plus, X, Check, Play, Timer, Trophy } from 'lucide-react';
import type {
  GameConfig,
  Language,
  SavedPlayerProfile,
  TimerOption,
  WinMode,
} from '../types/game';
import { DECKS, getPoolQuestions } from '../data/decks';
import { getT } from '../i18n/translations';
import { PLAYER_AVATARS, PLAYER_COLORS } from '../utils/storage';
import { playSound, triggerHaptic } from '../utils/feedback';

interface SetupWizardProps {
  step: 'setup-players' | 'setup-decks' | 'setup-rules';
  language: Language;
  players: SavedPlayerProfile[];
  config: GameConfig;
  playedIds: string[];
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  onChangePlayers: (players: SavedPlayerProfile[]) => void;
  onChangeConfig: (config: GameConfig) => void;
  onNavigate: (next: 'home' | 'setup-players' | 'setup-decks' | 'setup-rules') => void;
  onStartMatch: () => void;
}

const TIMER_OPTIONS: TimerOption[] = [0, 30, 45, 60];
const SCORE_GOALS = [5, 7, 10, 15];
const ROUND_GOALS = [5, 8, 10, 12];

export const SetupWizard: React.FC<SetupWizardProps> = ({
  step,
  language,
  players,
  config,
  playedIds,
  soundEnabled,
  hapticsEnabled,
  onChangePlayers,
  onChangeConfig,
  onNavigate,
  onStartMatch,
}) => {
  const t = getT(language);
  const [newName, setNewName] = useState('');

  const stepIndex = step === 'setup-players' ? 1 : step === 'setup-decks' ? 2 : 3;
  const playedSet = new Set(playedIds);

  const handleAddPlayer = () => {
    const trimmed = newName.trim();
    if (!trimmed || players.length >= 12) return;
    const idx = players.length;
    const next: SavedPlayerProfile = {
      id: `pl_${Date.now()}_${idx}`,
      name: trimmed,
      avatar: PLAYER_AVATARS[idx % PLAYER_AVATARS.length],
      color: PLAYER_COLORS[idx % PLAYER_COLORS.length],
    };
    onChangePlayers([...players, next]);
    setNewName('');
    playSound('select', soundEnabled);
    triggerHaptic('light', hapticsEnabled);
  };

  const handleRemovePlayer = (id: string) => {
    if (players.length <= 2) return;
    onChangePlayers(players.filter((p) => p.id !== id));
    playSound('tap', soundEnabled);
    triggerHaptic('light', hapticsEnabled);
  };

  const handleCycleAvatar = (id: string) => {
    onChangePlayers(
      players.map((p) => {
        if (p.id !== id) return p;
        const nextAvatarIdx = (PLAYER_AVATARS.indexOf(p.avatar) + 1) % PLAYER_AVATARS.length;
        const nextColorIdx = (PLAYER_COLORS.indexOf(p.color) + 1) % PLAYER_COLORS.length;
        return {
          ...p,
          avatar: PLAYER_AVATARS[nextAvatarIdx],
          color: PLAYER_COLORS[nextColorIdx],
        };
      })
    );
    playSound('tap', soundEnabled);
    triggerHaptic('light', hapticsEnabled);
  };

  const toggleDeck = (deckId: string) => {
    const selected = config.selectedDeckIds.includes(deckId);
    if (selected && config.selectedDeckIds.length === 1) return;
    const nextIds = selected
      ? config.selectedDeckIds.filter((id) => id !== deckId)
      : [...config.selectedDeckIds, deckId];
    onChangeConfig({ ...config, selectedDeckIds: nextIds });
    playSound('select', soundEnabled);
    triggerHaptic('light', hapticsEnabled);
  };

  const activePool = getPoolQuestions(config.selectedDeckIds, language);
  const freshInPool = activePool.filter((q) => !playedSet.has(q.id)).length;

  return (
    <div className="h-full flex flex-col justify-between px-4 pt-3 pb-4 sm:px-6 sm:py-6 max-w-xl mx-auto w-full">
      {/* Slim Step Progress Bar */}
      <div className="shrink-0 mb-3">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2 tabular-nums">
          <span>{t.stepOf(stepIndex, 3)}</span>
          {step === 'setup-players' && <span>{t.playersCount(players.length)}</span>}
          {step === 'setup-decks' && (
            <span className="text-emerald-400">
              {t.poolSummary(freshInPool, activePool.length)}
            </span>
          )}
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-colors duration-200 ${
                i <= stepIndex ? 'bg-slate-100' : 'bg-white/10'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Step Body — fits inside viewport without page scrolling */}
      <div className="flex-1 min-h-0 flex flex-col">
        <AnimatePresence mode="wait">
          {step === 'setup-players' && (
            <motion.div
              key="step-players"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 min-h-0 flex flex-col"
            >
              <h2 className="font-display text-2xl font-extrabold text-slate-50 tracking-tight">
                {t.setupPlayersTitle}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {t.setupPlayersSubtitle}
              </p>

              {/* Add Player Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAddPlayer();
                }}
                className="flex gap-2 mt-4 shrink-0"
              >
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  maxLength={18}
                  placeholder={t.playerPlaceholder}
                  className="flex-1 min-h-[48px] rounded-2xl bg-[#151A22] border border-white/10 px-4 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-400/70 transition"
                />
                <button
                  type="submit"
                  disabled={!newName.trim() || players.length >= 12}
                  className="min-h-[48px] px-4 rounded-2xl bg-slate-100 text-[#0C0F14] text-sm font-bold flex items-center gap-1.5 disabled:opacity-40 hover:bg-white active:scale-[0.97] transition shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.addPlayer}</span>
                </button>
              </form>

              {/* Compact 2-col Roster Grid */}
              <div className="mt-3 flex-1 min-h-0 overflow-y-auto pr-0.5">
                <div className="grid grid-cols-2 gap-2">
                  {players.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-2 rounded-2xl bg-[#151A22] border border-white/[0.08] p-2 pr-2.5"
                    >
                      <button
                        type="button"
                        onClick={() => handleCycleAvatar(p.id)}
                        aria-label={t.tapAvatarHint}
                        className="flex items-center gap-2.5 min-w-0 flex-1 text-left active:scale-[0.97] transition"
                      >
                        <span
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 shadow-inner"
                          style={{ backgroundColor: `${p.color}22`, border: `1px solid ${p.color}55` }}
                        >
                          {p.avatar}
                        </span>
                        <span className="text-sm font-semibold text-slate-100 truncate">
                          {p.name}
                        </span>
                      </button>

                      {players.length > 2 && (
                        <button
                          type="button"
                          onClick={() => handleRemovePlayer(p.id)}
                          aria-label={`Remove ${p.name}`}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-slate-500 mt-3 text-center">
                  {t.tapAvatarHint} · {t.minPlayersHint}
                </p>
              </div>
            </motion.div>
          )}

          {step === 'setup-decks' && (
            <motion.div
              key="step-decks"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 min-h-0 flex flex-col"
            >
              <h2 className="font-display text-2xl font-extrabold text-slate-50 tracking-tight">
                {t.setupDecksTitle}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {t.setupDecksSubtitle}
              </p>

              {/* 2x2 Compact Tactile Deck Cards */}
              <div className="mt-4 flex-1 min-h-0 grid grid-cols-2 gap-2.5 content-start">
                {DECKS.map((deck) => {
                  const isSelected = config.selectedDeckIds.includes(deck.id);
                  const deckQs = deck.questions[language];
                  const freshCount = deckQs.filter((q) => !playedSet.has(q.id)).length;

                  const accentBorder =
                    deck.accent === 'emerald'
                      ? 'border-emerald-400/70 bg-emerald-500/[0.08]'
                      : deck.accent === 'amber'
                        ? 'border-amber-400/70 bg-amber-500/[0.08]'
                        : deck.accent === 'sky'
                          ? 'border-sky-400/70 bg-sky-500/[0.08]'
                          : 'border-rose-400/70 bg-rose-500/[0.08]';

                  const checkBg =
                    deck.accent === 'emerald'
                      ? 'bg-emerald-400 text-[#0C0F14]'
                      : deck.accent === 'amber'
                        ? 'bg-amber-400 text-[#0C0F14]'
                        : deck.accent === 'sky'
                          ? 'bg-sky-400 text-[#0C0F14]'
                          : 'bg-rose-400 text-[#0C0F14]';

                  return (
                    <button
                      key={deck.id}
                      type="button"
                      onClick={() => toggleDeck(deck.id)}
                      className={`relative flex flex-col justify-between rounded-2xl border p-3.5 text-left transition active:scale-[0.97] min-h-[142px] sm:min-h-[164px] ${
                        isSelected
                          ? accentBorder
                          : 'border-white/[0.08] bg-[#151A22] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-2xl leading-none">{deck.icon}</span>
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center transition ${
                            isSelected ? checkBg : 'border border-white/15 bg-black/20'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </span>
                      </div>

                      <div className="mt-2.5">
                        <div className="text-sm font-bold text-slate-50 leading-tight">
                          {deck.name[language]}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-snug">
                          {deck.description[language]}
                        </p>
                      </div>

                      <div className="mt-2.5 text-[11px] font-mono text-slate-400 tabular-nums">
                        {t.questionsRemaining(freshCount, deckQs.length)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 'setup-rules' && (
            <motion.div
              key="step-rules"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 min-h-0 flex flex-col"
            >
              <h2 className="font-display text-2xl font-extrabold text-slate-50 tracking-tight">
                {t.setupRulesTitle}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {t.setupRulesSubtitle}
              </p>

              <div className="mt-5 space-y-5 flex-1">
                {/* Timer Option */}
                <div className="rounded-2xl bg-[#151A22] border border-white/[0.08] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-100 mb-3">
                    <Timer className="w-4 h-4 text-emerald-400" />
                    <span>{t.timerLabel}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-[#0C0F14]">
                    {TIMER_OPTIONS.map((sec) => {
                      const active = config.timerSeconds === sec;
                      return (
                        <button
                          key={sec}
                          type="button"
                          onClick={() => {
                            onChangeConfig({ ...config, timerSeconds: sec });
                            playSound('select', soundEnabled);
                            triggerHaptic('light', hapticsEnabled);
                          }}
                          className={`min-h-[44px] rounded-lg text-xs font-bold tabular-nums transition ${
                            active
                              ? 'bg-slate-100 text-[#0C0F14] shadow-sm'
                              : 'text-slate-400 hover:text-slate-100'
                          }`}
                        >
                          {sec === 0 ? t.timerOff : `${sec}${t.secShort}`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Win Condition */}
                <div className="rounded-2xl bg-[#151A22] border border-white/[0.08] p-4 space-y-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    <span>{t.winModeLabel}</span>
                  </div>

                  {/* Mode Toggle */}
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#0C0F14]">
                    {(['score', 'rounds'] as WinMode[]).map((mode) => {
                      const active = config.winMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => {
                            onChangeConfig({ ...config, winMode: mode });
                            playSound('select', soundEnabled);
                            triggerHaptic('light', hapticsEnabled);
                          }}
                          className={`min-h-[44px] rounded-lg text-xs font-bold transition ${
                            active
                              ? 'bg-slate-100 text-[#0C0F14] shadow-sm'
                              : 'text-slate-400 hover:text-slate-100'
                          }`}
                        >
                          {mode === 'score' ? t.byScore : t.byRounds}
                        </button>
                      );
                    })}
                  </div>

                  {/* Value Selector */}
                  <div>
                    <div className="text-xs text-slate-400 mb-2">
                      {config.winMode === 'score' ? t.targetScoreLabel : t.roundLimitLabel}
                    </div>
                    <div className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-[#0C0F14]">
                      {(config.winMode === 'score' ? SCORE_GOALS : ROUND_GOALS).map((val) => {
                        const active =
                          config.winMode === 'score'
                            ? config.targetScore === val
                            : config.roundLimit === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => {
                              onChangeConfig(
                                config.winMode === 'score'
                                  ? { ...config, targetScore: val }
                                  : { ...config, roundLimit: val }
                              );
                              playSound('select', soundEnabled);
                              triggerHaptic('light', hapticsEnabled);
                            }}
                            className={`min-h-[44px] rounded-lg text-sm font-bold tabular-nums transition ${
                              active
                                ? 'bg-amber-400 text-[#0C0F14] shadow-sm'
                                : 'text-slate-400 hover:text-slate-100'
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Pinned Thumb-Zone Footer Controls */}
      <div className="shrink-0 pt-3 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => {
            playSound('tap', soundEnabled);
            if (step === 'setup-players') onNavigate('home');
            else if (step === 'setup-decks') onNavigate('setup-players');
            else onNavigate('setup-decks');
          }}
          className="min-h-[54px] px-4 rounded-2xl bg-[#151A22] border border-white/10 text-slate-200 text-sm font-semibold flex items-center justify-center gap-1.5 hover:bg-[#1C232E] active:scale-[0.97] transition shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.back}</span>
        </button>

        {step === 'setup-players' && (
          <button
            type="button"
            disabled={players.length < 2}
            onClick={() => {
              playSound('select', soundEnabled);
              triggerHaptic('light', hapticsEnabled);
              onNavigate('setup-decks');
            }}
            className="flex-1 min-h-[54px] rounded-2xl bg-slate-50 text-[#0C0F14] text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-40 hover:bg-white active:scale-[0.98] transition"
          >
            <span>{t.nextDecks}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}

        {step === 'setup-decks' && (
          <button
            type="button"
            onClick={() => {
              playSound('select', soundEnabled);
              triggerHaptic('light', hapticsEnabled);
              onNavigate('setup-rules');
            }}
            className="flex-1 min-h-[54px] rounded-2xl bg-slate-50 text-[#0C0F14] text-sm font-bold flex items-center justify-center gap-2 hover:bg-white active:scale-[0.98] transition"
          >
            <span>{t.nextRules}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}

        {step === 'setup-rules' && (
          <button
            type="button"
            onClick={() => {
              playSound('hold-complete', soundEnabled);
              triggerHaptic('confirm', hapticsEnabled);
              onStartMatch();
            }}
            className="flex-1 min-h-[54px] rounded-2xl bg-emerald-400 text-[#0C0F14] text-[15px] font-extrabold flex items-center justify-center gap-2 hover:bg-emerald-300 active:scale-[0.98] transition shadow-lg shadow-emerald-500/20"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{t.beginMatch}</span>
          </button>
        )}
      </div>
    </div>
  );
};
