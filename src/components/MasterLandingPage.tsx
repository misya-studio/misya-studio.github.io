import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Layers,
  Mail,
  MessageCircle,
  Settings2,
} from 'lucide-react';
import {
  getAppPagePath,
  hasCustomMascotPortrait,
  PORTAL_IMAGES,
  resolveAppMascot,
  STATUS_LABELS,
  THEME_STYLES,
} from '../data/portalDefaults';
import { PortalApp, PortalConfig } from '../types/portal';
import { BrandLogo } from './BrandLogo';

interface MasterLandingPageProps {
  apps: PortalApp[];
  config: PortalConfig;
  isAdmin: boolean;
  onSelectApp: (app: PortalApp) => void;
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

const PRINCIPLES = [
  {
    num: '01',
    color: 'text-[#CC4E1D]',
    title: 'Terpisah sesuai fokus belajar',
    body: 'Setiap aplikasi dirancang ringan dan rapi untuk satu tujuan utama—berhitung-membaca-iqro, bahasa Inggris, atau logika dan emosi—agar anak tidak bingung memilih menu.',
  },
  {
    num: '02',
    color: 'text-[#2E5CB3]',
    title: 'Bertahap dari usia dini hingga SD awal',
    body: 'Materi disusun selangkah demi selangkah dengan tingkat kesulitan yang ramah untuk anak PAUD, TK A, TK B, sampai kelas awal sekolah dasar.',
  },
  {
    num: '03',
    color: 'text-[#2F7D3E]',
    title: 'Bebas iklan dan aman bagi anak',
    body: 'Seluruh ruang belajar dibuat tenang tanpa iklan pop-up, tanpa tampilan bising, dan dengan tombol sentuh besar yang nyaman di tangan anak.',
  },
  {
    num: '04',
    color: 'text-[#9A6300]',
    title: 'Satu pintu yang selalu terbarui',
    body: 'Orang tua cukup menyimpan alamat Rintik Lab ini. Begitu aplikasi baru dirilis atau alamat diperbarui, tombol akses langsung mengarah ke versi terbaru.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Apakah semua aplikasi Rintik Lab berada di halaman ini?',
    a: 'Ya. Halaman ini adalah portal utama Rintik Lab yang menghubungkan setiap aplikasi belajar dalam satu tempat. Anda tinggal memilih aplikasi atau membuka halaman detail masing-masing maskot.',
  },
  {
    q: 'Mengapa materinya dipisah menjadi beberapa aplikasi?',
    a: 'Pemisahan membuat setiap aplikasi terasa lebih fokus, cepat dimuat di HP maupun tablet, dan memudahkan orang tua membuka materi tertentu sesuai kebutuhan belajar anak hari itu.',
  },
  {
    q: 'Bagaimana dengan aplikasi yang masih berstatus Segera Hadir?',
    a: 'Halaman informasi setiap aplikasi sudah tersedia agar Anda bisa melihat gambaran materinya. Begitu URL aplikasi siap dan diaktifkan lewat admin, tombol langsung mengarah ke aplikasi tersebut.',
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
  onSelectApp,
  onOpenAdmin,
  onOpenLegal,
}: MasterLandingPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const publicApps = apps.filter((a) => a.isPublic);
  const liveCount = publicApps.filter(
    (a) => a.status === 'live' && a.targetUrl.trim().length > 0
  ).length;

  const isExternalUrl = (url: string) => /^https?:\/\//i.test(url.trim());

  const heroCtaUrl = config.heroCtaUrl.trim() || '#aplikasi';
  const heroIsExternal = isExternalUrl(heroCtaUrl);

  return (
    <div className="min-h-screen bg-[#EAF7F8] text-[#243B4C] flex flex-col">
      {/* Top Bar Contract: 3 zones */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b-2 border-[#D4ECEF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#beranda"
            aria-label="Rintik Lab"
            className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5CB3] rounded-md"
          >
            <BrandLogo size="md" />
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-bold text-[#4C6476]"
            aria-label="Navigasi utama"
          >
            <a
              href="#aplikasi"
              className="hover:text-[#CC4E1D] transition-colors whitespace-nowrap shrink-0"
            >
              Aplikasi
            </a>
            <a
              href="#keunggulan"
              className="hover:text-[#2E5CB3] transition-colors whitespace-nowrap shrink-0"
            >
              Keunggulan
            </a>
            <a
              href="#pertanyaan"
              className="hover:text-[#2F7D3E] transition-colors whitespace-nowrap shrink-0"
            >
              Pertanyaan
            </a>
            {isAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="hover:text-[#243B4C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Kelola Link
              </button>
            )}
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={heroCtaUrl}
              target={heroIsExternal ? '_blank' : undefined}
              rel={heroIsExternal ? 'noopener noreferrer' : undefined}
              className="px-4 py-2 rounded-xl bg-[#2E5CB3] hover:bg-[#254A94] border-b-4 border-[#1C3873] text-white font-display font-bold text-sm btn-tactile whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E5CB3] focus-visible:ring-offset-2"
            >
              {config.heroCtaLabel}
            </a>
          </div>
        </div>
      </header>

      <main id="beranda" className="flex-1">
        {/* Hero Split featuring the Rintik Lab Mascot Family */}
        <section className="bg-storybook-sky">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-12 sm:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] gap-8 lg:gap-12 items-center">
              <div className="flex flex-col justify-center">
                <div className="text-xs sm:text-sm font-bold mb-4 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-[#B84316]">Fondasi</span>
                  <span aria-hidden="true" className="text-[#9AB7C0]">
                    ·
                  </span>
                  <span className="text-[#27519E]">Inggris</span>
                  <span aria-hidden="true" className="text-[#9AB7C0]">
                    ·
                  </span>
                  <span className="text-[#2A7238]">Nalar &amp; Rasa</span>
                </div>

                <h1
                  className="font-display font-bold text-[#243B4C] tracking-tight leading-[1.1] text-balance"
                  style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.6rem)' }}
                >
                  Belajar ceria bersama tiga sahabat{' '}
                  <span className="text-[#CC4E1D]">Rintik Lab</span>.
                </h1>

                <p className="mt-5 text-base sm:text-lg text-[#435B6D] leading-relaxed max-w-xl">
                  Pilih dunia belajar sesuai minat si kecil hari ini—berhitung, membaca &amp; Iqro,
                  bahasa Inggris dasar, hingga teka-teki pola logika dan kartu emosi harian.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#aplikasi"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#CC4E1D] hover:bg-[#B84316] border-b-4 border-[#92320E] text-white font-display font-bold text-base btn-tactile whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CC4E1D] focus-visible:ring-offset-2"
                  >
                    <span>Pilih Aplikasi</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>

                  <a
                    href="#keunggulan"
                    className="inline-flex items-center justify-center px-5 py-3.5 rounded-2xl bg-white hover:bg-[#FFFBF0] border-2 border-[#CDE7EB] text-[#243B4C] font-display font-bold text-sm transition-colors whitespace-nowrap shrink-0"
                  >
                    Mengapa Rintik Lab?
                  </a>
                </div>

                <div className="mt-6 text-xs sm:text-sm font-semibold text-[#557082] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span>Ramah anak usia 3–8 tahun</span>
                  <span aria-hidden="true" className="text-[#9AB7C0]">
                    ·
                  </span>
                  <span>Bebas iklan</span>
                  <span aria-hidden="true" className="text-[#9AB7C0]">
                    ·
                  </span>
                  <span>HP, tablet &amp; laptop</span>
                </div>
              </div>

              <div className="rounded-[2rem] overflow-hidden border-2 border-white bg-[#E6F5F6] shadow-[0_14px_40px_-20px_rgba(36,59,76,0.28)]">
                <CardImage
                  src={PORTAL_IMAGES.mascotFamily}
                  alt="Keluarga maskot Rintik Lab: Rintik Fondasi (Matematika, Membaca, Iqro), Rintik Inggris (bahasa Inggris), dan Rintik Nalar & Rasa (Logika, Pola, Spasial, Rutinitas Harian & Emosi)"
                  fallbackLabel="Keluarga Maskot Rintik Lab"
                  className="w-full h-auto block object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width 4-Column Summary Strip */}
        <section className="bg-white border-y-2 border-[#D4ECEF]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8">
            <div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-[#CC4E1D] tabular-nums">
                {publicApps.length} Dunia
              </div>
              <div className="mt-1 text-sm text-[#4C6476]">
                Aplikasi terpisah sesuai fokus belajar anak
              </div>
            </div>
            <div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-[#2E5CB3] tabular-nums">
                {liveCount > 0 ? `${liveCount} Aktif` : 'Bertahap'}
              </div>
              <div className="mt-1 text-sm text-[#4C6476]">
                {liveCount > 0
                  ? 'Siap dibuka langsung lewat portal ini'
                  : 'Halaman siap, URL diatur lewat menu admin'}
              </div>
            </div>
            <div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-[#2F7D3E] tabular-nums">
                3–8 Tahun
              </div>
              <div className="mt-1 text-sm text-[#4C6476]">
                Menemani PAUD, TK A, TK B, hingga SD 1
              </div>
            </div>
            <div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-[#9A6300]">
                Bebas Iklan
              </div>
              <div className="mt-1 text-sm text-[#4C6476]">
                Tampilan ceria, tenang, dan aman untuk anak
              </div>
            </div>
          </div>
        </section>

        {/* Colorful 3-Mascot App Cards Section */}
        <section id="aplikasi" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <div className="text-xs font-bold text-[#2E5CB3] mb-2">
                Ekosistem Rintik Lab
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#243B4C] tracking-tight text-balance">
                Kenalan dengan tiga aplikasi belajar kami.
              </h2>
              <p className="mt-3 text-base text-[#4C6476] leading-relaxed">
                Klik salah satu kartu untuk membuka halaman khusus aplikasinya, melihat daftar
                materi, atau langsung meluncur saat tautan sudah aktif.
              </p>
            </div>
            {isAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-[#FFFBF0] border-2 border-[#D4ECEF] text-xs font-bold text-[#243B4C] cursor-pointer self-start md:self-auto whitespace-nowrap shrink-0"
              >
                <Settings2 className="w-4 h-4 text-[#2E5CB3]" />
                Atur Link Aplikasi
              </button>
            )}
          </div>

          <div
            className={`grid grid-cols-1 gap-6 ${
              publicApps.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {publicApps.map((app) => {
              const theme = THEME_STYLES[app.theme] || THEME_STYLES.sky;
              const trimmedUrl = app.targetUrl.trim();
              const isRunnable = app.status !== 'coming_soon' && trimmedUrl.length > 0;
              const isMascot = hasCustomMascotPortrait(app);
              const pagePath = getAppPagePath(app);

              return (
                <article
                  key={app.id}
                  className={`bg-white border-2 ${theme.cardBorder} rounded-[2rem] overflow-hidden flex flex-col`}
                >
                  {/* Individual Mascot Portrait Area */}
                  <a
                    href={pagePath}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectApp(app);
                    }}
                    className={`block ${theme.mascotBg} p-4 sm:p-5 border-b-2 ${theme.cardBorder}`}
                  >
                    <CardImage
                      src={resolveAppMascot(app)}
                      alt={`${app.title} — ${app.subtitle}`}
                      fallbackLabel={app.title}
                      className={
                        isMascot
                          ? 'w-full max-h-[290px] h-auto object-contain mx-auto rounded-2xl'
                          : 'w-full aspect-[4/3] object-cover rounded-2xl'
                      }
                    />
                  </a>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                    <div>
                      <div className="text-xs font-bold text-[#557082] flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className={theme.text}>{app.slotLabel}</span>
                        {app.ageLabel && (
                          <>
                            <span aria-hidden="true" className="text-[#B4CDD4]">
                              ·
                            </span>
                            <span>{app.ageLabel}</span>
                          </>
                        )}
                        <span aria-hidden="true" className="text-[#B4CDD4]">
                          ·
                        </span>
                        <span>{STATUS_LABELS[app.status]}</span>
                      </div>

                      <h3 className="mt-2 font-display font-bold text-2xl text-[#243B4C]">
                        <a
                          href={pagePath}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectApp(app);
                          }}
                          className="hover:opacity-80 transition-opacity"
                        >
                          {app.title}
                        </a>
                      </h3>
                      <div className={`mt-1 text-sm font-bold ${theme.text}`}>
                        {app.subtitle}
                      </div>

                      <p className="mt-3 text-sm text-[#4C6476] leading-relaxed">
                        {app.description}
                      </p>

                      {app.highlights.length > 0 && (
                        <ul className="mt-4 space-y-1.5 text-sm text-[#243B4C]">
                          {app.highlights.slice(0, 3).map((item) => (
                            <li key={item} className="flex items-start gap-2">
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

                    <div className={`pt-4 border-t ${theme.cardBorder} flex flex-col gap-3`}>
                      {isRunnable ? (
                        <a
                          href={trimmedUrl}
                          target={
                            app.openInNewTab && isExternalUrl(trimmedUrl) ? '_blank' : undefined
                          }
                          rel={
                            app.openInNewTab && isExternalUrl(trimmedUrl)
                              ? 'noopener noreferrer'
                              : undefined
                          }
                          className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl ${theme.buttonBg} ${theme.buttonHover} border-b-4 ${theme.buttonBorder} text-white font-display font-bold text-sm btn-tactile whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${theme.ring}`}
                        >
                          <span>{app.buttonLabel}</span>
                          {app.openInNewTab && isExternalUrl(trimmedUrl) ? (
                            <ArrowUpRight className="w-4 h-4 shrink-0" />
                          ) : (
                            <ArrowRight className="w-4 h-4 shrink-0" />
                          )}
                        </a>
                      ) : (
                        <a
                          href={pagePath}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectApp(app);
                          }}
                          className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl ${theme.buttonBg} ${theme.buttonHover} border-b-4 ${theme.buttonBorder} text-white font-display font-bold text-sm btn-tactile whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${theme.ring}`}
                        >
                          <span>Buka Halaman {app.title.replace(/^Rintik Lab:\s*/i, '')}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </a>
                      )}

                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[#5B7282] font-medium">
                          {isRunnable
                            ? 'Tautan aktif'
                            : app.status === 'coming_soon'
                            ? 'Segera rilis'
                            : 'Menunggu URL admin'}
                        </span>
                        <a
                          href={pagePath}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectApp(app);
                          }}
                          className={`inline-flex items-center gap-1 font-bold ${theme.text} hover:underline underline-offset-4`}
                        >
                          <span>Lihat Detail</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Principles / Why Rintik Lab on warm cream surface */}
        <section
          id="keunggulan"
          className="bg-[#FFFBF0] border-y-2 border-[#EDE1C2] py-16 sm:py-20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-10 lg:gap-16 items-start">
            <div>
              <div className="text-xs font-bold text-[#9A6300] mb-2">
                Prinsip Perancangan
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#243B4C] tracking-tight text-balance">
                Seru untuk anak, tenang untuk orang tua.
              </h2>
              <p className="mt-3 text-base text-[#4C6476] leading-relaxed max-w-md">
                Semua aplikasi di bawah keluarga Rintik Lab berbagi standar yang sama: bahasa
                ramah, visual hangat, dan alur bermain yang tetap edukatif.
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 border-t-2 border-[#EDE1C2] pt-8 lg:border-t-0 lg:pt-0">
              {PRINCIPLES.map((item) => (
                <div key={item.num} className="space-y-2 border-b border-[#EDE1C2] pb-6">
                  <dt className={`font-display font-bold text-lg tabular-nums ${item.color}`}>
                    {item.num}.
                  </dt>
                  <dd>
                    <h3 className="font-display font-bold text-lg text-[#243B4C]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4C6476] leading-relaxed">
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
            <div className="text-xs font-bold text-[#2F7D3E] mb-2">Tanya Jawab</div>
            <h2 className="font-display font-bold text-3xl text-[#243B4C] tracking-tight">
              Informasi seputar portal Rintik Lab
            </h2>
          </div>

          <div className="bg-white border-2 border-[#D4ECEF] rounded-3xl px-6 divide-y divide-[#E4F1F3]">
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
                    <span className="font-display font-bold text-base sm:text-lg text-[#243B4C] group-hover:text-[#2E5CB3] transition-colors">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#6D8B99] shrink-0 transition-transform duration-200 ${
                        expanded ? 'rotate-180 text-[#2E5CB3]' : ''
                      }`}
                    />
                  </button>
                  {expanded && (
                    <p className="pb-5 text-sm sm:text-base text-[#4C6476] leading-relaxed max-w-2xl">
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
      <footer className="bg-white border-t-2 border-[#D4ECEF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <BrandLogo size="sm" />
              <span className="text-xs sm:text-sm text-[#4C6476]">
                {config.footerNote}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-bold text-[#4C6476]">
              {config.whatsappUrl && (
                <a
                  href={config.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#2F7D3E] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              )}
              {config.contactEmail && (
                <a
                  href={`mailto:${config.contactEmail}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#2E5CB3] transition-colors"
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
                  className="hover:text-[#CC4E1D] transition-colors"
                >
                  Instagram
                </a>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E4F1F3] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5B7282]">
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
                  className="inline-flex items-center gap-1 text-[#4C6476] hover:text-[#2E5CB3] font-bold cursor-pointer"
                >
                  <Settings2 className="w-3.5 h-3.5" />
                  Kelola Link
                </button>
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
