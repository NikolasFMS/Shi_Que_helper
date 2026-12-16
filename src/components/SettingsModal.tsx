import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Vibrate,
  RefreshCw,
  Download,
  RotateCcw,
  Share,
  PlusSquare,
  Check,
  Smartphone,
} from 'lucide-react';
import type { AppSettings, HistoryEntry, ThemeMode } from '../types/game';
import { getT } from '../i18n/translations';
import { DECKS } from '../data/decks';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  wakeLockSupported: boolean;
  playedIds: string[];
  history: HistoryEntry[];
  onRequestResetHistory: () => void;
  onRequestReinstall: () => void;
  pwaInstall: {
    isInstallable: boolean;
    isInstalled: boolean;
    isIOS: boolean;
    install: () => Promise<boolean>;
  };
}

type SettingsTab = 'options' | 'rules' | 'history';

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  onClose,
  settings,
  onUpdateSettings,
  wakeLockSupported,
  playedIds,
  history,
  onRequestResetHistory,
  onRequestReinstall,
  pwaInstall,
}) => {
  const [tab, setTab] = useState<SettingsTab>('options');
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  const t = getT(settings.language);

  const totalQuestions = DECKS.reduce(
    (sum, d) => sum + d.questions[settings.language].length,
    0
  );

  const setTheme = (nextTheme: ThemeMode) => {
    if (settings.theme === nextTheme) return;
    onUpdateSettings({ theme: nextTheme });
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-5"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/50 dark:bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 36 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="theme-surface relative z-10 w-full sm:max-w-md max-h-[88dvh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#131820] border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden"
            style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
          >
            {/* Mobile grab bar */}
            <div className="sm:hidden flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-white/15" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 pt-3 pb-3">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                {t.settingsTitle}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.close}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Segmented Tab Bar */}
            <div className="px-5 pb-4">
              <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#0C0F14] border border-slate-200/80 dark:border-white/[0.06]">
                {(['options', 'rules', 'history'] as SettingsTab[]).map((key) => {
                  const label =
                    key === 'options'
                      ? t.tabGeneral
                      : key === 'rules'
                        ? t.tabRules
                        : t.tabHistory;
                  const active = tab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setTab(key);
                        setShowIOSGuide(false);
                      }}
                      className={`min-h-[40px] rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                        active
                          ? 'bg-white dark:bg-[#1D2430] text-slate-900 dark:text-slate-50 shadow-sm'
                          : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 pb-3 space-y-3">
              {tab === 'options' && (
                <>
                  {/* Animated Light / Dark Theme Selector */}
                  <div className="theme-surface rounded-2xl bg-slate-50 dark:bg-[#0C0F14] border border-slate-200/80 dark:border-white/[0.07] p-3.5">
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-slate-200/70 dark:bg-white/[0.05] flex items-center justify-center overflow-hidden">
                          <AnimatePresence mode="wait" initial={false}>
                            {settings.theme === 'dark' ? (
                              <motion.div
                                key="moon"
                                initial={{ rotate: -60, scale: 0.6, opacity: 0 }}
                                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                                exit={{ rotate: 60, scale: 0.6, opacity: 0 }}
                                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                              >
                                <Moon className="w-4 h-4 text-sky-400" />
                              </motion.div>
                            ) : (
                              <motion.div
                                key="sun"
                                initial={{ rotate: -60, scale: 0.6, opacity: 0 }}
                                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                                exit={{ rotate: 60, scale: 0.6, opacity: 0 }}
                                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                              >
                                <Sun className="w-4 h-4 text-amber-500" />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {t.themeLabel}
                        </span>
                      </div>
                    </div>

                    <div className="relative grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-white/[0.05]">
                      {(['light', 'dark'] as ThemeMode[]).map((mode) => {
                        const isActive = settings.theme === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setTheme(mode)}
                            className={`relative z-10 min-h-[42px] rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors ${
                              isActive
                                ? 'text-slate-900 dark:text-slate-50'
                                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                            }`}
                          >
                            {isActive && (
                              <motion.div
                                layoutId="theme-pill-indicator"
                                transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                                className="absolute inset-0 rounded-lg bg-white dark:bg-[#1D2430] shadow-sm -z-10"
                              />
                            )}
                            {mode === 'light' ? (
                              <Sun className="w-3.5 h-3.5 text-amber-500" />
                            ) : (
                              <Moon className="w-3.5 h-3.5 text-sky-400" />
                            )}
                            <span>{mode === 'light' ? t.themeLight : t.themeDark}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Wake Lock Toggle */}
                  <SettingToggleRow
                    icon={<Smartphone className="w-5 h-5 text-amber-500 dark:text-amber-400" />}
                    title={t.wakeLockLabel}
                    subtitle={
                      wakeLockSupported ? t.wakeLockDesc : t.wakeLockUnsupported
                    }
                    checked={settings.wakeLockEnabled && wakeLockSupported}
                    disabled={!wakeLockSupported}
                    onToggle={() =>
                      onUpdateSettings({ wakeLockEnabled: !settings.wakeLockEnabled })
                    }
                  />

                  {/* Sound Toggle */}
                  <SettingToggleRow
                    icon={
                      settings.soundEnabled ? (
                        <Volume2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <VolumeX className="w-5 h-5 text-slate-400 dark:text-slate-500" />
                      )
                    }
                    title={t.soundLabel}
                    subtitle={t.soundDesc}
                    checked={settings.soundEnabled}
                    onToggle={() =>
                      onUpdateSettings({ soundEnabled: !settings.soundEnabled })
                    }
                  />

                  {/* Haptics Toggle */}
                  <SettingToggleRow
                    icon={<Vibrate className="w-5 h-5 text-sky-600 dark:text-sky-400" />}
                    title={t.hapticsLabel}
                    subtitle={t.hapticsDesc}
                    checked={settings.hapticsEnabled}
                    onToggle={() =>
                      onUpdateSettings({ hapticsEnabled: !settings.hapticsEnabled })
                    }
                  />

                  <div className="h-px bg-slate-200 dark:bg-white/[0.06] my-2" />

                  {/* PWA Install Block */}
                  {!pwaInstall.isInstalled && (
                    <div className="theme-surface rounded-2xl bg-slate-50 dark:bg-[#0C0F14] border border-slate-200/80 dark:border-white/[0.07] p-4 space-y-3">
                      <div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {t.installSectionTitle}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                          {t.installSectionDesc}
                        </p>
                      </div>

                      {pwaInstall.isInstallable ? (
                        <button
                          type="button"
                          onClick={() => void pwaInstall.install()}
                          className="w-full min-h-[44px] rounded-xl bg-emerald-600/10 dark:bg-emerald-500/15 border border-emerald-600/30 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-emerald-600/15 dark:hover:bg-emerald-500/25 active:scale-[0.98] transition"
                        >
                          <Download className="w-4 h-4" />
                          <span>{t.installApp}</span>
                        </button>
                      ) : pwaInstall.isIOS ? (
                        <div className="space-y-2.5">
                          <button
                            type="button"
                            onClick={() => setShowIOSGuide((s) => !s)}
                            className="w-full min-h-[44px] rounded-xl bg-white dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-100 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-slate-100 dark:hover:bg-white/10 active:scale-[0.98] transition"
                          >
                            <Download className="w-4 h-4" />
                            <span>{t.iosInstallTitle}</span>
                          </button>
                          {showIOSGuide && (
                            <ol className="text-xs text-slate-600 dark:text-slate-300 space-y-2 pt-1 pl-1">
                              <li className="flex items-start gap-2">
                                <Share className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                                <span>{t.iosStep1}</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <PlusSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                                <span>{t.iosStep2}</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                                <span>{t.iosStep3}</span>
                              </li>
                            </ol>
                          )}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-500">
                          {t.iosStep1} / {t.iosStep2}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Safe Reinstall Block */}
                  <div className="theme-surface rounded-2xl bg-slate-50 dark:bg-[#0C0F14] border border-slate-200/80 dark:border-white/[0.07] p-4 space-y-3">
                    <div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {t.reinstallTitle}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        {t.reinstallDesc}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onRequestReinstall}
                      className="w-full min-h-[44px] rounded-xl bg-white dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-slate-100 dark:hover:bg-white/10 active:scale-[0.98] transition"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>{t.reinstallBtn}</span>
                    </button>
                  </div>
                </>
              )}

              {tab === 'rules' && (
                <div className="space-y-3">
                  <div className="theme-surface rounded-2xl bg-slate-50 dark:bg-[#0C0F14] border border-slate-200/80 dark:border-white/[0.07] p-4">
                    <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                      {t.rulesStep1Title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                      {t.rulesStep1Text}
                    </p>
                  </div>
                  <div className="theme-surface rounded-2xl bg-slate-50 dark:bg-[#0C0F14] border border-slate-200/80 dark:border-white/[0.07] p-4">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {t.rulesStep2Title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                      {t.rulesStep2Text}
                    </p>
                  </div>
                  <div className="theme-surface rounded-2xl bg-slate-50 dark:bg-[#0C0F14] border border-slate-200/80 dark:border-white/[0.07] p-4">
                    <h3 className="text-sm font-bold text-amber-700 dark:text-amber-400">
                      {t.rulesStep3Title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                      {t.rulesStep3Text}
                    </p>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 px-1 pt-1 leading-relaxed">
                    {t.rulesTip}
                  </p>
                </div>
              )}

              {tab === 'history' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1 tabular-nums">
                    <span>{t.playedQuestionsCount(playedIds.length, totalQuestions)}</span>
                  </div>

                  {history.length === 0 ? (
                    <div className="rounded-2xl bg-slate-50 dark:bg-[#0C0F14] border border-slate-200/80 dark:border-white/[0.06] p-5 text-center text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {t.noHistoryYet}
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-[38dvh] overflow-y-auto pr-1">
                      {history.map((item, i) => (
                        <div
                          key={`${item.questionId}-${item.timestamp}-${i}`}
                          className="rounded-xl bg-slate-50 dark:bg-[#0C0F14] border border-slate-200/80 dark:border-white/[0.06] p-3"
                        >
                          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1 tabular-nums">
                            <span>
                              {t.roundShort} {item.round} · {item.hostName}
                            </span>
                            {item.chosenScreen && (
                              <span
                                className={
                                  item.chosenScreen === 'smart'
                                    ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                                    : 'text-amber-600 dark:text-amber-400 font-semibold'
                                }
                              >
                                {item.chosenScreen === 'smart'
                                  ? t.smartTitle
                                  : t.dumbTitle}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-800 dark:text-slate-200 leading-snug">
                            {item.questionText}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {playedIds.length > 0 && (
                    <button
                      type="button"
                      onClick={onRequestResetHistory}
                      className="w-full min-h-[44px] rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-300 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-rose-500/15 dark:hover:bg-rose-500/20 active:scale-[0.98] transition"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{t.resetHistoryBtn}</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

interface SettingToggleRowProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  checked: boolean;
  disabled?: boolean;
  onToggle: () => void;
}

const SettingToggleRow: React.FC<SettingToggleRowProps> = ({
  icon,
  title,
  subtitle,
  checked,
  disabled = false,
  onToggle,
}) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onToggle}
    className={`theme-surface w-full flex items-center justify-between gap-3 rounded-2xl bg-slate-50 dark:bg-[#0C0F14] border border-slate-200/80 dark:border-white/[0.07] p-3.5 text-left transition ${
      disabled
        ? 'opacity-50 cursor-not-allowed'
        : 'hover:border-slate-300 dark:hover:border-white/15 active:scale-[0.99]'
    }`}
  >
    <div className="flex items-center gap-3 min-w-0">
      <div className="w-10 h-10 rounded-xl bg-slate-200/70 dark:bg-white/[0.04] flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
          {title}
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
          {subtitle}
        </div>
      </div>
    </div>
    <div
      aria-checked={checked}
      role="switch"
      className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
        checked ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-white/15'
      }`}
    >
      <div
        className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </div>
  </button>
);
