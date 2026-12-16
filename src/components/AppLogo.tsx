import React, { useState } from 'react';
import emblemUrl from '../assets/images/app_icon_emblem_1797443346845.jpg';

interface AppLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-9 h-9 rounded-xl',
  md: 'w-14 h-14 rounded-2xl',
  lg: 'w-28 h-28 sm:w-32 sm:h-32 rounded-[28px]',
} as const;

export const AppLogo: React.FC<AppLogoProps> = ({ size = 'sm', className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#0C0F14] border border-slate-900/10 dark:border-white/10 shrink-0 shadow-lg shadow-slate-900/15 dark:shadow-black/40 ${SIZE_MAP[size]} ${className}`}
    >
      {!imgFailed ? (
        <img
          src={emblemUrl}
          alt="Умный или Тупой?"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover select-none pointer-events-none"
          draggable={false}
        />
      ) : (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#0C0F14" />
          <path d="M47 22 L28 32 L22 50 L30 68 L47 72 Z" fill="#10B981" />
          <path d="M53 22 C66 20 76 30 74 44 L82 54 L66 64 L53 76 Z" fill="#F59E0B" />
        </svg>
      )}
    </div>
  );
};
