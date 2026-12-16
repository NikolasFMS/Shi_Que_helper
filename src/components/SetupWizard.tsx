import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  X,
  Check,
  Play,
  Timer,
  Trophy,
  Pencil,
  ChevronUp,
  ChevronDown,
  Smartphone,
  Dices,
} from 'lucide-react';
import type {
  DeciderMode,
  GameConfig,
  Language,
  SavedPlayerProfile,
  TimerOption,
  WinMode,
} from '../types/game';
import { DECKS, getPoolQuestions } from '../data/decks';
import { getT } from '../i18n/translations';
import {
  PLAYER_AVATARS,
  getNextUniqueColor,
} from '../utils/storage';
import { playSound, triggerHaptic } from '../utils/feedback';

interface SetupWizardProps {
  step: 'setup-players' | 'setup-decks' | 'setup-rules' | 'setup-host';
  language: Language;
  players: SavedPlayerProfile[];
  config: GameConfig;
  firstHostIndex: number;
  playedIds: string[];
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  onChangePlayers: (players: SavedPlayerProfile[]) => void;
  onChangeConfig: (config: GameConfig) => void;
  onChangeFirstHostIndex: (idx: number) => void;
  onNavigate: (
    next: 'home' | 'setup-players' | 'setup-decks' | 'setup-rules' | 'setup-host'
  ) => void;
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
  firstHostIndex,
  playedIds,
  soundEnabled,
  hapticsEnabled,
  onChangePlayers,
  onChangeConfig,
  onChangeFirstHostIndex,
  onNavigate,
  onStartMatch,
}) => {
  const t = getT(language);
  const [newName, setNewName] = useState('');
  const [editingPlayerId, setEditingPlayerId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const editInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (editingPlayerId && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingPlayerId]);

  const stepIndex =
    step === 'setup-players'
      ? 1
      : step === 'setup-decks'
        ? 2
        : step === 'setup-rules'
          ? 3
          : 4;

  const playedSet = new Set(playedIds);
  const safeHostIdx = players.length > 0 ? firstHostIndex % players.length : 0;

  const handleAddPlayer = () => {
    const trimmed = newName.trim();
    if (!trimmed || players.length >= 8) return;
    const usedColors = players.map((p) => p.color);
    const usedAvatars = new Set(players.map((p) => p.avatar));
    const nextAvatar =
      PLAYER_AVATARS.find((a) => !usedAvatars.has(a)) ??
      PLAYER_AVATARS[players.length % PLAYER_AVATARS.length];
    const next: SavedPlayerProfile = {
      id: `pl_${Date.now()}_${players.length}`,
      name: trimmed,
      avatar: nextAvatar,
      color: getNextUniqueColor(usedColors),
    };
    onChangePlayers([...players, next]);
    setNewName('');
    playSound('select', soundEnabled);
    triggerHaptic('light', hapticsEnabled);
  };

  const handleRemovePlayer = (id: string) => {
    if (players.length <= 2) return;
    if (editingPlayerId === id) setEditingPlayerId(null);
    const updated = players.filter((p) => p.id !== id);
    onChangePlayers(updated);
    if (firstHostIndex >= updated.length) {
      onChangeFirstHostIndex(0);
    }
    playSound('tap', soundEnabled);
    triggerHaptic('light', hapticsEnabled);
  };

  const handleCycleAvatar = (id: string) => {
    const otherColors = players.filter((p) => p.id !== id).map((p) => p.color);
    onChangePlayers(
      players.map((p) => {
        if (p.id !== id) return p;
        const nextAvatarIdx =
          (PLAYER_AVATARS.indexOf(p.avatar) + 1) % PLAYER_AVATARS.length;
        return {
          ...p,
          avatar: PLAYER_AVATARS[nextAvatarIdx],
          color: getNextUniqueColor(otherColors, p.color),
        };
      })
    );
    playSound('tap', soundEnabled);
    triggerHaptic('light', hapticsEnabled);
  };

  const handleMovePlayer = (id: string, direction: -1 | 1) => {
    const idx = players.findIndex((p) => p.id === id);
    const target = idx + direction;
    if (idx < 0 || target < 0 || target >= players.length) return;
    const copy = [...players];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    onChangePlayers(copy);
    playSound('tap', soundEnabled);
    triggerHaptic('light', hapticsEnabled);
  };

  const beginRenamePlayer = (player: SavedPlayerProfile) => {
    setEditingPlayerId(player.id);
    setEditingName(player.name);
    playSound('tap', soundEnabled);
    triggerHaptic('light', hapticsEnabled);
  };

  const commitRenamePlayer = () => {
    if (!editingPlayerId) return;
    const trimmed = editingName.trim();
    if (trimmed) {
      onChangePlayers(
        players.map((p) => (p.id === editingPlayerId ? { ...p, name: trimmed } : p))
      );
      playSound('select', soundEnabled);
    }
    setEditingPlayerId(null);
    setEditingName('');
  };

  const cancelRenamePlayer = () => {
    setEditingPlayerId(null);
    setEditingName('');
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

  const handlePickRandomHost = () => {
    if (players.length < 2) return;
    let next = Math.floor(Math.random() * players.length);
    if (next === safeHostIdx) {
      next = (next + 1) % players.length;
    }
    onChangeFirstHostIndex(next);
    playSound('select', soundEnabled);
    triggerHaptic('medium', hapticsEnabled);
  };

  const activePool = getPoolQuestions(config.selectedDeckIds, language);
  const freshInPool = activePool.filter((q) => !playedSet.has(q.id)).length;

  const featuredDeck = DECKS.find((d) => d.featured);
  const regularDecks = DECKS.filter((d) => !d.featured);

  return (
    <div className="h-full flex flex-col justify-between px-4 pt-3 pb-4 sm:px-6 sm:py-6 max-w-xl mx-auto w-full">
      {/* Slim 4-Step Progress Bar */}
      <div className="shrink-0 mb-3">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2 tabular-nums">
          <span>{t.stepOf(stepIndex, 4)}</span>
          {step === 'setup-players' && <span>{t.playersCount(players.length)}</span>}
          {step === 'setup-decks' && (
            <span className="text-emerald-700 dark:text-emerald-400 font-medium">
              {t.poolSummary(freshInPool, activePool.length)}
            </span>
          )}
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-colors duration-200 ${
                i <= stepIndex
                  ? 'bg-slate-900 dark:bg-slate-100'
                  : 'bg-slate-200 dark:bg-white/10'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Step Body — strictly fits single phone screen */}
      <div className="flex-1 min-h-0 flex flex-col">
        <AnimatePresence mode="wait">
          {/* STEP 1: PLAYERS (Clock-wise seating, unique colors, tap name to rename/reorder) */}
          {step === 'setup-players' && (
            <motion.div
              key="step-players"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 min-h-0 flex flex-col"
            >
              <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
                {t.setupPlayersTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {t.setupPlayersSubtitle}
              </p>

              {/* Add Player Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAddPlayer();
                }}
                className="flex gap-2 mt-3.5 shrink-0"
              >
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  maxLength={18}
                  placeholder={t.playerPlaceholder}
                  disabled={players.length >= 8}
                  className="theme-surface flex-1 min-h-[46px] rounded-2xl bg-white dark:bg-[#151A22] border border-slate-200 dark:border-white/10 px-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400/70 transition shadow-xs dark:shadow-none disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={!newName.trim() || players.length >= 8}
                  className="min-h-[46px] px-4 rounded-2xl bg-slate-900 dark:bg-slate-100 text-white dark:text-[#0C0F14] text-sm font-bold flex items-center gap-1.5 disabled:opacity-35 hover:bg-slate-800 dark:hover:bg-white active:scale-[0.97] transition shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.addPlayer}</span>
                </button>
              </form>

              {/* Compact 2-col Roster Grid */}
              <div className="mt-3 flex-1 min-h-0 overflow-y-auto pr-0.5">
                <div className="grid grid-cols-2 gap-2">
                  {players.map((p, idx) => {
                    const isEditing = editingPlayerId === p.id;
                    return (
                      <div
                        key={p.id}
                        className={`theme-surface flex items-center justify-between gap-1.5 rounded-2xl border p-2 transition ${
                          isEditing
                            ? 'col-span-2 bg-white dark:bg-[#181F29] border-emerald-500 dark:border-emerald-400/70 shadow-sm'
                            : 'bg-white dark:bg-[#151A22] border-slate-200/90 dark:border-white/[0.08] shadow-xs dark:shadow-none'
                        }`}
                      >
                        {/* Unique Color Avatar Tap */}
                        <button
                          type="button"
                          onClick={() => handleCycleAvatar(p.id)}
                          aria-label={t.tapAvatarHint}
                          className="relative w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 active:scale-90 transition-transform"
                          style={{
                            backgroundColor: `${p.color}24`,
                            border: `1.5px solid ${p.color}`,
                          }}
                        >
                          <span>{p.avatar}</span>
                          <span
                            className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full text-[9px] font-mono font-bold text-white flex items-center justify-center shadow-xs"
                            style={{ backgroundColor: p.color }}
                          >
                            {idx + 1}
                          </span>
                        </button>

                        {isEditing ? (
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              commitRenamePlayer();
                            }}
                            className="flex items-center gap-1 flex-1 min-w-0"
                          >
                            <input
                              ref={editInputRef}
                              type="text"
                              value={editingName}
                              maxLength={18}
                              onChange={(e) => setEditingName(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Escape') {
                                  e.preventDefault();
                                  cancelRenamePlayer();
                                }
                              }}
                              aria-label={t.renamePlayerAria}
                              className="flex-1 min-w-0 h-9 rounded-lg bg-slate-100 dark:bg-[#0C0F14] border border-slate-200 dark:border-white/10 px-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-500"
                            />
                            {/* Clockwise Reorder Arrows inside edit mode */}
                            <button
                              type="button"
                              disabled={idx === 0}
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => handleMovePlayer(p.id, -1)}
                              aria-label={t.moveUpAria}
                              className="w-8 h-9 rounded-lg bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 flex items-center justify-center disabled:opacity-30 active:scale-95 transition shrink-0"
                            >
                              <ChevronUp className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === players.length - 1}
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => handleMovePlayer(p.id, 1)}
                              aria-label={t.moveDownAria}
                              className="w-8 h-9 rounded-lg bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 flex items-center justify-center disabled:opacity-30 active:scale-95 transition shrink-0"
                            >
                              <ChevronDown className="w-4 h-4" />
                            </button>
                            <button
                              type="submit"
                              onMouseDown={(e) => e.preventDefault()}
                              aria-label={t.saveNameAria}
                              className="w-9 h-9 rounded-xl bg-emerald-600 dark:bg-emerald-400 text-white dark:text-[#0C0F14] flex items-center justify-center shrink-0 active:scale-95 transition"
                            >
                              <Check className="w-4 h-4 stroke-[2.5]" />
                            </button>
                          </form>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => beginRenamePlayer(p)}
                              aria-label={`${t.renamePlayerAria}: ${p.name}`}
                              className="group flex items-center gap-1 min-w-0 flex-1 text-left py-1.5 px-1 rounded-lg hover:bg-slate-100/80 dark:hover:bg-white/[0.04] transition"
                            >
                              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                                {p.name}
                              </span>
                              <Pencil className="w-3 h-3 text-slate-400 dark:text-slate-500 opacity-60 group-hover:opacity-100 shrink-0" />
                            </button>

                            {players.length > 2 && (
                              <button
                                type="button"
                                onClick={() => handleRemovePlayer(p.id)}
                                aria-label={`Remove ${p.name}`}
                                className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 dark:text-slate-500 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-500/10 transition shrink-0"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
                <p
                  className={`text-[11px] mt-2.5 text-center ${
                    players.length === 2
                      ? 'text-amber-600 dark:text-amber-400 font-medium'
                      : 'text-slate-500'
                  }`}
                >
                  {players.length === 2 ? t.twoPlayerNote : `${t.tapAvatarHint} · ${t.minPlayersHint}`}
                </p>
              </div>
            </motion.div>
          )}

          {/* STEP 2: DECKS (Compact featured Authentic Box Cards + 2x2 grid — all 5 fit cleanly!) */}
          {step === 'setup-decks' && (
            <motion.div
              key="step-decks"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 min-h-0 flex flex-col"
            >
              <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
                {t.setupDecksTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {t.setupDecksSubtitle}
              </p>

              <div className="mt-3 flex-1 min-h-0 flex flex-col justify-center gap-2">
                {/* Featured Full-Width Card: 10 Authentic Box Cards */}
                {featuredDeck && (() => {
                  const isSel = config.selectedDeckIds.includes(featuredDeck.id);
                  const qs = featuredDeck.questions[language];
                  const fresh = qs.filter((q) => !playedSet.has(q.id)).length;
                  return (
                    <button
                      type="button"
                      onClick={() => toggleDeck(featuredDeck.id)}
                      className={`theme-surface w-full rounded-2xl border p-3.5 text-left flex items-center justify-between gap-3 transition active:scale-[0.985] ${
                        isSel
                          ? 'border-violet-500/80 dark:border-violet-400/75 bg-violet-500/[0.09]'
                          : 'border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#151A22] hover:border-slate-300 dark:hover:border-white/20 shadow-xs dark:shadow-none'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-2xl leading-none shrink-0">
                          {featuredDeck.icon}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-slate-900 dark:text-slate-50 truncate">
                            {featuredDeck.name[language]}
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {featuredDeck.description[language]}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                          {t.questionsRemaining(fresh, qs.length)}
                        </span>
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center transition ${
                            isSel
                              ? 'bg-violet-600 dark:bg-violet-400 text-white dark:text-[#0C0F14]'
                              : 'border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-black/20'
                          }`}
                        >
                          {isSel && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </span>
                      </div>
                    </button>
                  );
                })()}

                {/* Compact 2x2 Grid for the 4 Theme Decks */}
                <div className="grid grid-cols-2 gap-2">
                  {regularDecks.map((deck) => {
                    const isSelected = config.selectedDeckIds.includes(deck.id);
                    const deckQs = deck.questions[language];
                    const freshCount = deckQs.filter((q) => !playedSet.has(q.id)).length;

                    const accentBorder =
                      deck.accent === 'emerald'
                        ? 'border-emerald-500/75 dark:border-emerald-400/70 bg-emerald-500/[0.08]'
                        : deck.accent === 'amber'
                          ? 'border-amber-500/75 dark:border-amber-400/70 bg-amber-500/[0.09]'
                          : deck.accent === 'sky'
                            ? 'border-sky-500/75 dark:border-sky-400/70 bg-sky-500/[0.08]'
                            : 'border-rose-500/75 dark:border-rose-400/70 bg-rose-500/[0.08]';

                    const checkBg =
                      deck.accent === 'emerald'
                        ? 'bg-emerald-600 dark:bg-emerald-400 text-white dark:text-[#0C0F14]'
                        : deck.accent === 'amber'
                          ? 'bg-amber-500 dark:bg-amber-400 text-white dark:text-[#0C0F14]'
                          : deck.accent === 'sky'
                            ? 'bg-sky-600 dark:bg-sky-400 text-white dark:text-[#0C0F14]'
                            : 'bg-rose-600 dark:bg-rose-400 text-white dark:text-[#0C0F14]';

                    return (
                      <button
                        key={deck.id}
                        type="button"
                        onClick={() => toggleDeck(deck.id)}
                        className={`theme-surface relative flex flex-col justify-between rounded-2xl border p-3 text-left transition active:scale-[0.97] min-h-[118px] sm:min-h-[132px] ${
                          isSelected
                            ? accentBorder
                            : 'border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#151A22] hover:border-slate-300 dark:hover:border-white/20 shadow-xs dark:shadow-none'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xl leading-none">{deck.icon}</span>
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center transition ${
                              isSelected
                                ? checkBg
                                : 'border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-black/20'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </span>
                        </div>

                        <div className="mt-2">
                          <div className="text-[13px] font-bold text-slate-900 dark:text-slate-50 leading-tight">
                            {deck.name[language]}
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2 leading-snug">
                            {deck.description[language]}
                          </p>
                        </div>

                        <div className="mt-1.5 text-[10px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                          {t.questionsRemaining(freshCount, deckQs.length)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: MATCH RULES (Timer + Finish Track + Screen Decider Mode) */}
          {step === 'setup-rules' && (
            <motion.div
              key="step-rules"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 min-h-0 flex flex-col"
            >
              <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
                {t.setupRulesTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {t.setupRulesSubtitle}
              </p>

              <div className="mt-3.5 space-y-2.5 flex-1 flex flex-col justify-center">
                {/* Timer Option */}
                <div className="theme-surface rounded-2xl bg-white dark:bg-[#151A22] border border-slate-200 dark:border-white/[0.08] p-3.5 shadow-xs dark:shadow-none">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100 mb-2">
                    <Timer className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>{t.timerLabel}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#0C0F14]">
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
                          className={`min-h-[38px] rounded-lg text-xs font-bold tabular-nums transition ${
                            active
                              ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-[#0C0F14] shadow-sm'
                              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                          }`}
                        >
                          {sec === 0 ? t.timerOff : `${sec}${t.secShort}`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Win Condition */}
                <div className="theme-surface rounded-2xl bg-white dark:bg-[#151A22] border border-slate-200 dark:border-white/[0.08] p-3.5 space-y-2.5 shadow-xs dark:shadow-none">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                      <Trophy className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                      <span>{t.winModeLabel}</span>
                    </div>
                    <span className="text-[11px] text-slate-400">
                      {config.winMode === 'score' ? t.targetScoreLabel : t.roundLimitLabel}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#0C0F14]">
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
                          className={`min-h-[38px] rounded-lg text-xs font-bold transition ${
                            active
                              ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-[#0C0F14] shadow-sm'
                              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                          }`}
                        >
                          {mode === 'score' ? t.byScore : t.byRounds}
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#0C0F14]">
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
                          className={`min-h-[38px] rounded-lg text-sm font-bold tabular-nums transition ${
                            active
                              ? 'bg-amber-500 dark:bg-amber-400 text-white dark:text-[#0C0F14] shadow-sm'
                              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                          }`}
                        >
                          {val}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Screen Opening Mode (Classic Host-Only Fast vs Pass Phone) */}
                <div className="theme-surface rounded-2xl bg-white dark:bg-[#151A22] border border-slate-200 dark:border-white/[0.08] p-3.5 space-y-2 shadow-xs dark:shadow-none">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                    <Smartphone className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                    <span>{t.deciderModeLabel}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#0C0F14]">
                    {(['host-announces', 'pass-phone'] as DeciderMode[]).map((mode) => {
                      const active = config.deciderMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => {
                            onChangeConfig({ ...config, deciderMode: mode });
                            playSound('select', soundEnabled);
                            triggerHaptic('light', hapticsEnabled);
                          }}
                          className={`min-h-[38px] rounded-lg text-xs font-bold transition px-2 truncate ${
                            active
                              ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-[#0C0F14] shadow-sm'
                              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                          }`}
                        >
                          {mode === 'host-announces'
                            ? t.deciderHostAnnounces
                            : t.deciderPassPhone}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                    {config.deciderMode === 'host-announces'
                      ? t.deciderHostHint
                      : t.deciderPassHint}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 4: PICK FIRST HOST ("Whoever did something dumb most recently!") */}
          {step === 'setup-host' && (
            <motion.div
              key="step-host"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 min-h-0 flex flex-col"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
                    {t.setupHostTitle}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {t.setupHostSubtitle}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex-1 min-h-0 flex flex-col justify-center gap-3">
                <div className="grid grid-cols-2 gap-2.5 overflow-y-auto pr-0.5">
                  {players.map((p, idx) => {
                    const isSelected = idx === safeHostIdx;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          onChangeFirstHostIndex(idx);
                          playSound('select', soundEnabled);
                          triggerHaptic('light', hapticsEnabled);
                        }}
                        className={`theme-surface flex items-center gap-2.5 rounded-2xl border-2 p-3 text-left transition active:scale-[0.97] ${
                          isSelected
                            ? 'bg-emerald-500/10 border-emerald-500 dark:border-emerald-400 shadow-sm'
                            : 'bg-white dark:bg-[#151A22] border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/20'
                        }`}
                      >
                        <span
                          className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
                          style={{
                            backgroundColor: `${p.color}24`,
                            border: `1.5px solid ${p.color}`,
                          }}
                        >
                          {p.avatar}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                            {p.name}
                          </div>
                          {isSelected && (
                            <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                              {t.startsFirstBadge}
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handlePickRandomHost}
                  className="theme-surface w-full min-h-[46px] rounded-2xl bg-white dark:bg-[#151A22] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-[#1C232E] active:scale-[0.98] transition"
                >
                  <Dices className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                  <span>{t.randomHost}</span>
                </button>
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
            else if (step === 'setup-rules') onNavigate('setup-decks');
            else onNavigate('setup-rules');
          }}
          className="theme-surface min-h-[54px] px-4 rounded-2xl bg-white dark:bg-[#151A22] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 text-sm font-semibold flex items-center justify-center gap-1.5 hover:bg-slate-50 dark:hover:bg-[#1C232E] active:scale-[0.97] transition shrink-0 shadow-xs dark:shadow-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.back}</span>
        </button>

        {step === 'setup-players' && (
          <button
            type="button"
            disabled={players.length < 2}
            onClick={() => {
              commitRenamePlayer();
              playSound('select', soundEnabled);
              triggerHaptic('light', hapticsEnabled);
              onNavigate('setup-decks');
            }}
            className="flex-1 min-h-[54px] rounded-2xl bg-slate-900 dark:bg-slate-50 text-white dark:text-[#0C0F14] text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-35 hover:bg-slate-800 dark:hover:bg-white active:scale-[0.98] transition"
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
            className="flex-1 min-h-[54px] rounded-2xl bg-slate-900 dark:bg-slate-50 text-white dark:text-[#0C0F14] text-sm font-bold flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-white active:scale-[0.98] transition"
          >
            <span>{t.nextRules}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}

        {step === 'setup-rules' && (
          <button
            type="button"
            onClick={() => {
              playSound('select', soundEnabled);
              triggerHaptic('light', hapticsEnabled);
              onNavigate('setup-host');
            }}
            className="flex-1 min-h-[54px] rounded-2xl bg-slate-900 dark:bg-slate-50 text-white dark:text-[#0C0F14] text-sm font-bold flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-white active:scale-[0.98] transition"
          >
            <span>{t.nextFirstHost}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}

        {step === 'setup-host' && (
          <button
            type="button"
            onClick={() => {
              playSound('hold-complete', soundEnabled);
              triggerHaptic('confirm', hapticsEnabled);
              onStartMatch();
            }}
            className="flex-1 min-h-[54px] rounded-2xl bg-emerald-600 dark:bg-emerald-400 text-white dark:text-[#0C0F14] text-[15px] font-extrabold flex items-center justify-center gap-2 hover:bg-emerald-500 dark:hover:bg-emerald-300 active:scale-[0.98] transition shadow-lg shadow-emerald-600/20 dark:shadow-emerald-500/20"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{t.beginMatch}</span>
          </button>
        )}
      </div>
    </div>
  );
};
