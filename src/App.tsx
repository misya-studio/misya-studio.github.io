import { useCallback, useEffect, useState } from 'react';
import { AppDetailPage } from './components/AppDetailPage';
import { LegalModal } from './components/LegalModal';
import { MasterLandingPage } from './components/MasterLandingPage';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PortalAdminPanel } from './components/PortalAdminPanel';
import { useAuth } from './contexts/AuthContext';
import {
  DEFAULT_PORTAL_APPS,
  DEFAULT_PORTAL_CONFIG,
  getAppPagePath,
  resolveAppIdFromPath,
} from './data/portalDefaults';
import { PortalApp, PortalConfig } from './types/portal';
import { fetchPortalConfig, fetchPublicPortalApps } from './utils/portalStore';

type PortalRoute =
  | { view: 'landing' }
  | { view: 'admin' }
  | { view: 'app-detail'; appId: string };

function detectRoute(): PortalRoute {
  if (typeof window === 'undefined') return { view: 'landing' };
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path === '/admin' || hash === '#admin' || hash === '#/admin') {
    return { view: 'admin' };
  }
  const appId = resolveAppIdFromPath(path, hash);
  if (appId) return { view: 'app-detail', appId };
  return { view: 'landing' };
}

export default function App() {
  const { isAdmin } = useAuth();
  const [route, setRoute] = useState<PortalRoute>(detectRoute);
  const [apps, setApps] = useState<PortalApp[]>(DEFAULT_PORTAL_APPS);
  const [config, setConfig] = useState<PortalConfig>(DEFAULT_PORTAL_CONFIG);
  const [legalMode, setLegalMode] = useState<'privacy' | 'terms' | null>(null);

  const loadPortalData = useCallback(async () => {
    const [appsResult, loadedConfig] = await Promise.all([
      fetchPublicPortalApps(),
      fetchPortalConfig(),
    ]);
    setApps(appsResult.apps);
    setConfig(loadedConfig);
  }, []);

  useEffect(() => {
    loadPortalData();
  }, [loadPortalData]);

  useEffect(() => {
    const syncRoute = () => setRoute(detectRoute());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const navigateToPath = useCallback((next: PortalRoute, targetPath: string) => {
    if (typeof window !== 'undefined') {
      const currentFull = `${window.location.pathname}${window.location.hash}`;
      if (currentFull !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoHome = useCallback(() => {
    navigateToPath({ view: 'landing' }, '/');
  }, [navigateToPath]);

  const handleOpenAdmin = useCallback(() => {
    navigateToPath({ view: 'admin' }, '/#admin');
  }, [navigateToPath]);

  const handleSelectApp = useCallback(
    (app: PortalApp) => {
      navigateToPath({ view: 'app-detail', appId: app.id }, getAppPagePath(app));
    },
    [navigateToPath]
  );

  const handlePreviewAppPath = useCallback(
    (appId: string, path: string) => {
      navigateToPath({ view: 'app-detail', appId }, path);
    },
    [navigateToPath]
  );

  const activeApp =
    route.view === 'app-detail'
      ? apps.find((a) => a.id === route.appId) ||
        DEFAULT_PORTAL_APPS.find((a) => a.id === route.appId) ||
        null
      : null;

  return (
    <>
      <OfflineIndicator />

      {route.view === 'admin' ? (
        <PortalAdminPanel
          onBack={handleGoHome}
          onPreviewApp={handlePreviewAppPath}
          onDataChanged={loadPortalData}
          onOpenLegal={(mode) => setLegalMode(mode)}
        />
      ) : route.view === 'app-detail' && activeApp ? (
        <AppDetailPage
          app={activeApp}
          allApps={apps}
          config={config}
          isAdmin={isAdmin}
          onGoHome={handleGoHome}
          onSelectApp={handleSelectApp}
          onOpenAdmin={handleOpenAdmin}
          onOpenLegal={(mode) => setLegalMode(mode)}
        />
      ) : (
        <MasterLandingPage
          apps={apps}
          config={config}
          isAdmin={isAdmin}
          onSelectApp={handleSelectApp}
          onOpenAdmin={handleOpenAdmin}
          onOpenLegal={(mode) => setLegalMode(mode)}
        />
      )}

      {legalMode && (
        <LegalModal mode={legalMode} onClose={() => setLegalMode(null)} />
      )}
    </>
  );
}
