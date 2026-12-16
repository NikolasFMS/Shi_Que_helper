import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Plus, Trash2, Download, Share, PlusSquare, Check, X } from 'lucide-react';
import { AppLogo } from './AppLogo';
import type { ActiveGameState, Language } from '../types/game';
import { getT } from '../i18n/translations';

interface HomeScreenProps {
  language: Language;
  activeGame: ActiveGameState | null;
  onContinueGame: () => void;
  onStartNewGame: () => void;
  onRequestDeleteGame: () => void;
  pwaInstall: {
    isInstallable: boolean;
    isInstalled: boolean;
    isIOS: boolean;
    install: () => Promise<boolean>;
  };
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  language,
  activeGame,
  onContinueGame,
  onStartNewGame,
  onRequestDeleteGame,
  pwaInstall,
}) => {
  const t = getT(language);
  const [iosGuideOpen, setIosGuideOpen] = useState(false);

  const leader = activeGame
    ? [...activeGame.players].sort((a, b) => b.score - a.score)[0]
    : null;

  return (
    <div className="h-full flex flex-col justify-between px-5 pt-4 pb-5 sm:px-8 sm:py-8">
      {/* Centered Hero Anchor */}
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Subtle dual ambient aura behind emblem */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full opacity-30 blur-2xl pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 30% 50%, rgba(16,185,129,0.55), transparent 60%), radial-gradient(circle at 72% 50%, rgba(245,158,11,0.55), transparent 60%)',
            }}
          />
          <AppLogo size="lg" className="relative" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-50 text-balance"
        >
          {t.appName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 text-sm text-slate-400"
        >
          {t.tagline}
        </motion.p>
      </div>

      {/* Bottom Thumb-Zone Action Stack */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md mx-auto space-y-3"
      >
        {activeGame ? (
          <>
            {/* Active Saved Game Summary + Primary Continue CTA */}
            <div className="rounded-3xl bg-[#151A22] border border-white/10 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 px-1">
                <div className="text-xs text-slate-400 tabular-nums truncate">
                  <span className="text-slate-100 font-semibold">
                    {t.roundShort} {activeGame.currentRound}
                  </span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{t.playersCount(activeGame.players.length)}</span>
                  {leader && leader.score > 0 && (
                    <>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="text-amber-400">
                        {leader.name} ({leader.score})
                      </span>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onRequestDeleteGame}
                  aria-label={t.deleteGame}
                  className="min-h-[36px] min-w-[36px] -mr-1 flex items-center justify-center rounded-xl text-rose-400/80 hover:text-rose-300 hover:bg-rose-500/10 active:scale-[0.95] transition shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={onContinueGame}
                className="w-full min-h-[56px] rounded-2xl bg-slate-50 text-[#0C0F14] text-base font-bold flex items-center justify-center gap-2.5 shadow-lg shadow-black/30 hover:bg-white active:scale-[0.98] transition"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>{t.continueGame}</span>
              </button>
            </div>

            {/* Secondary Start New Game */}
            <button
              type="button"
              onClick={onStartNewGame}
              className="w-full min-h-[52px] rounded-2xl bg-[#151A22] border border-white/10 text-slate-100 text-[15px] font-semibold flex items-center justify-center gap-2 hover:bg-[#1B222D] active:scale-[0.98] transition"
            >
              <Plus className="w-4 h-4" />
              <span>{t.startNewGame}</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={onStartNewGame}
            className="w-full min-h-[58px] rounded-2xl bg-slate-50 text-[#0C0F14] text-base font-bold flex items-center justify-center gap-2.5 shadow-lg shadow-black/30 hover:bg-white active:scale-[0.98] transition"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>{t.startGame}</span>
          </button>
        )}

        {/* In-App PWA Install Button (hidden automatically once installed standalone) */}
        {!pwaInstall.isInstalled && (pwaInstall.isInstallable || pwaInstall.isIOS) && (
          <button
            type="button"
            onClick={() => {
              if (pwaInstall.isInstallable) {
                void pwaInstall.install();
              } else {
                setIosGuideOpen(true);
              }
            }}
            className="w-full min-h-[46px] rounded-2xl bg-transparent border border-white/[0.08] text-slate-300 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-white/[0.04] hover:text-slate-100 active:scale-[0.98] transition"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>{t.installApp}</span>
          </button>
        )}
      </motion.div>

      {/* iOS Safari Install Guide Sheet */}
      <AnimatePresence>
        {iosGuideOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-5"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIosGuideOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 36 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full sm:max-w-sm rounded-t-3xl sm:rounded-3xl bg-[#151A22] border border-white/10 p-6 shadow-2xl"
              style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-base font-bold text-slate-50">
                  {t.iosInstallTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setIosGuideOpen(false)}
                  aria-label={t.close}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ol className="space-y-3.5 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <Share className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <span>{t.iosStep1}</span>
                </li>
                <li className="flex items-start gap-3">
                  <PlusSquare className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{t.iosStep2}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>{t.iosStep3}</span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setIosGuideOpen(false)}
                className="mt-6 w-full min-h-[48px] rounded-xl bg-slate-100 text-[#0C0F14] text-sm font-bold hover:bg-white active:scale-[0.98] transition"
              >
                {t.close}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
