import React from 'react';
import { motion } from 'framer-motion';
import { Flag } from 'lucide-react';
import type { Language, Player, WinMode } from '../types/game';
import { getT } from '../i18n/translations';

interface ProgressTrackProps {
  players: Player[];
  winMode: WinMode;
  targetScore: number;
  language: Language;
  highlightWinners: boolean;
}

/**
 * Compact Vertical Tabletop Progress Track ("Поле прогресса"):
 * Mirrors the physical game board where each player's colored cube climbs
 * from START at the bottom toward FINISH at the top — fits 100% on one phone screen!
 */
export const ProgressTrack: React.FC<ProgressTrackProps> = ({
  players,
  winMode,
  targetScore,
  language,
  highlightWinners,
}) => {
  const t = getT(language);
  const maxScore = Math.max(
    winMode === 'score' ? targetScore : Math.max(3, ...players.map((p) => p.score)),
    1
  );
  const topScore = Math.max(...players.map((p) => p.score));

  // Show clean intermediate track grid lines
  const gridLines = Math.min(maxScore, 6);

  return (
    <div className="theme-surface flex-1 min-h-0 flex flex-col rounded-3xl bg-white dark:bg-[#151A22] border border-slate-200 dark:border-white/[0.08] p-3.5 shadow-sm dark:shadow-none">
      {/* Top Finish Banner Line */}
      <div className="shrink-0 flex items-center justify-between text-[10px] font-mono font-bold tracking-widest text-amber-600 dark:text-amber-400 pb-2 border-b border-dashed border-amber-500/40">
        <span className="flex items-center gap-1">
          <Flag className="w-3 h-3" />
          <span>{t.finishLabel}</span>
        </span>
        <span className="tabular-nums">{maxScore}</span>
      </div>

      {/* Vertical Racing Lanes */}
      <div className="relative flex-1 min-h-[150px] my-2 flex items-stretch gap-1.5 sm:gap-2">
        {/* Subtle horizontal step rungs */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col justify-between pointer-events-none"
        >
          {Array.from({ length: gridLines }).map((_, i) => (
            <div
              key={i}
              className="w-full h-px bg-slate-200/70 dark:bg-white/[0.05]"
            />
          ))}
        </div>

        {/* One Vertical Lane per Player */}
        {players.map((p) => {
          const ratio = Math.min(1, p.score / maxScore);
          const isLeader = p.score === topScore && topScore > 0;

          return (
            <div
              key={p.id}
              className="relative flex-1 min-w-0 flex flex-col items-center justify-end"
            >
              {/* Soft vertical guide track */}
              <div className="absolute inset-y-1 w-2 rounded-full bg-slate-100 dark:bg-white/[0.04] overflow-hidden">
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: ratio }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-0 inset-x-0 h-full origin-bottom rounded-full opacity-55"
                  style={{ backgroundColor: p.color }}
                />
              </div>

              {/* Moving Colored Player Token Cube */}
              <div className="relative w-full h-full">
                <motion.div
                  initial={false}
                  animate={{
                    bottom: `calc(${ratio * 100}% - ${ratio * 34}px)`,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 22,
                  }}
                  className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center"
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center text-base shadow-md transition-transform ${
                      highlightWinners && isLeader ? 'scale-110 ring-2 ring-amber-400' : ''
                    }`}
                    style={{
                      backgroundColor: p.color,
                      boxShadow: `0 6px 14px -4px ${p.color}88`,
                    }}
                  >
                    <span className="drop-shadow-xs">{p.avatar}</span>
                  </div>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Start Baseline + Compact Player Name & Score Strip */}
      <div className="shrink-0 pt-2 border-t border-slate-200 dark:border-white/[0.07]">
        <div className="flex items-stretch gap-1.5 sm:gap-2">
          {players.map((p) => {
            const isLeader = p.score === topScore && topScore > 0;
            return (
              <div key={p.id} className="flex-1 min-w-0 text-center">
                <div
                  className={`font-mono text-xs font-extrabold tabular-nums ${
                    isLeader
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {p.score}
                </div>
                <div className="text-[10px] font-semibold text-slate-600 dark:text-slate-400 truncate px-0.5 mt-0.5">
                  {p.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
