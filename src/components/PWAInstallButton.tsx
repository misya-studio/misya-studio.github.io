import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  MoreVertical,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'default' | 'sidebar' | 'row' | 'hero' | 'banner';
  onDismissBanner?: () => void;
}

type GuidePlatform = 'android' | 'ios';

export function PWAInstallButton({
  variant = 'default',
  onDismissBanner,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, isIOSSafari, isInAppBrowser, install } =
    usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [guideTab, setGuideTab] = useState<GuidePlatform>('android');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setGuideTab(isIOS ? 'ios' : 'android');
  }, [isIOS]);

  // Automatically hide when already running as an installed PWA
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) return;
    }
    setGuideTab(isIOS ? 'ios' : 'android');
    setShowGuide(true);
  };

  const handleCopyLink = async () => {
    const url = typeof window !== 'undefined' ? window.location.origin : '';
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors in restricted iframes
    }
  };

  const trigger =
    variant === 'banner' ? (
      <div className="bg-sky-50 border border-sky-200 rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/pwa-192x192.png"
            alt="Ikon Rintik Lab"
            className="w-9 h-9 rounded-xl shrink-0 border border-sky-200 bg-white"
          />
          <div className="min-w-0">
            <div className="font-display font-bold text-xs sm:text-sm text-slate-900 truncate">
              Pasang Rintik Lab di HP
            </div>
            <div className="text-[11px] text-slate-600 truncate">
              Akses cepat layar penuh untuk Android &amp; iPhone
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleClick}
            className="px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 border-b-2 border-sky-700 text-white font-display font-bold text-xs cursor-pointer whitespace-nowrap"
          >
            {isInstallable ? 'Install' : 'Cara Pasang'}
          </button>
          {onDismissBanner && (
            <button
              type="button"
              onClick={onDismissBanner}
              aria-label="Sembunyikan saran install"
              className="w-7 h-7 rounded-lg hover:bg-sky-100 text-slate-400 hover:text-slate-600 flex items-center justify-center cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    ) : variant === 'hero' ? (
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 font-display font-bold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Smartphone className="w-4 h-4 shrink-0" />
        <span>Install di Android / iPhone</span>
      </button>
    ) : (
      <button
        type="button"
        onClick={handleClick}
        className={
          variant === 'sidebar'
            ? 'w-full flex items-center gap-2 px-3 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-xs font-bold text-sky-700 transition-colors cursor-pointer whitespace-nowrap'
            : variant === 'row'
            ? 'w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sm font-semibold text-sky-800 cursor-pointer transition-colors'
            : 'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-sky-200 text-sky-700 font-display font-bold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0'
        }
      >
        <span className="inline-flex items-center gap-2">
          <Download className="w-4 h-4 shrink-0" />
          <span>{variant === 'row' ? 'Install ke Layar Utama' : 'Install Aplikasi'}</span>
        </span>
        {variant === 'row' && (
          <span className="text-[11px] font-bold text-sky-600">Pasang</span>
        )}
      </button>
    );

  return (
    <>
      {trigger}

      {showGuide && (
        <div className="fixed inset-0 z-[80] bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 max-w-sm w-full space-y-4 animate-pop-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/pwa-192x192.png"
                  alt="Ikon Rintik Lab"
                  className="w-11 h-11 rounded-2xl border border-slate-200 shrink-0"
                />
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900 leading-tight">
                    Pasang Rintik Lab di HP
                  </h3>
                  <p className="text-xs text-slate-500">
                    Muncul seperti aplikasi di layar utama
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Tutup"
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isInAppBrowser && (
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3 flex items-start gap-2 text-xs text-amber-900 leading-relaxed">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  Terdeteksi dibuka dari aplikasi lain (seperti Instagram / Facebook / TikTok). Ketuk menu lalu pilih <strong>Buka di Chrome</strong> (Android) atau <strong>Buka di Safari</strong> (iPhone) dulu agar bisa di-install.
                </span>
              </div>
            )}

            {/* Platform Switcher */}
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setGuideTab('android')}
                className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                  guideTab === 'android'
                    ? 'bg-white text-sky-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-800'
                }`}
              >
                Android
              </button>
              <button
                type="button"
                onClick={() => setGuideTab('ios')}
                className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                  guideTab === 'ios'
                    ? 'bg-white text-sky-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-800'
                }`}
              >
                iPhone / iPad
              </button>
            </div>

            {guideTab === 'ios' ? (
              <div className="space-y-2.5">
                {isIOS && !isIOSSafari && (
                  <div className="rounded-xl bg-sky-50 border border-sky-200 px-3 py-2 text-[11px] text-sky-900 leading-relaxed">
                    Untuk hasil paling mulus di iPhone/iPad, buka link ini menggunakan browser <strong>Safari</strong>.
                  </div>
                )}
                <ol className="space-y-2.5 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-2xl p-4">
                  <li className="flex items-start gap-2.5">
                    <span className="font-display font-bold text-sky-700 shrink-0">1.</span>
                    <span>
                      Buka Rintik Lab di <strong>Safari</strong>, lalu ketuk ikon{' '}
                      <strong className="inline-flex items-center gap-1">
                        Bagikan <Share className="w-3.5 h-3.5" />
                      </strong>{' '}
                      di bagian bawah layar.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-display font-bold text-sky-700 shrink-0">2.</span>
                    <span>
                      Gulir ke bawah lalu pilih <strong>Tambahkan ke Layar Utama</strong> (Add to Home Screen).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-display font-bold text-sky-700 shrink-0">3.</span>
                    <span>
                      Ketuk <strong>Tambah</strong>. Ikon Rintik Lab langsung muncul di layar utama iPhone / iPad.
                    </span>
                  </li>
                </ol>
              </div>
            ) : (
              <ol className="space-y-2.5 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-2xl p-4">
                <li className="flex items-start gap-2.5">
                  <span className="font-display font-bold text-sky-700 shrink-0">1.</span>
                  <span>
                    Buka Rintik Lab di <strong>Google Chrome</strong>, lalu ketuk menu{' '}
                    <strong className="inline-flex items-center gap-0.5">
                      titik tiga <MoreVertical className="w-3.5 h-3.5" />
                    </strong>{' '}
                    di pojok kanan atas.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-display font-bold text-sky-700 shrink-0">2.</span>
                  <span>
                    Pilih <strong>Install aplikasi</strong> atau <strong>Tambahkan ke layar utama</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-display font-bold text-sky-700 shrink-0">3.</span>
                  <span>
                    Ketuk <strong>Install</strong>. Ikon Rintik Lab langsung siap dibuka seperti aplikasi Android biasa.
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={handleCopyLink}
              className="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Link berhasil disalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Link untuk Dibuka di Chrome / Safari</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 border-b-4 border-sky-700 text-white font-display font-bold text-sm btn-tactile cursor-pointer"
            >
              Oke, Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
}
