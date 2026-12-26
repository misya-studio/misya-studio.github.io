import { useCallback, useEffect, useState } from 'react';
import { LegalModal } from './components/LegalModal';
import { MasterLandingPage } from './components/MasterLandingPage';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PortalAdminPanel } from './components/PortalAdminPanel';
import { useAuth } from './contexts/AuthContext';
import { DEFAULT_PORTAL_APPS, DEFAULT_PORTAL_CONFIG } from './data/portalDefaults';
import { PortalApp, PortalConfig } from './types/portal';
import { fetchPortalConfig, fetchPublicPortalApps } from './utils/portalStore';

type PortalRoute = 'landing' | 'admin';

function detectRoute(): PortalRoute {
  if (typeof window === 'undefined') return 'landing';
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (path === '/admin' || window.location.hash === '#/admin') return 'admin';
  return 'landing';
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
    const onPopState = () => setRoute(detectRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((next: PortalRoute) => {
    const targetPath = next === 'admin' ? '/admin' : '/';
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <OfflineIndicator />

      {route === 'admin' ? (
        <PortalAdminPanel
          onBack={() => navigateTo('landing')}
          onDataChanged={loadPortalData}
          onOpenLegal={(mode) => setLegalMode(mode)}
        />
      ) : (
        <MasterLandingPage
          apps={apps}
          config={config}
          isAdmin={isAdmin}
          onOpenAdmin={() => navigateTo('admin')}
          onOpenLegal={(mode) => setLegalMode(mode)}
        />
      )}

      {legalMode && (
        <LegalModal mode={legalMode} onClose={() => setLegalMode(null)} />
      )}
    </>
  );
}
