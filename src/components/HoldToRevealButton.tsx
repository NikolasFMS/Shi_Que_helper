import React, { useEffect, useRef, useState } from 'react';
import { Fingerprint } from 'lucide-react';
import { playSound, triggerHaptic } from '../utils/feedback';

interface HoldToRevealButtonProps {
  label: string;
  holdingLabel: string;
  onComplete: () => void;
  durationMs?: number;
  accent?: 'neutral' | 'emerald' | 'amber';
  soundEnabled: boolean;
  hapticsEnabled: boolean;
}

export const HoldToRevealButton: React.FC<HoldToRevealButtonProps> = ({
  label,
  holdingLabel,
  onComplete,
  durationMs = 680,
  accent = 'neutral',
  soundEnabled,
  hapticsEnabled,
}) => {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);

  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  const stopHolding = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    startTimeRef.current = null;
    setIsHolding(false);
    if (!completedRef.current) {
      setProgress(0);
    }
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const beginHolding = () => {
    if (completedRef.current || isHolding) return;
    setIsHolding(true);
    startTimeRef.current = performance.now();
    playSound('hold-start', soundEnabled);
    triggerHaptic('light', hapticsEnabled);

    const step = (now: number) => {
      if (startTimeRef.current === null) return;
      const elapsed = now - startTimeRef.current;
      const ratio = Math.min(1, elapsed / durationMs);
      setProgress(ratio);

      if (ratio >= 1) {
        completedRef.current = true;
        setIsHolding(false);
        playSound('hold-complete', soundEnabled);
        triggerHaptic('confirm', hapticsEnabled);
        onComplete();
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const fillBg =
    accent === 'emerald'
      ? 'bg-emerald-600 dark:bg-emerald-500'
      : accent === 'amber'
        ? 'bg-amber-500 dark:bg-amber-500'
        : 'bg-slate-900 dark:bg-slate-100';

  const activeText =
    progress > 0.45
      ? accent === 'neutral'
        ? 'text-white dark:text-[#0C0F14]'
        : 'text-white dark:text-[#0C0F14]'
      : 'text-slate-900 dark:text-slate-100';

  return (
    <button
      type="button"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        beginHolding();
      }}
      onPointerUp={stopHolding}
      onPointerCancel={stopHolding}
      onPointerLeave={stopHolding}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault();
          beginHolding();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          stopHolding();
        }
      }}
      style={{ touchAction: 'none' }}
      className={`theme-surface relative w-full min-h-[60px] rounded-2xl overflow-hidden border border-slate-300 dark:border-white/15 bg-white dark:bg-[#161B24] shadow-sm dark:shadow-none select-none transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
        isHolding
          ? 'scale-[0.985] border-slate-400 dark:border-white/30'
          : 'hover:border-slate-400 dark:hover:border-white/25'
      }`}
    >
      {/* Compositor-only progress fill */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 origin-left ${fillBg}`}
        style={{
          transform: `scaleX(${progress})`,
          transition: isHolding ? 'none' : 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      {/* Content */}
      <span
        className={`relative z-10 flex items-center justify-center gap-3 px-5 py-4 text-[15px] font-semibold tracking-tight transition-colors duration-150 ${activeText}`}
      >
        <Fingerprint
          className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
            isHolding ? 'scale-110' : ''
          }`}
        />
        <span className="truncate">{isHolding ? holdingLabel : label}</span>
      </span>
    </button>
  );
};
