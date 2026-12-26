import { PortalApp, PortalConfig, PortalImageKey, PortalTheme } from '../types/portal';

export const ADMIN_EMAILS = ['miqbalsyachjaya@gmail.com'] as const;

export const PORTAL_IMAGES = {
  hero: '/src/assets/images/hero_landing_kids_1798179810580.jpg',
  dasar: '/src/assets/images/track_tka_garden_1798129741985.jpg',
  english: '/src/assets/images/landing_reading_preview_1798179809760.jpg',
  logic: '/src/assets/images/app_logic_spatial_1798283166541.jpg',
  emotion: '/src/assets/images/app_emotion_daily_1798283167560.jpg',
  reading: '/src/assets/images/landing_reading_preview_1798179809760.jpg',
  iqro: '/src/assets/images/landing_iqro_preview_1798179810689.jpg',
  mascot: '/src/assets/images/mascot_koko_cheer_1798129739917.jpg',
} as const;

export const IMAGE_KEY_OPTIONS: { key: PortalImageKey; label: string }[] = [
  { key: 'dasar', label: 'Ilustrasi Matematika / Dasar' },
  { key: 'english', label: 'Ilustrasi Kartu & Buku (English)' },
  { key: 'logic', label: 'Ilustrasi Tangram & Pola (Logika)' },
  { key: 'emotion', label: 'Ilustrasi Kartu Emosi & Rutinitas' },
  { key: 'reading', label: 'Ilustrasi Membaca' },
  { key: 'iqro', label: 'Ilustrasi Iqro & Mengaji' },
  { key: 'custom', label: 'URL Gambar Kustom' },
];

export const THEME_OPTIONS: { key: PortalTheme; label: string }[] = [
  { key: 'sky', label: 'Biru Langit' },
  { key: 'indigo', label: 'Indigo' },
  { key: 'emerald', label: 'Hijau Zamrud' },
  { key: 'teal', label: 'Teal' },
  { key: 'amber', label: 'Kuning Hangat' },
  { key: 'rose', label: 'Mawar Lembut' },
];

export const THEME_STYLES: Record<
  PortalTheme,
  {
    text: string;
    softBg: string;
    border: string;
    buttonBg: string;
    buttonHover: string;
    buttonBorder: string;
    ring: string;
  }
> = {
  sky: {
    text: 'text-sky-700',
    softBg: 'bg-sky-50',
    border: 'border-sky-200',
    buttonBg: 'bg-sky-600',
    buttonHover: 'hover:bg-sky-500',
    buttonBorder: 'border-sky-800',
    ring: 'focus-visible:ring-sky-500',
  },
  indigo: {
    text: 'text-indigo-700',
    softBg: 'bg-indigo-50',
    border: 'border-indigo-200',
    buttonBg: 'bg-indigo-600',
    buttonHover: 'hover:bg-indigo-500',
    buttonBorder: 'border-indigo-800',
    ring: 'focus-visible:ring-indigo-500',
  },
  emerald: {
    text: 'text-emerald-700',
    softBg: 'bg-emerald-50',
    border: 'border-emerald-200',
    buttonBg: 'bg-emerald-600',
    buttonHover: 'hover:bg-emerald-500',
    buttonBorder: 'border-emerald-800',
    ring: 'focus-visible:ring-emerald-500',
  },
  teal: {
    text: 'text-teal-700',
    softBg: 'bg-teal-50',
    border: 'border-teal-200',
    buttonBg: 'bg-teal-600',
    buttonHover: 'hover:bg-teal-500',
    buttonBorder: 'border-teal-800',
    ring: 'focus-visible:ring-teal-500',
  },
  amber: {
    text: 'text-amber-700',
    softBg: 'bg-amber-50',
    border: 'border-amber-200',
    buttonBg: 'bg-amber-600',
    buttonHover: 'hover:bg-amber-500',
    buttonBorder: 'border-amber-800',
    ring: 'focus-visible:ring-amber-500',
  },
  rose: {
    text: 'text-rose-700',
    softBg: 'bg-rose-50',
    border: 'border-rose-200',
    buttonBg: 'bg-rose-600',
    buttonHover: 'hover:bg-rose-500',
    buttonBorder: 'border-rose-800',
    ring: 'focus-visible:ring-rose-500',
  },
};

export const STATUS_LABELS: Record<PortalApp['status'], string> = {
  live: 'Tersedia',
  beta: 'Uji Coba',
  coming_soon: 'Segera Hadir',
};

export const DEFAULT_PORTAL_APPS: PortalApp[] = [
  {
    id: 'app-dasar',
    order: 1,
    slotLabel: 'Aplikasi 01',
    title: 'Rintik Lab: Fondasi',
    subtitle: 'Matematika, Membaca & Iqro',
    description:
      'Aplikasi belajar inti yang sudah dirancang untuk fondasi harian anak: berhitung visual TK A–SD 1, mengeja suku kata Jilid 1–8, serta latihan huruf Hijaiyah dan Iqro 1–6 dengan panduan suara.',
    highlights: [
      'Matematika TK A, TK B, dan SD Kelas 1 bertahap',
      'Belajar Membaca Jilid 1–8 dengan metode suku kata',
      'Iqro 1–6 dengan tampilan RTL dan pelafalan Arab',
      'Profil belajar terpisah dan rapor perkembangan anak',
    ],
    ageLabel: 'TK A – SD 1',
    status: 'live',
    buttonLabel: 'Buka Aplikasi 1',
    targetUrl: '',
    openInNewTab: true,
    theme: 'sky',
    imageKey: 'dasar',
    customImageUrl: '',
    isPublic: true,
  },
  {
    id: 'app-english',
    order: 2,
    slotLabel: 'Aplikasi 02',
    title: 'Rintik Lab: Inggris',
    subtitle: 'Belajar Bahasa Inggris Anak',
    description:
      'Kenalkan kosakata harian, pengucapan dasar, phonics bahasa Inggris, dan kalimat sederhana lewat kartu gambar bersuara yang mudah diikuti anak dari rumah.',
    highlights: [
      'Kosakata harian bergambar (buah, hewan, warna, keluarga)',
      'Panduan suara bahasa Inggris yang jernih dan pelan',
      'Latihan menyimak dan mencocokkan kata bertahap',
    ],
    ageLabel: 'Usia 4–8 tahun',
    status: 'coming_soon',
    buttonLabel: 'Buka Aplikasi 2',
    targetUrl: '',
    openInNewTab: true,
    theme: 'indigo',
    imageKey: 'english',
    customImageUrl: '',
    isPublic: true,
  },
  {
    id: 'app-logika-karakter',
    order: 3,
    slotLabel: 'Aplikasi 03',
    title: 'Rintik Lab: Nalar & Rasa',
    subtitle: 'Logic Pattern & Spatial Play · Daily Life & Emotion Cards',
    description:
      'Ruang bermain yang melatih nalar sekaligus kemandirian si kecil: teka-teki pola, permainan ruang dan bentuk, kartu rutinitas harian, serta pengenalan emosi anak.',
    highlights: [
      'Logic Pattern & Spatial Play (pola, urutan, bentuk & tangram)',
      'Daily Life Cards (rutinitas pagi, kerapian & kemandirian)',
      'Emotion Cards (mengenali perasaan & cara merespons tenang)',
    ],
    ageLabel: 'Usia 3–7 tahun',
    status: 'coming_soon',
    buttonLabel: 'Buka Aplikasi 3',
    targetUrl: '',
    openInNewTab: true,
    theme: 'emerald',
    imageKey: 'logic',
    customImageUrl: '',
    isPublic: true,
  },
];

export const DEFAULT_PORTAL_CONFIG: PortalConfig = {
  heroCtaLabel: 'Jelajahi Aplikasi',
  heroCtaUrl: '#aplikasi',
  whatsappUrl: '',
  contactEmail: '',
  instagramUrl: '',
  footerNote: 'Portal utama ekosistem aplikasi belajar anak Rintik Lab.',
};

export function resolveAppImage(app: PortalApp): string {
  if (app.imageKey === 'custom' && app.customImageUrl && isSafeUrl(app.customImageUrl)) {
    return app.customImageUrl;
  }
  switch (app.imageKey) {
    case 'dasar':
      return PORTAL_IMAGES.dasar;
    case 'english':
      return PORTAL_IMAGES.english;
    case 'logic':
      return PORTAL_IMAGES.logic;
    case 'emotion':
      return PORTAL_IMAGES.emotion;
    case 'reading':
      return PORTAL_IMAGES.reading;
    case 'iqro':
      return PORTAL_IMAGES.iqro;
    default:
      return PORTAL_IMAGES.dasar;
  }
}

export function isAdminEmail(email: string | null | undefined, emailVerified: boolean): boolean {
  if (!email || !emailVerified) return false;
  return (ADMIN_EMAILS as readonly string[]).includes(email.toLowerCase());
}

export function isSafeUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (trimmed === '') return true;
  if (trimmed.length > 500) return false;
  return (
    /^https?:\/\/[^\s]+$/i.test(trimmed) ||
    /^\/[^\s]*$/.test(trimmed) ||
    /^#[a-zA-Z0-9_-]+$/.test(trimmed)
  );
}

export function isSafeExternalOrPathUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (trimmed === '') return true;
  if (trimmed.length > 500) return false;
  return /^https?:\/\/[^\s]+$/i.test(trimmed) || /^\/[^\s]*$/.test(trimmed);
}

export function slugifyAppId(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return cleaned || `app-${Date.now()}`;
}
