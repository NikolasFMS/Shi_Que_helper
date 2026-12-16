import { useEffect, useState, useRef } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

/**
 * Unique cache identifier matching `vite.config.ts` Workbox `cacheId`.
 * Used to guarantee reinstall/refresh NEVER touches caches of other
 * GitHub Pages apps hosted on the same domain (`user.github.io/other-app`).
 */
export const APP_CACHE_ID = 'smart-or-dumb-pwa';

let bypassBeforeUnloadGuard = false;

export function isReloadGuardBypassed(): boolean {
  return bypassBeforeUnloadGuard;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(standalone);

    const ua = window.navigator.userAgent.toLowerCase();
    const iosDevice =
      /iphone|ipad|ipod/.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    setIsIOS(iosDevice);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const install = async (): Promise<boolean> => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    install,
  };
}

export function useOnlineStatus(): boolean {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return isOnline;
}

interface WakeLockSentinelLike {
  released: boolean;
  release: () => Promise<void>;
}

/**
 * Screen Wake Lock hook — keeps the phone display awake during active play
 * and automatically re-acquires when returning from background/lock screen.
 */
export function useWakeLock(enabled: boolean) {
  const sentinelRef = useRef<WakeLockSentinelLike | null>(null);
  const [supported] = useState(
    () => typeof navigator !== 'undefined' && 'wakeLock' in navigator
  );
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!supported) return;
    let cancelled = false;

    const acquire = async () => {
      if (!enabled || cancelled || document.visibilityState !== 'visible') return;
      try {
        const nav = navigator as unknown as {
          wakeLock: { request: (type: 'screen') => Promise<WakeLockSentinelLike> };
        };
        sentinelRef.current = await nav.wakeLock.request('screen');
        setActive(true);
      } catch {
        setActive(false);
      }
    };

    const release = async () => {
      try {
        if (sentinelRef.current && !sentinelRef.current.released) {
          await sentinelRef.current.release();
        }
      } catch {
        // Ignore
      } finally {
        sentinelRef.current = null;
        setActive(false);
      }
    };

    if (enabled) {
      void acquire();
    } else {
      void release();
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && enabled) {
        void acquire();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisibilityChange);
      void release();
    };
  }, [enabled, supported]);

  return { supported, active };
}

/**
 * Safe App Reinstall / Cache Refresh scoped EXCLUSIVELY to THIS app's path.
 * - Preserves 100% of localStorage saves (active game, players, history, settings)
 * - NEVER clears caches of other GitHub Pages apps on the same origin
 * - NEVER unregisters Service Workers belonging to other GitHub Pages subpaths
 */
export async function safeReinstallApp(flushBeforeReload: () => void): Promise<void> {
  // 1. Explicitly flush latest React state to namespaced localStorage
  flushBeforeReload();

  // 2. Determine THIS app's exact scope URL (e.g. https://user.github.io/smart-or-dumb/)
  const appScopeUrl = new URL('./', window.location.href).href;
  const appScopePath = new URL('./', window.location.href).pathname;

  // 3. Unregister ONLY service workers whose scope matches this app's path
  if ('serviceWorker' in navigator) {
    try {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(
        registrations
          .filter((reg) => {
            const regPath = new URL(reg.scope).pathname;
            return reg.scope === appScopeUrl || regPath === appScopePath;
          })
          .map((reg) => reg.unregister())
      );
    } catch {
      // Ignore SW errors
    }
  }

  // 4. Delete ONLY caches created by THIS app (`smart-or-dumb-pwa*`)
  if ('caches' in window) {
    try {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter((name) => {
            if (name.startsWith(APP_CACHE_ID)) return true;
            // Workbox precache names embed cacheId or the exact app scope path
            if (name.includes(APP_CACHE_ID)) return true;
            if (appScopePath !== '/' && name.includes(appScopePath)) return true;
            return false;
          })
          .map((name) => caches.delete(name))
      );
    } catch {
      // Ignore cache API errors
    }
  }

  // 5. Bypass the accidental-reload confirmation guard and reload cleanly
  bypassBeforeUnloadGuard = true;
  window.location.reload();
}
