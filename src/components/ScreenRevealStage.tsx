import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Laugh, Lock, Eye, EyeOff } from 'lucide-react';
import type { Language, Player, RoundAnswer, ScreenRating } from '../types/game';
import { getT } from '../i18n/translations';
import { playSound, triggerHaptic } from '../utils/feedback';

interface ScreenRevealStageProps {
  language: Language;
  chosenScreen: ScreenRating;
  deciderName: string;
  responders: Player[];
  answers: RoundAnswer[];
  soundEnabled: boolean;
  hapticsEnabled: boolean;
}

/**
 * Animated physical Two-Screen Booth reveal ("Две ширмы"):
 * - The chosen screen smoothly lifts UPWARD like lifting the tabletop cardboard screen,
 *   unveiling the winning colored player tokens inside (+1 step).
 * - The unchosen screen stays closed to preserve authentic tabletop mystery,
 *   with an optional quiet button to peek inside.
 */
export const ScreenRevealStage: React.FC<ScreenRevealStageProps> = ({
  language,
  chosenScreen,
  deciderName,
  responders,
  answers,
  soundEnabled,
  hapticsEnabled,
}) => {
  const t = getT(language);
  const [peekOther, setPeekOther] = useState(false);

  const smartPlayers = responders.filter(
    (p) => answers.find((a) => a.playerId === p.id)?.rating === 'smart'
  );
  const dumbPlayers = responders.filter(
    (p) => answers.find((a) => a.playerId === p.id)?.rating === 'dumb'
  );

  const renderBooth = (side: ScreenRating, inside: Player[]) => {
    const isChosen = chosenScreen === side;
    const isOpen = isChosen || peekOther;
    const isSmart = side === 'smart';

    return (
      <div className="relative flex flex-col rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 bg-white dark:bg-[#151A22] shadow-sm dark:shadow-none min-h-[250px] sm:min-h-[280px]">
        {/* Inside Stage (Players Revealed Underneath the Lifted Curtain) */}
        <div className="flex-1 flex flex-col p-3 pt-4">
          <div className="flex items-center justify-between mb-2.5 px-1">
            <span
              className={`text-xs font-extrabold flex items-center gap-1 ${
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
            {isChosen && (
              <span className="font-mono text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400 tabular-nums">
                {t.pointPlusOne}
              </span>
            )}
          </div>

          {inside.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-center px-2">
              <span className="text-xs text-slate-400 dark:text-slate-500 leading-snug">
                {t.emptyScreenNote}
              </span>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-center gap-1.5 overflow-y-auto">
              {inside.map((p, idx) => (
                <motion.div
                  key={p.id}
                  initial={isOpen ? { opacity: 0, scale: 0.85, y: 10 } : false}
                  animate={isOpen ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0 }}
                  transition={{
                    delay: isChosen ? 0.24 + idx * 0.06 : 0.08 + idx * 0.04,
                    type: 'spring',
                    stiffness: 380,
                    damping: 24,
                  }}
                  className={`flex items-center gap-2 rounded-xl px-2.5 py-2 border ${
                    isChosen
                      ? 'bg-emerald-500/10 border-emerald-500/40 dark:border-emerald-400/35'
                      : 'bg-slate-50 dark:bg-[#0C0F14]/80 border-slate-200 dark:border-white/[0.06]'
                  }`}
                >
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-sm shrink-0"
                    style={{
                      backgroundColor: `${p.color}28`,
                      border: `1.5px solid ${p.color}`,
                    }}
                  >
                    {p.avatar}
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                    {p.name}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Physical Sliding Curtain / Booth Cover */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: isOpen ? '-102%' : '0%' }}
          transition={{
            duration: 0.44,
            delay: isChosen ? 0.1 : 0,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={`absolute inset-0 z-10 flex flex-col items-center justify-center p-4 text-center ${
            isSmart
              ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-[#0C0F14]'
              : 'bg-amber-500 dark:bg-amber-400 text-white dark:text-[#0C0F14]'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-black/15 flex items-center justify-center mb-2.5">
            {isSmart ? <Lightbulb className="w-6 h-6" /> : <Laugh className="w-6 h-6" />}
          </div>
          <div className="font-display text-base font-extrabold">
            {isSmart ? t.smartTitle : t.dumbTitle}
          </div>
          {!isChosen && (
            <div className="mt-2 flex items-center gap-1 text-[11px] font-semibold opacity-85">
              <Lock className="w-3 h-3" />
              <span>{t.screenClosedLabel}</span>
            </div>
          )}
        </motion.div>
      </div>
    );
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-center">
      <div className="text-center mb-4">
        <h2
          className={`font-display text-xl sm:text-2xl font-extrabold text-balance ${
            chosenScreen === 'smart'
              ? 'text-emerald-700 dark:text-emerald-300'
              : 'text-amber-700 dark:text-amber-300'
          }`}
        >
          {chosenScreen === 'smart' ? t.revealSmartHeading : t.revealDumbHeading}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {t.chosenBy(deciderName)}
        </p>
      </div>

      {/* Two Physical Booths Side-by-Side */}
      <div className="grid grid-cols-2 gap-3">
        {renderBooth('smart', smartPlayers)}
        {renderBooth('dumb', dumbPlayers)}
      </div>

      {/* Optional Quiet Peek Button for Unchosen Screen */}
      <div className="mt-3 flex justify-center">
        <button
          type="button"
          onClick={() => {
            setPeekOther((v) => !v);
            playSound('tap', soundEnabled);
            triggerHaptic('light', hapticsEnabled);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-white/[0.05] transition"
        >
          {peekOther ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>{peekOther ? t.hideOtherScreen : t.peekOtherScreen}</span>
        </button>
      </div>
    </div>
  );
};
