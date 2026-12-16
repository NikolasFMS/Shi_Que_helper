import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface ConfirmModalProps {
  open: boolean;
  title: string;
  body: string;
  confirmLabel: string;
  cancelLabel: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  title,
  body,
  confirmLabel,
  cancelLabel,
  danger = false,
  onConfirm,
  onCancel,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onCancel}
            className="absolute inset-0 bg-slate-950/50 dark:bg-black/75 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="theme-surface relative z-10 w-full max-w-sm rounded-3xl bg-white dark:bg-[#151A22] border border-slate-200 dark:border-white/10 p-6 shadow-2xl"
          >
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50 leading-snug text-balance">
              {title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {body}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="min-h-[48px] rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-4 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-white/10 active:scale-[0.98] transition"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className={`min-h-[48px] rounded-xl px-4 text-sm font-semibold active:scale-[0.98] transition ${
                  danger
                    ? 'bg-rose-600 dark:bg-rose-500 text-white hover:bg-rose-500 dark:hover:bg-rose-400'
                    : 'bg-slate-900 dark:bg-slate-100 text-white dark:text-[#0C0F14] hover:bg-slate-800 dark:hover:bg-white'
                }`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
