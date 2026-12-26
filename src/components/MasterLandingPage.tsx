import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Clock,
  Layers,
  Mail,
  MessageCircle,
  Settings2,
  X,
} from 'lucide-react';
import {
  PORTAL_IMAGES,
  resolveAppImage,
  STATUS_LABELS,
  THEME_STYLES,
} from '../data/portalDefaults';
import { PortalApp, PortalConfig } from '../types/portal';
import { BrandLogo } from './BrandLogo';

interface MasterLandingPageProps {
  apps: PortalApp[];
  config: PortalConfig;
  isAdmin: boolean;
  onOpenAdmin: () => void;
  onOpenLegal: (mode: 'privacy' | 'terms') => void;
}

interface CardImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}

function CardImage({ src, alt, fallbackLabel, className = '' }: CardImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 p-6 text-center bg-sky-50 text-sky-700 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-8 h-8 opacity-75" />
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

const PRINCIPLES = [
  {
    num: '01',
    title: 'Terpisah sesuai fokus belajar',
    body: 'Setiap aplikasi dirancang ringan dan rapi untuk satu tujuan utama—berhitung-membaca-iqro, bahasa Inggris, atau logika dan emosi—agar anak tidak bingung memilih menu.',
  },
  {
    num: '02',
    title: 'Bertahap dari usia dini hingga SD awal',
    body: 'Materi disusun selangkah demi selangkah dengan tingkat kesulitan yang ramah untuk anak PAUD, TK A, TK B, sampai kelas awal sekolah dasar.',
  },
  {
    num: '03',
    title: 'Bebas iklan dan aman bagi anak',
    body: 'Seluruh ruang belajar dibuat tenang tanpa iklan pop-up, tanpa tampilan bising, dan dengan tombol sentuh besar yang nyaman di tangan anak.',
  },
  {
    num: '04',
    title: 'Satu pintu yang selalu terbarui',
    body: 'Orang tua cukup menyimpan alamat Rintik Lab ini. Begitu aplikasi baru dirilis atau alamat diperbarui, tombol akses langsung mengarah ke versi terbaru.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Apakah semua aplikasi Rintik Lab berada di halaman ini?',
    a: 'Ya. Halaman ini adalah portal utama Rintik Lab yang menghubungkan setiap aplikasi belajar dalam satu tempat. Anda tinggal memilih aplikasi yang ingin dibuka dari daftar di atas.',
  },
  {
    q: 'Mengapa materinya dipisah menjadi beberapa aplikasi?',
    a: 'Pemisahan membuat setiap aplikasi terasa lebih fokus, cepat dimuat di HP maupun tablet, dan memudahkan orang tua membuka materi tertentu sesuai kebutuhan belajar anak hari itu.',
  },
  {
    q: 'Bagaimana dengan aplikasi yang masih berstatus Segera Hadir?',
    a: 'Aplikasi yang bertanda Segera Hadir sedang dalam tahap pengembangan. Begitu siap digunakan, tombol di halaman ini akan otomatis aktif dan mengarah langsung ke aplikasi tersebut.',
  },
  {
    q: 'Perangkat apa saja yang dapat digunakan?',
    a: 'Seluruh aplikasi Rintik Lab dirancang untuk berjalan nyaman melalui browser di ponsel Android, iPhone, tablet/iPad, maupun laptop tanpa perlu unduhan yang berat.',
  },
];

export function MasterLandingPage({
  apps,
  config,
  isAdmin,
  onOpenAdmin,
  onOpenLegal,
}: MasterLandingPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [noticeApp, setNoticeApp] = useState<PortalApp | null>(null);

  const publicApps = apps.filter((a) => a.isPublic);
  const featuredApp = publicApps[0] ?? null;
  const secondaryApps = publicApps.slice(1);
  const liveCount = publicApps.filter(
    (a) => a.status === 'live' && a.targetUrl.trim().length > 0
  ).length;

  const isExternalUrl = (url: string) => /^https?:\/\//i.test(url.trim());

  const renderAppAction = (app: PortalApp, fullWidth = false) => {
    const theme = THEME_STYLES[app.theme] || THEME_STYLES.sky;
    const trimmedUrl = app.targetUrl.trim();
    const isRunnable = app.status !== 'coming_soon' && trimmedUrl.length > 0;
    const baseClass = `inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-display font-bold text-sm btn-tactile cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${theme.ring} ${
      fullWidth ? 'w-full sm:w-auto' : ''
    }`;

    if (isRunnable) {
      return (
        <a
          href={trimmedUrl}
          target={app.openInNewTab && isExternalUrl(trimmedUrl) ? '_blank' : undefined}
          rel={app.openInNewTab && isExternalUrl(trimmedUrl) ? 'noopener noreferrer' : undefined}
          className={`${baseClass} ${theme.buttonBg} ${theme.buttonHover} border-b-4 ${theme.buttonBorder} text-white`}
        >
          <span>{app.buttonLabel}</span>
          {app.openInNewTab && isExternalUrl(trimmedUrl) ? (
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          ) : (
            <ArrowRight className="w-4 h-4 shrink-0" />
          )}
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => setNoticeApp(app)}
        className={`${baseClass} bg-white hover:bg-slate-50 border border-slate-200 text-slate-700`}
      >
        <Clock className="w-4 h-4 shrink-0 text-slate-400" />
        <span>
          {app.status === 'coming_soon' ? 'Segera Hadir' : app.buttonLabel}
        </span>
      </button>
    );
  };

  const heroCtaUrl = config.heroCtaUrl.trim() || '#aplikasi';
  const heroIsExternal = isExternalUrl(heroCtaUrl);

  return (
    <div className="min-h-screen bg-[#F6F9FC] text-slate-800 flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#beranda"
            aria-label="Rintik Lab"
            className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-md"
          >
            <BrandLogo size="md" />
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600"
            aria-label="Navigasi utama"
          >
            <a
              href="#aplikasi"
              className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0"
            >
              Aplikasi
            </a>
            <a
              href="#keunggulan"
              className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0"
            >
              Keunggulan
            </a>
            <a
              href="#pertanyaan"
              className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0"
            >
              Pertanyaan
            </a>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isAdmin ? 'Kelola Link' : 'Admin'}
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={heroCtaUrl}
              target={heroIsExternal ? '_blank' : undefined}
              rel={heroIsExternal ? 'noopener noreferrer' : undefined}
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 border-b-4 border-sky-800 text-white font-display font-bold text-sm btn-tactile whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              {config.heroCtaLabel}
            </a>
          </div>
        </div>
      </header>

      <main id="beranda" className="flex-1">
        {/* Hero Split */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] gap-10 lg:gap-12 items-stretch">
            <div className="flex flex-col justify-center">
              <div className="text-xs sm:text-sm font-semibold text-sky-700 mb-4 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>Matematika &amp; Membaca</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Iqro</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Bahasa Inggris</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Logika &amp; Emosi</span>
              </div>

              <h1
                className="font-display font-bold text-slate-900 tracking-tight leading-[1.12] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.5rem)' }}
              >
                Satu portal untuk seluruh aplikasi belajar anak Rintik Lab.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Pilih ruang belajar sesuai kebutuhan si kecil hari ini—mulai dari berhitung,
                membaca, dan mengaji, bahasa Inggris dasar, hingga permainan pola logika dan kartu
                emosi harian.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#aplikasi"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-500 border-b-4 border-sky-800 text-white font-display font-bold text-base btn-tactile whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
                >
                  <span>Lihat Daftar Aplikasi</span>
                  <ArrowRight className="w-5 h-5" />
                </a>

                <a
                  href="#keunggulan"
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-display font-bold text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  Cara Kerja Ekosistem
                </a>
              </div>

              <div className="mt-6 text-xs sm:text-sm text-slate-500 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>Tanpa iklan</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Dirancang untuk layar sentuh</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>HP, tablet, dan laptop</span>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-white min-h-[260px] sm:min-h-[340px]">
              <CardImage
                src={PORTAL_IMAGES.hero}
                alt="Anak Indonesia belajar berhitung, membaca, dan bermain kartu edukasi di ruang belajar terang"
                fallbackLabel="Rintik Lab — Ekosistem Belajar Anak"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </section>

        {/* Full-Width 4-Column Summary Strip */}
        <section className="bg-white border-y border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8">
            <div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tabular-nums">
                {publicApps.length} Aplikasi
              </div>
              <div className="mt-1 text-sm text-slate-500">
                Terbagi rapi menurut bidang belajar anak
              </div>
            </div>
            <div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tabular-nums">
                {liveCount > 0 ? `${liveCount} Aktif` : 'Bertahap'}
              </div>
              <div className="mt-1 text-sm text-slate-500">
                {liveCount > 0
                  ? 'Siap dibuka langsung lewat tombol aplikasi'
                  : 'Tautan aktif diperbarui berkala oleh admin'}
              </div>
            </div>
            <div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tabular-nums">
                3–8 Tahun
              </div>
              <div className="mt-1 text-sm text-slate-500">
                Menemani tahap PAUD, TK A, TK B, hingga SD 1
              </div>
            </div>
            <div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
                Bebas Iklan
              </div>
              <div className="mt-1 text-sm text-slate-500">
                Tampilan tenang dan ramah untuk waktu belajar harian
              </div>
            </div>
          </div>
        </section>

        {/* Asymmetric App Ecosystem Section */}
        <section id="aplikasi" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-sky-700 mb-2">
                Ekosistem Rintik Lab
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight text-balance">
                Pilih aplikasi belajar yang ingin dibuka.
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Setiap tombol langsung terhubung ke aplikasi masing-masing. Tautan aplikasi dikelola
                terpusat agar Anda selalu mendapatkan alamat terbaru.
              </p>
            </div>
            {isAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer self-start md:self-auto whitespace-nowrap shrink-0"
              >
                <Settings2 className="w-4 h-4 text-sky-600" />
                Atur Link Aplikasi
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Lead Featured Card (App 1) */}
            {featuredApp && (
              <article className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] items-stretch">
                <div className="bg-sky-50 min-h-[240px] md:min-h-[340px] overflow-hidden relative">
                  <CardImage
                    src={resolveAppImage(featuredApp)}
                    alt={`${featuredApp.title} — ${featuredApp.subtitle}`}
                    fallbackLabel={featuredApp.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="text-xs font-semibold text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className={THEME_STYLES[featuredApp.theme]?.text || 'text-sky-700'}>
                        {featuredApp.slotLabel}
                      </span>
                      {featuredApp.ageLabel && (
                        <>
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <span>{featuredApp.ageLabel}</span>
                        </>
                      )}
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span>{STATUS_LABELS[featuredApp.status]}</span>
                    </div>

                    <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-slate-900">
                      {featuredApp.title}
                    </h3>
                    <div className="mt-1 text-sm font-semibold text-slate-600">
                      {featuredApp.subtitle}
                    </div>

                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {featuredApp.description}
                    </p>

                    {featuredApp.highlights.length > 0 && (
                      <ul className="mt-5 space-y-2 text-sm text-slate-700">
                        {featuredApp.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="text-sky-600 font-bold leading-5 shrink-0"
                            >
                              •
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-slate-500">
                      {featuredApp.status === 'coming_soon'
                        ? 'Sedang disiapkan'
                        : featuredApp.targetUrl.trim()
                        ? 'Tautan siap dibuka'
                        : 'Menunggu tautan dari admin'}
                    </span>
                    {renderAppAction(featuredApp)}
                  </div>
                </div>
              </article>
            )}

            {/* Secondary Apps (App 2, App 3, and any additional apps) */}
            {secondaryApps.map((app) => {
              const theme = THEME_STYLES[app.theme] || THEME_STYLES.sky;
              const isDualLogicCard = app.imageKey === 'logic' && !app.customImageUrl;

              return (
                <article
                  key={app.id}
                  className="bg-white border border-slate-200 rounded-3xl overflow-hidden flex flex-col"
                >
                  {isDualLogicCard ? (
                    <div className="aspect-[4/3] grid grid-cols-2 gap-0.5 bg-white overflow-hidden">
                      <CardImage
                        src={PORTAL_IMAGES.logic}
                        alt="Ilustrasi mainan logika pola, tangram, dan balok urutan spasial"
                        fallbackLabel="Logic & Spatial"
                        className="w-full h-full object-cover"
                      />
                      <CardImage
                        src={PORTAL_IMAGES.emotion}
                        alt="Ilustrasi kartu rutinitas harian dan pengenalan emosi anak"
                        fallbackLabel="Daily Life & Emotion"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className={`aspect-[4/3] ${theme.softBg} overflow-hidden`}>
                      <CardImage
                        src={resolveAppImage(app)}
                        alt={`${app.title} — ${app.subtitle}`}
                        fallbackLabel={app.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                    <div>
                      <div className="text-xs font-semibold text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className={theme.text}>{app.slotLabel}</span>
                        {app.ageLabel && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                            <span>{app.ageLabel}</span>
                          </>
                        )}
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span>{STATUS_LABELS[app.status]}</span>
                      </div>

                      <h3 className="mt-2 font-display font-bold text-xl sm:text-2xl text-slate-900">
                        {app.title}
                      </h3>
                      <div className="mt-1 text-sm font-semibold text-slate-600">
                        {app.subtitle}
                      </div>

                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {app.description}
                      </p>

                      {app.highlights.length > 0 && (
                        <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
                          {app.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className={`${theme.text} font-bold leading-5 shrink-0`}
                              >
                                •
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-slate-500">
                        {app.status === 'coming_soon'
                          ? 'Sedang disiapkan'
                          : app.targetUrl.trim()
                          ? 'Tautan siap dibuka'
                          : 'Menunggu tautan dari admin'}
                      </span>
                      {renderAppAction(app)}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Principles / Why Rintik Lab */}
        <section id="keunggulan" className="bg-white border-y border-slate-200 py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-10 lg:gap-16 items-start">
            <div>
              <div className="text-xs font-semibold text-sky-700 mb-2">
                Prinsip Perancangan
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight text-balance">
                Sederhana untuk anak, tenang untuk orang tua.
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-md">
                Semua aplikasi di bawah Rintik Lab berbagi standar yang sama: bahasa ramah, visual
                jernih, dan alur bermain yang tetap terasa edukatif.
              </p>

              <div className="mt-8 w-24 h-24 rounded-2xl overflow-hidden border border-slate-200 bg-sky-50">
                <CardImage
                  src={PORTAL_IMAGES.mascot}
                  alt="Maskot ceria Rintik Lab"
                  fallbackLabel="Rintik Lab"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 border-t border-slate-200 pt-8 lg:border-t-0 lg:pt-0">
              {PRINCIPLES.map((item) => (
                <div key={item.num} className="space-y-2 border-b border-slate-200 pb-6">
                  <dt className="font-display font-bold text-sm text-sky-700 tabular-nums">
                    {item.num}.
                  </dt>
                  <dd>
                    <h3 className="font-display font-bold text-lg text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {item.body}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="pertanyaan" className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="text-center mb-10">
            <div className="text-xs font-semibold text-sky-700 mb-2">Tanya Jawab</div>
            <h2 className="font-display font-bold text-3xl text-slate-900 tracking-tight">
              Informasi seputar portal Rintik Lab
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {FAQ_ITEMS.map((item, idx) => {
              const expanded = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(expanded ? null : idx)}
                    aria-expanded={expanded}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-display font-bold text-base sm:text-lg text-slate-900 group-hover:text-sky-700 transition-colors">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        expanded ? 'rotate-180 text-sky-600' : ''
                      }`}
                    />
                  </button>
                  {expanded && (
                    <p className="pb-5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <BrandLogo size="sm" />
              <span className="text-xs sm:text-sm text-slate-500">
                {config.footerNote}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-slate-600">
              {config.whatsappUrl && (
                <a
                  href={config.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-sky-700 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              )}
              {config.contactEmail && (
                <a
                  href={`mailto:${config.contactEmail}`}
                  className="inline-flex items-center gap-1.5 hover:text-sky-700 transition-colors"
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
                  className="hover:text-sky-700 transition-colors"
                >
                  Instagram
                </a>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <span>© {new Date().getFullYear()} Rintik Lab. Hak cipta dilindungi.</span>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-slate-800 cursor-pointer"
              >
                Kebijakan Privasi
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-slate-800 cursor-pointer"
              >
                Syarat &amp; Ketentuan
              </button>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1 text-slate-500 hover:text-sky-700 font-semibold cursor-pointer"
              >
                <Settings2 className="w-3.5 h-3.5" />
                Kelola Link
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Friendly Notice Modal when an app is coming soon or link isn't set yet */}
      {noticeApp && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-md w-full space-y-4 animate-pop-in">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-sky-700">
                  {noticeApp.slotLabel} · {STATUS_LABELS[noticeApp.status]}
                </div>
                <h3 className="mt-1 font-display font-bold text-xl text-slate-900">
                  {noticeApp.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setNoticeApp(null)}
                aria-label="Tutup"
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              {noticeApp.status === 'coming_soon'
                ? `${noticeApp.title} (${noticeApp.subtitle}) sedang kami siapkan agar nyaman dipakai anak. Pantau terus halaman utama ini untuk mengaksesnya saat sudah rilis.`
                : `Tautan menuju ${noticeApp.title} belum diatur oleh pengelola.`}
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setNoticeApp(null);
                    onOpenAdmin();
                  }}
                  className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-display font-bold text-xs cursor-pointer"
                >
                  Atur Link di Admin
                </button>
              )}
              <button
                type="button"
                onClick={() => setNoticeApp(null)}
                className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 border-b-4 border-sky-800 text-white font-display font-bold text-xs btn-tactile cursor-pointer"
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
