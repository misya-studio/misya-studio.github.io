import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Layers,
  Mail,
  MessageCircle,
  Settings2,
  X,
} from 'lucide-react';
import {
  APP_PAGE_DETAILS,
  getAppPagePath,
  hasCustomMascotPortrait,
  resolveAppImage,
  resolveAppMascot,
  STATUS_LABELS,
  THEME_STYLES,
} from '../data/portalDefaults';
import { PortalApp, PortalConfig } from '../types/portal';
import { BrandLogo } from './BrandLogo';

interface AppDetailPageProps {
  app: PortalApp;
  allApps: PortalApp[];
  config: PortalConfig;
  isAdmin: boolean;
  onGoHome: () => void;
  onSelectApp: (app: PortalApp) => void;
  onOpenAdmin: () => void;
  onOpenLegal: (mode: 'privacy' | 'terms') => void;
}

function SafeImage({
  src,
  alt,
  fallbackLabel,
  className = '',
}: {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 p-6 text-center bg-[#E6F5F6] text-[#243B4C] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-8 h-8 opacity-60" />
        <span className="font-display font-bold text-sm">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

const isExternalUrl = (url: string) => /^https?:\/\//i.test(url.trim());

export function AppDetailPage({
  app,
  allApps,
  config,
  isAdmin,
  onGoHome,
  onSelectApp,
  onOpenAdmin,
  onOpenLegal,
}: AppDetailPageProps) {
  const [showNotice, setShowNotice] = useState(false);

  const theme = THEME_STYLES[app.theme] || THEME_STYLES.sky;
  const trimmedUrl = app.targetUrl.trim();
  const isRunnable = app.status !== 'coming_soon' && trimmedUrl.length > 0;
  const isMascot = hasCustomMascotPortrait(app);
  const mascotSrc = resolveAppMascot(app);
  const detail = APP_PAGE_DETAILS[app.id];

  const publicApps = allApps.filter((a) => a.isPublic);
  const otherApps = publicApps.filter((a) => a.id !== app.id);

  const shortNavLabel = (item: PortalApp) => {
    if (item.id === 'app-dasar') return 'Fondasi';
    if (item.id === 'app-english') return 'Inggris';
    if (item.id === 'app-logika-karakter') return 'Nalar & Rasa';
    return item.title.replace(/^Rintik Lab:\s*/i, '');
  };

  const renderLaunchButton = (compact = false) => {
    const sizeClasses = compact ? 'px-4 py-2 text-sm rounded-xl' : 'px-6 py-3.5 text-base rounded-2xl';
    const baseClasses = `inline-flex items-center justify-center gap-2 ${sizeClasses} font-display font-bold btn-tactile cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${theme.ring}`;

    if (isRunnable) {
      return (
        <a
          href={trimmedUrl}
          target={app.openInNewTab && isExternalUrl(trimmedUrl) ? '_blank' : undefined}
          rel={app.openInNewTab && isExternalUrl(trimmedUrl) ? 'noopener noreferrer' : undefined}
          className={`${baseClasses} ${theme.buttonBg} ${theme.buttonHover} border-b-4 ${theme.buttonBorder} text-white`}
        >
          <span>{app.buttonLabel}</span>
          {app.openInNewTab && isExternalUrl(trimmedUrl) ? (
            <ArrowUpRight className={compact ? 'w-4 h-4' : 'w-5 h-5'} />
          ) : (
            <ArrowRight className={compact ? 'w-4 h-4' : 'w-5 h-5'} />
          )}
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => setShowNotice(true)}
        className={`${baseClasses} bg-white hover:bg-[#FFFBF0] border-2 ${theme.cardBorder} ${theme.text}`}
      >
        <Clock className={compact ? 'w-4 h-4' : 'w-5 h-5'} />
        <span>{app.status === 'coming_soon' ? 'Segera Hadir' : app.buttonLabel}</span>
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-[#EAF7F8] text-[#243B4C] flex flex-col">
      {/* Top Bar Contract: 3 zones */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b-2 border-[#D4ECEF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Kembali ke beranda Rintik Lab"
            className="whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5CB3] rounded-lg"
          >
            <BrandLogo size="md" />
          </button>

          <nav
            className="hidden md:flex items-center gap-6 text-sm font-bold text-[#4C6476]"
            aria-label="Pilih aplikasi Rintik Lab"
          >
            <button
              type="button"
              onClick={onGoHome}
              className="hover:text-[#243B4C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Beranda
            </button>
            {publicApps.map((item) => {
              const active = item.id === app.id;
              const itemTheme = THEME_STYLES[item.theme] || THEME_STYLES.sky;
              return (
                <a
                  key={item.id}
                  href={getAppPagePath(item)}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectApp(item);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`transition-colors whitespace-nowrap shrink-0 ${
                    active ? `${itemTheme.text} underline decoration-2 underline-offset-8` : 'hover:text-[#243B4C]'
                  }`}
                >
                  {shortNavLabel(item)}
                </a>
              );
            })}
            {isAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="hover:text-[#243B4C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Kelola Link
              </button>
            )}
          </nav>

          <div className="flex items-center shrink-0">{renderLaunchButton(true)}</div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Split themed to the selected mascot */}
        <section className="bg-storybook-sky border-b-2 border-[#D4ECEF]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-12 sm:pb-16">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4C6476] hover:text-[#243B4C] mb-6 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Semua Aplikasi Rintik Lab</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] gap-10 lg:gap-12 items-center">
              <div>
                <div className="text-xs sm:text-sm font-bold flex flex-wrap items-center gap-x-2 gap-y-1 mb-3">
                  <span className={theme.text}>{app.slotLabel}</span>
                  {app.ageLabel && (
                    <>
                      <span aria-hidden="true" className="text-[#9AB7C0]">
                        ·
                      </span>
                      <span className="text-[#4C6476]">{app.ageLabel}</span>
                    </>
                  )}
                  <span aria-hidden="true" className="text-[#9AB7C0]">
                    ·
                  </span>
                  <span className="text-[#4C6476]">{STATUS_LABELS[app.status]}</span>
                </div>

                <h1
                  className="font-display font-bold text-[#243B4C] tracking-tight leading-[1.1] text-balance"
                  style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.5rem)' }}
                >
                  {app.title}
                </h1>

                <p className={`mt-2 font-display font-bold text-lg sm:text-xl ${theme.text}`}>
                  {app.subtitle}
                </p>

                <p className="mt-4 text-base sm:text-lg text-[#435B6D] leading-relaxed max-w-xl">
                  {app.description}
                </p>

                {detail && (
                  <p className="mt-4 text-sm sm:text-base text-[#4C6476] leading-relaxed max-w-xl">
                    {detail.mascotIntro}
                  </p>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {renderLaunchButton(false)}
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={onOpenAdmin}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white hover:bg-[#FFFBF0] border-2 border-[#D4ECEF] text-[#243B4C] font-display font-bold text-sm cursor-pointer whitespace-nowrap shrink-0 transition-colors"
                    >
                      <Settings2 className={`w-4 h-4 ${theme.text}`} />
                      <span>Atur URL di Admin</span>
                    </button>
                  )}
                </div>

                <div className="mt-5 text-xs sm:text-sm font-semibold text-[#557082]">
                  {isRunnable
                    ? app.openInNewTab && isExternalUrl(trimmedUrl)
                      ? 'Siap dibuka — aplikasi terbuka di tab baru.'
                      : 'Siap dibuka langsung dari halaman ini.'
                    : app.status === 'coming_soon'
                    ? 'Halaman informasi sudah siap. Tautan aplikasi akan aktif begitu admin menambahkannya.'
                    : 'Menunggu URL aplikasi diatur melalui menu Admin.'}
                </div>
              </div>

              <div
                className={`rounded-[2rem] border-2 ${theme.cardBorder} ${theme.mascotBg} overflow-hidden p-4 sm:p-6 flex flex-col items-center justify-center`}
              >
                <SafeImage
                  src={mascotSrc}
                  alt={`Maskot ${app.title} — ${app.subtitle}`}
                  fallbackLabel={app.title}
                  className={
                    isMascot
                      ? 'w-full max-w-[360px] h-auto object-contain rounded-2xl mx-auto'
                      : 'w-full aspect-[4/3] object-cover rounded-2xl'
                  }
                />
              </div>
            </div>
          </div>
        </section>

        {/* Highlights + Learning Modules */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-14">
          {detail ? (
            <>
              <div className="max-w-2xl">
                <div className={`text-xs font-bold mb-2 ${theme.text}`}>
                  Isi &amp; Kegiatan Belajar
                </div>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#243B4C] tracking-tight text-balance">
                  {detail.headline}
                </h2>
              </div>

              <div
                className={`grid grid-cols-1 gap-6 ${
                  detail.modules.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
                }`}
              >
                {detail.modules.map((mod) => (
                  <article
                    key={mod.id}
                    className="bg-white border-2 border-[#D4ECEF] rounded-3xl overflow-hidden flex flex-col"
                  >
                    {mod.image ? (
                      <div className={`aspect-[16/10] ${mod.bgClass} overflow-hidden`}>
                        <SafeImage
                          src={mod.image}
                          alt={mod.imageAlt || mod.title}
                          fallbackLabel={mod.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        className={`aspect-[16/10] ${mod.bgClass} flex items-center justify-center px-6`}
                      >
                        <span
                          className={`font-display font-bold tracking-tight ${mod.labelClass}`}
                          style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)' }}
                        >
                          {mod.glyph}
                        </span>
                      </div>
                    )}

                    <div className="p-6 flex-1 flex flex-col gap-3">
                      <div className={`text-xs font-bold ${mod.labelClass}`}>{mod.label}</div>
                      <h3 className="font-display font-bold text-xl text-[#243B4C]">
                        {mod.title}
                      </h3>
                      <p className="text-sm text-[#4C6476] leading-relaxed">{mod.description}</p>
                      <ul className="mt-auto pt-3 space-y-1.5 text-sm text-[#243B4C] border-t border-[#E6F2F4]">
                        {mod.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <span aria-hidden="true" className={`${mod.labelClass} font-bold`}>
                              •
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>

              {/* Simple 3-step Learning Flow */}
              <div className="bg-[#FFFBF0] border-2 border-[#F1E2BC] rounded-3xl p-6 sm:p-10">
                <div className="text-xs font-bold text-[#9A6300] mb-2">Cara Bermain &amp; Belajar</div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#243B4C] mb-8">
                  Tiga langkah sederhana setiap sesi belajar
                </h2>
                <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                  {detail.learningFlow.map((item) => (
                    <div key={item.step} className="space-y-2">
                      <dt className={`font-display font-bold text-2xl tabular-nums ${theme.text}`}>
                        {item.step}
                      </dt>
                      <dd>
                        <h3 className="font-display font-bold text-lg text-[#243B4C]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#4C6476] leading-relaxed">{item.body}</p>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </>
          ) : (
            /* Custom admin-added app fallback view */
            <div className="bg-white border-2 border-[#D4ECEF] rounded-3xl p-6 sm:p-8 space-y-5 max-w-3xl">
              <div className={`text-xs font-bold ${theme.text}`}>Ringkasan Aplikasi</div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#243B4C]">
                Yang dipelajari di {app.title}
              </h2>
              {app.highlights.length > 0 ? (
                <ul className="space-y-2.5 text-base text-[#243B4C]">
                  {app.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span aria-hidden="true" className={`${theme.text} font-bold`}>
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#4C6476] leading-relaxed">{app.description}</p>
              )}
              <div className="pt-4 border-t border-[#E6F2F4]">
                <SafeImage
                  src={resolveAppImage(app)}
                  alt={app.title}
                  fallbackLabel={app.title}
                  className="w-full max-w-lg rounded-2xl object-cover"
                />
              </div>
            </div>
          )}
        </section>

        {/* Explore the other apps */}
        {otherApps.length > 0 && (
          <section className="bg-white border-t-2 border-[#D4ECEF] py-14 sm:py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
                <div>
                  <div className="text-xs font-bold text-[#2E5CB3] mb-1">
                    Keluarga Rintik Lab Lainnya
                  </div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#243B4C]">
                    Jelajahi aplikasi lainnya
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onGoHome}
                  className="text-sm font-bold text-[#2E5CB3] hover:text-[#243B4C] cursor-pointer self-start sm:self-auto"
                >
                  Kembali ke Beranda →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {otherApps.map((other) => {
                  const otherTheme = THEME_STYLES[other.theme] || THEME_STYLES.sky;
                  const otherMascot = hasCustomMascotPortrait(other);
                  return (
                    <a
                      key={other.id}
                      href={getAppPagePath(other)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectApp(other);
                      }}
                      className={`group rounded-3xl border-2 ${otherTheme.cardBorder} ${otherTheme.softBg} p-5 flex flex-col sm:flex-row items-center gap-5 transition-colors hover:bg-white`}
                    >
                      <div className="w-28 sm:w-32 shrink-0 rounded-2xl overflow-hidden bg-[#E6F5F6] p-1.5">
                        <SafeImage
                          src={resolveAppMascot(other)}
                          alt={other.title}
                          fallbackLabel={other.title}
                          className={
                            otherMascot
                              ? 'w-full h-auto object-contain rounded-xl'
                              : 'w-full aspect-square object-cover rounded-xl'
                          }
                        />
                      </div>
                      <div className="min-w-0 flex-1 text-center sm:text-left">
                        <div className={`text-xs font-bold ${otherTheme.text}`}>
                          {other.slotLabel} · {STATUS_LABELS[other.status]}
                        </div>
                        <h3 className="mt-1 font-display font-bold text-xl text-[#243B4C]">
                          {other.title}
                        </h3>
                        <p className="mt-0.5 text-sm text-[#4C6476] line-clamp-2">
                          {other.subtitle}
                        </p>
                        <span
                          className={`mt-3 inline-flex items-center gap-1.5 text-sm font-bold ${otherTheme.text}`}
                        >
                          <span>Lihat Halaman</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#FFFBF0] border-t-2 border-[#EDE1C2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <BrandLogo size="sm" />
              <span className="text-xs sm:text-sm text-[#4C6476]">{config.footerNote}</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-bold text-[#4C6476]">
              {config.whatsappUrl && (
                <a
                  href={config.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#243B4C] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              )}
              {config.contactEmail && (
                <a
                  href={`mailto:${config.contactEmail}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#243B4C] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Email
                </a>
              )}
              {config.instagramUrl && (
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#243B4C] transition-colors"
                >
                  Instagram
                </a>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-[#ECE1C4] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5B7282]">
            <span>© {new Date().getFullYear()} Rintik Lab. Hak cipta dilindungi.</span>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-[#243B4C] cursor-pointer"
              >
                Kebijakan Privasi
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-[#243B4C] cursor-pointer"
              >
                Syarat &amp; Ketentuan
              </button>
              {isAdmin && (
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-1 font-bold hover:text-[#243B4C] cursor-pointer"
                >
                  <Settings2 className="w-3.5 h-3.5" />
                  Kelola Link
                </button>
              )}
            </div>
          </div>
        </div>
      </footer>

      {/* Friendly Notice Modal when target URL is not configured yet */}
      {showNotice && (
        <div className="fixed inset-0 z-50 bg-[#1B3040]/45 flex items-center justify-center p-4">
          <div className="bg-white border-2 border-[#D4ECEF] rounded-3xl p-6 max-w-md w-full space-y-4 animate-pop-in">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className={`text-xs font-bold ${theme.text}`}>
                  {app.slotLabel} · {STATUS_LABELS[app.status]}
                </div>
                <h3 className="mt-1 font-display font-bold text-xl text-[#243B4C]">
                  {app.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowNotice(false)}
                aria-label="Tutup"
                className="w-8 h-8 rounded-full bg-[#EAF7F8] hover:bg-[#D4ECEF] flex items-center justify-center text-[#243B4C] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#4C6476] leading-relaxed">
              {app.status === 'coming_soon'
                ? `${app.title} sedang disiapkan. Begitu tautan aplikasi ditambahkan lewat menu Admin, tombol buka di halaman ini akan langsung aktif.`
                : `Tautan menuju ${app.title} belum diatur di menu Admin.`}
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setShowNotice(false);
                    onOpenAdmin();
                  }}
                  className="px-4 py-2 rounded-xl bg-[#FFFBF0] hover:bg-[#F7EDD0] border-2 border-[#EDE1C2] text-[#243B4C] font-display font-bold text-xs cursor-pointer"
                >
                  Atur URL di Admin
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowNotice(false)}
                className={`px-5 py-2 rounded-xl ${theme.buttonBg} ${theme.buttonHover} border-b-4 ${theme.buttonBorder} text-white font-display font-bold text-xs btn-tactile cursor-pointer`}
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
