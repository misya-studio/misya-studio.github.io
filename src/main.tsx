import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { AuthProvider } from './contexts/AuthContext.tsx';
import { initInstalledZoomLock } from './utils/lockInstalledZoom.ts';
import './index.css';

// Unregister any previously installed root-scoped Service Worker so sibling
// GitHub Pages apps (e.g. rintiklab.my.id/Pokemon/) are never intercepted.
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  navigator.serviceWorker
    .getRegistrations()
    .then((regs) => {
      regs.forEach((reg) => {
        if (reg.scope === `${window.location.origin}/` || reg.scope === window.location.origin) {
          reg.unregister().catch(() => {});
        }
      });
    })
    .catch(() => {});

  if ('caches' in window) {
    caches
      .keys()
      .then((keys) => {
        keys.forEach((key) => {
          if (key.includes('workbox') || key.includes('precache') || key.includes('google-fonts') || key.includes('gstatic-fonts')) {
            caches.delete(key).catch(() => {});
          }
        });
      })
      .catch(() => {});
  }
}

// Prevent accidental pinch/double-tap zoom when launched as an installed app
initInstalledZoomLock();

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <AuthProvider>
      <App />
    </AuthProvider>
  </ErrorBoundary>
);
