import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { AuthProvider } from './contexts/AuthContext.tsx';
import { initInstalledZoomLock } from './utils/lockInstalledZoom.ts';
import './index.css';

// Register service worker immediately so Android & iPhone recognize the app as installable
registerSW({ immediate: true });

// Prevent accidental pinch/double-tap zoom when launched as an installed app
initInstalledZoomLock();

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <AuthProvider>
      <App />
    </AuthProvider>
  </ErrorBoundary>
);
