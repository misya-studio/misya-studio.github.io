const DEFAULT_VIEWPORT = 'width=device-width, initial-scale=1.0';
const LOCKED_VIEWPORT =
  'width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no';

export function isInstalledPWA(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  if (nav.standalone === true) return true;
  if (typeof window.matchMedia === 'function') {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches
    );
  }
  return false;
}

function setViewportContent(content: string): void {
  const meta = document.querySelector('meta[name="viewport"]');
  if (meta) {
    meta.setAttribute('content', content);
  }
}

/**
 * Prevents accidental pinch-zoom, double-tap zoom, and input auto-zoom
 * strictly when running as an installed PWA on phone/tablet/desktop.
 * Normal browser tabs keep standard zoom behavior for accessibility.
 */
export function initInstalledZoomLock(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  let active = false;
  let lastTouchEnd = 0;
  let touchStartX = 0;
  let touchStartY = 0;
  let touchMoved = false;

  const preventGesture = (e: Event) => {
    e.preventDefault();
  };

  const handleTouchStart = (e: TouchEvent) => {
    if (e.touches.length === 1) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchMoved = false;
    } else {
      touchMoved = true;
      lastTouchEnd = 0;
    }
  };

  const preventPinchMove = (e: TouchEvent) => {
    if (e.touches.length > 1) {
      touchMoved = true;
      lastTouchEnd = 0;
      e.preventDefault();
      return;
    }
    if (!touchMoved && e.touches.length === 1) {
      const dx = Math.abs(e.touches[0].clientX - touchStartX);
      const dy = Math.abs(e.touches[0].clientY - touchStartY);
      if (dx > 8 || dy > 8) {
        touchMoved = true;
      }
    }
  };

  const preventDoubleTapZoom = (e: TouchEvent) => {
    if (touchMoved || e.touches.length > 0) {
      lastTouchEnd = 0;
      return;
    }
    const now = Date.now();
    const dt = now - lastTouchEnd;
    lastTouchEnd = now;
    if (dt > 0 && dt <= 300) {
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('button, a, input, select, textarea, label, [role="button"]')
      );
      if (!isInteractive) {
        e.preventDefault();
      }
    }
  };

  const preventCtrlWheelZoom = (e: WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
    }
  };

  const preventKeyboardZoom = (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '=' || e.key === '0')) {
      e.preventDefault();
    }
  };

  const applyLock = (shouldLock: boolean) => {
    if (shouldLock === active) return;
    active = shouldLock;

    if (shouldLock) {
      document.documentElement.classList.add('is-standalone-pwa');
      setViewportContent(LOCKED_VIEWPORT);
      document.addEventListener('gesturestart', preventGesture, { passive: false });
      document.addEventListener('gesturechange', preventGesture, { passive: false });
      document.addEventListener('gestureend', preventGesture, { passive: false });
      document.addEventListener('touchstart', handleTouchStart, { passive: true });
      document.addEventListener('touchmove', preventPinchMove, { passive: false });
      document.addEventListener('touchend', preventDoubleTapZoom, { passive: false });
      document.addEventListener('wheel', preventCtrlWheelZoom, { passive: false });
      document.addEventListener('keydown', preventKeyboardZoom);
    } else {
      document.documentElement.classList.remove('is-standalone-pwa');
      setViewportContent(DEFAULT_VIEWPORT);
      document.removeEventListener('gesturestart', preventGesture);
      document.removeEventListener('gesturechange', preventGesture);
      document.removeEventListener('gestureend', preventGesture);
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', preventPinchMove);
      document.removeEventListener('touchend', preventDoubleTapZoom);
      document.removeEventListener('wheel', preventCtrlWheelZoom);
      document.removeEventListener('keydown', preventKeyboardZoom);
    }
  };

  applyLock(isInstalledPWA());

  if (typeof window.matchMedia === 'function') {
    const mq = window.matchMedia('(display-mode: standalone)');
    const onChange = () => applyLock(isInstalledPWA());
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
    }
  }
}
