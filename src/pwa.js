let deferredPrompt = null;
let swRegistration = null;

export function registerPWA({ onNeedRefresh, onOfflineReady, onInstallReady } = {}) {
  if (!('serviceWorker' in navigator)) return;

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    if (onInstallReady) onInstallReady(true);
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    if (onInstallReady) onInstallReady(false);
  });

  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js');
      swRegistration = registration;

      if (navigator.onLine && onOfflineReady) {
        onOfflineReady(true);
      }

      if (registration.waiting && onNeedRefresh) {
        onNeedRefresh(true);
      }

      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        if (!newWorker) return;

        newWorker.addEventListener('statechange', () => {
          if (
            newWorker.state === 'installed' &&
            navigator.serviceWorker.controller
          ) {
            if (onNeedRefresh) onNeedRefresh(true);
          }
        });
      });

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.location.reload();
      });
    } catch (error) {
      console.error('PWA service worker register failed:', error);
    }
  });
}

export async function triggerSWUpdate() {
  if (!swRegistration || !swRegistration.waiting) return false;
  swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
  return true;
}

export async function triggerInstallPrompt() {
  if (!deferredPrompt) return false;
  deferredPrompt.prompt();
  const result = await deferredPrompt.userChoice;
  deferredPrompt = null;
  return result?.outcome === 'accepted';
}

export function isIOS() {
  const ua = window.navigator.userAgent;
  const platform = window.navigator.platform;
  const maxTouchPoints = window.navigator.maxTouchPoints || 0;

  return (
    /iPhone|iPad|iPod/i.test(ua) ||
    (platform === 'MacIntel' && maxTouchPoints > 1)
  );
}

export function isSafariBrowser() {
  const ua = window.navigator.userAgent;
  return /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
}

export function isInStandaloneMode() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

export function shouldShowIOSInstallGuide() {
  return isIOS() && isSafariBrowser() && !isInStandaloneMode();
}