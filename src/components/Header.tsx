import React from 'react';
import { Settings } from 'lucide-react';
import { AppLogo } from './AppLogo';
import type { Language } from '../types/game';
import { getT } from '../i18n/translations';

interface HeaderProps {
  language: Language;
  onLogoClick: () => void;
  onToggleLanguage: () => void;
  onOpenSettings: () => void;
  canExit: boolean;
}

/**
 * Minimalist Header:
 * ONLY:
 * 1. App Logo (triggers Exit confirmation modal when outside home)
 * 2. Language toggle button (RU / EN)
 * 3. Settings button (contains Theme, Rules, Wake Lock, Sound, Haptics, History, PWA Reinstall)
 */
export const Header: React.FC<HeaderProps> = ({
  language,
  onLogoClick,
  onToggleLanguage,
  onOpenSettings,
  canExit,
}) => {
  const t = getT(language);

  return (
    <header
      className="theme-surface shrink-0 w-full flex items-center justify-between gap-3 px-4 sm:px-6 pb-2.5 border-b border-slate-200/80 dark:border-white/[0.06] bg-[#F4F6F9]/90 dark:bg-[#0C0F14]/90 backdrop-blur-md"
      style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
    >
      {/* Left: Logo button (Exit modal trigger) */}
      <button
        type="button"
        onClick={onLogoClick}
        aria-label={canExit ? t.exitModalTitle : t.appName}
        className="flex items-center gap-2.5 min-h-[44px] pr-2 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 active:scale-[0.98] transition-transform"
      >
        <AppLogo size="sm" />
        <span className="font-display text-[15px] sm:text-base font-bold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap truncate max-w-[190px] sm:max-w-none">
          {t.appName}
        </span>
      </button>

      {/* Right: Language switch + Settings */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onToggleLanguage}
          aria-label="Switch language"
          className="theme-surface min-h-[44px] min-w-[44px] px-3 rounded-xl bg-white dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.09] text-xs font-bold tracking-wider text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.1] active:scale-[0.96] transition whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 shadow-xs dark:shadow-none"
        >
          {language.toUpperCase()}
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label={t.settingsTitle}
          className="theme-surface min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.09] text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.1] active:scale-[0.96] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 shadow-xs dark:shadow-none"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
