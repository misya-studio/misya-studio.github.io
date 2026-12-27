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
  mascotFamily: '/assets/aistudio/Gemini_Generated_Image_356594110df09d20_e1c4ad2c.jpeg',
  mascotFondasi: '/assets/mascot-fondasi.jpg',
  mascotInggris: '/assets/mascot-inggris.jpg',
  mascotNalarRasa: '/assets/mascot-nalar-rasa.jpg',
  englishPhonics: '/assets/info-english-phonics.jpg',
  englishGreetings: '/assets/info-english-greetings.jpg',
  nalarRoutine: '/assets/info-nalar-routine.jpg',
} as const;

export const IMAGE_KEY_OPTIONS: { key: PortalImageKey; label: string }[] = [
  { key: 'dasar', label: 'Maskot & Ilustrasi Fondasi (Matematika/Membaca/Iqro)' },
  { key: 'english', label: 'Maskot & Ilustrasi Rintik Inggris' },
  { key: 'logic', label: 'Maskot & Ilustrasi Nalar & Rasa (Logika & Emosi)' },
  { key: 'emotion', label: 'Ilustrasi Kartu Emosi & Rutinitas' },
  { key: 'reading', label: 'Ilustrasi Membaca' },
  { key: 'iqro', label: 'Ilustrasi Iqro & Mengaji' },
  { key: 'custom', label: 'URL Gambar Kustom' },
];

export const THEME_OPTIONS: { key: PortalTheme; label: string }[] = [
  { key: 'amber', label: 'Oranye Panda (Fondasi)' },
  { key: 'indigo', label: 'Biru Royal (Inggris)' },
  { key: 'emerald', label: 'Hijau Tunas (Nalar & Rasa)' },
  { key: 'sky', label: 'Biru Langit' },
  { key: 'teal', label: 'Tosca Cerah' },
  { key: 'rose', label: 'Koral Ceria' },
];

export interface PortalThemeStyle {
  text: string;
  softBg: string;
  cardBorder: string;
  mascotBg: string;
  buttonBg: string;
  buttonHover: string;
  buttonBorder: string;
  ring: string;
  accentHex: string;
}

export const THEME_STYLES: Record<PortalTheme, PortalThemeStyle> = {
  amber: {
    text: 'text-[#B84316]',
    softBg: 'bg-[#FFF3E8]',
    cardBorder: 'border-[#F4CFAF]',
    mascotBg: 'bg-[#E6F5F6]',
    buttonBg: 'bg-[#CC4E1D]',
    buttonHover: 'hover:bg-[#B84316]',
    buttonBorder: 'border-[#92320E]',
    ring: 'focus-visible:ring-[#CC4E1D]',
    accentHex: '#CC4E1D',
  },
  indigo: {
    text: 'text-[#27519E]',
    softBg: 'bg-[#EEF4FF]',
    cardBorder: 'border-[#C4D7F8]',
    mascotBg: 'bg-[#E6F5F6]',
    buttonBg: 'bg-[#2E5CB3]',
    buttonHover: 'hover:bg-[#254A94]',
    buttonBorder: 'border-[#1C3873]',
    ring: 'focus-visible:ring-[#2E5CB3]',
    accentHex: '#2E5CB3',
  },
  emerald: {
    text: 'text-[#2A7238]',
    softBg: 'bg-[#EDF8EE]',
    cardBorder: 'border-[#BEE0C2]',
    mascotBg: 'bg-[#E6F5F6]',
    buttonBg: 'bg-[#2F7D3E]',
    buttonHover: 'hover:bg-[#256631]',
    buttonBorder: 'border-[#1D4E26]',
    ring: 'focus-visible:ring-[#2F7D3E]',
    accentHex: '#2F7D3E',
  },
  sky: {
    text: 'text-[#1D6A96]',
    softBg: 'bg-[#EAF6FC]',
    cardBorder: 'border-[#BDE0F2]',
    mascotBg: 'bg-[#E6F5F6]',
    buttonBg: 'bg-[#1E75A6]',
    buttonHover: 'hover:bg-[#175F87]',
    buttonBorder: 'border-[#124968]',
    ring: 'focus-visible:ring-[#1E75A6]',
    accentHex: '#1E75A6',
  },
  teal: {
    text: 'text-[#156D69]',
    softBg: 'bg-[#E9F7F6]',
    cardBorder: 'border-[#B6DFDC]',
    mascotBg: 'bg-[#E6F5F6]',
    buttonBg: 'bg-[#187D78]',
    buttonHover: 'hover:bg-[#126561]',
    buttonBorder: 'border-[#0D4B48]',
    ring: 'focus-visible:ring-[#187D78]',
    accentHex: '#187D78',
  },
  rose: {
    text: 'text-[#B23850]',
    softBg: 'bg-[#FFF0F3]',
    cardBorder: 'border-[#F5C5CF]',
    mascotBg: 'bg-[#E6F5F6]',
    buttonBg: 'bg-[#C23F59]',
    buttonHover: 'hover:bg-[#A6324A]',
    buttonBorder: 'border-[#7F2337]',
    ring: 'focus-visible:ring-[#C23F59]',
    accentHex: '#C23F59',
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
      'Aplikasi belajar inti untuk fondasi harian anak: berhitung visual TK A–SD 1, mengeja suku kata Jilid 1–8, serta latihan huruf Hijaiyah dan Iqro 1–6 dengan panduan suara ramah.',
    highlights: [
      'Matematika TK A, TK B, dan SD Kelas 1 bertahap',
      'Belajar Membaca Jilid 1–8 dengan metode suku kata',
      'Iqro 1–6 dengan tampilan RTL dan pelafalan Arab',
      'Profil belajar terpisah dan rapor perkembangan anak',
    ],
    ageLabel: 'TK A – SD 1',
    status: 'live',
    buttonLabel: 'Buka Fondasi',
    targetUrl: '',
    openInNewTab: true,
    theme: 'amber',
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
      'Kenalkan kosakata harian, pengucapan dasar, phonics bahasa Inggris, dan kalimat sapaan sederhana lewat kartu gambar bersuara yang menyenangkan untuk anak.',
    highlights: [
      'Kosakata harian bergambar (buah, hewan, warna, keluarga)',
      'Panduan suara bahasa Inggris yang jernih dan pelan',
      'Latihan menyimak dan mencocokkan kata bertahap',
    ],
    ageLabel: 'Usia 4–8 tahun',
    status: 'coming_soon',
    buttonLabel: 'Buka Inggris',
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
    buttonLabel: 'Buka Nalar & Rasa',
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

export interface AppPageModule {
  id: string;
  label: string;
  title: string;
  description: string;
  points: string[];
  image?: string;
  imageAlt?: string;
  glyph?: string;
  bgClass: string;
  labelClass: string;
}

export interface AppPageDetail {
  mascotName: string;
  mascotIntro: string;
  headline: string;
  learningFlow: { step: string; title: string; body: string }[];
  modules: AppPageModule[];
}

export const APP_PAGE_DETAILS: Record<string, AppPageDetail> = {
  'app-dasar': {
    mascotName: 'Panda Merah Fondasi',
    mascotIntro:
      'Dengan sempoa dan tas hurufnya, Panda Merah menemani si kecil belajar berhitung, mengeja, dan mengaji sedikit demi sedikit setiap hari.',
    headline: 'Tiga fondasi belajar utama dalam satu aplikasi yang ramah anak.',
    learningFlow: [
      {
        step: '01',
        title: 'Pilih jalur belajar',
        body: 'Masuk ke Matematika, Membaca, atau Iqro sesuai jadwal belajar hari itu.',
      },
      {
        step: '02',
        title: 'Latihan singkat & visual',
        body: 'Soal singkat bergambar dengan umpan balik ramah agar anak percaya diri.',
      },
      {
        step: '03',
        title: 'Pantau kemajuan',
        body: 'Orang tua dapat melihat jilid dan tingkat yang sudah diselesaikan anak.',
      },
    ],
    modules: [
      {
        id: 'fondasi-math',
        label: 'Matematika · TK A – SD 1',
        title: 'Berhitung Visual & Operasi Awal',
        description:
          'Mulai dari mengenal angka dan membandingkan jumlah, berlanjut ke penjumlahan, pengurangan, hingga soal cerita ringan.',
        points: ['Angka & berhitung benda', 'Pola bilangan & perbandingan', 'Penjumlahan & pengurangan'],
        image: PORTAL_IMAGES.dasar,
        imageAlt: 'Ilustrasi belajar matematika anak di taman yang ceria',
        bgClass: 'bg-[#FFF3E8]',
        labelClass: 'text-[#B84316]',
      },
      {
        id: 'fondasi-reading',
        label: 'Membaca · Jilid 1 – 8',
        title: 'Eja Suku Kata & Pemahaman Awal',
        description:
          'Metode membaca bertahap yang memudahkan anak merangkai huruf menjadi suku kata, kata harian, lalu kalimat sederhana.',
        points: ['Vokal & konsonan dasar', 'Latihan suku kata bertahap', 'Membaca kata dan kalimat'],
        image: PORTAL_IMAGES.reading,
        imageAlt: 'Ilustrasi buku cerita dan kartu belajar membaca anak',
        bgClass: 'bg-[#FFF8E4]',
        labelClass: 'text-[#9A6300]',
      },
      {
        id: 'fondasi-iqro',
        label: 'Iqro · Jilid 1 – 6',
        title: 'Huruf Hijaiyah & Mengaji Bertahap',
        description:
          'Tampilan huruf Arab kanan-ke-kiri yang jelas dan nyaman di mata, lengkap dengan latihan harakat serta pelafalan bertahap.',
        points: ['Huruf Hijaiyah tunggal & sambung', 'Latihan harakat fatha, kasrah, dammah', 'Bacaan Iqro 1–6 terstruktur'],
        image: PORTAL_IMAGES.iqro,
        imageAlt: 'Ilustrasi belajar huruf Hijaiyah dan Iqro untuk anak',
        bgClass: 'bg-[#EDF8EE]',
        labelClass: 'text-[#2A7238]',
      },
    ],
  },
  'app-english': {
    mascotName: 'Koko Sapa Inggris',
    mascotIntro:
      'Dengan kacamata bundar dan megafon cerianya, maskot Rintik Inggris mengajak anak berani menyapa, mendengarkan, dan mengucapkan kata bahasa Inggris pertama mereka.',
    headline: 'Kenalan dengan bahasa Inggris secara alami lewat suara dan gambar.',
    learningFlow: [
      {
        step: '01',
        title: 'Dengar & tiru',
        body: 'Anak menekan kartu gambar untuk mendengar pelafalan lambat dan jelas.',
      },
      {
        step: '02',
        title: 'Cocokkan kata',
        body: 'Permainan ringan mencocokkan suara atau kata dengan gambar yang tepat.',
      },
      {
        step: '03',
        title: 'Ucapkan kalimat pendek',
        body: 'Latihan sapaan harian seperti “Hello!”, “Thank you!”, dan “What color is this?”.',
      },
    ],
    modules: [
      {
        id: 'english-vocab',
        label: 'Kosakata · Bergambar',
        title: 'Flashcard Kata Sehari-hari',
        description:
          'Kumpulan kartu ilustrasi bertema buah, hewan, warna, angka, bagian tubuh, dan anggota keluarga dalam bahasa Inggris.',
        points: ['Tema akrab dengan keseharian anak', 'Gambar besar & warna lembut', 'Pelafalan Inggris ramah pemula'],
        image: PORTAL_IMAGES.english,
        imageAlt: 'Ilustrasi kartu kosakata bergambar bahasa Inggris anak',
        bgClass: 'bg-[#EEF4FF]',
        labelClass: 'text-[#27519E]',
      },
      {
        id: 'english-listening',
        label: 'Listening · Phonics',
        title: 'Latihan Menyimak & Phonics',
        description:
          'Melatih telinga anak mengenali bunyi awal huruf bahasa Inggris (A–Z phonics) serta membedakan kata yang mirip bunyinya.',
        points: ['Pengenalan bunyi huruf A–Z', 'Kuis dengar dan pilih gambar', 'Tanpa tekanan waktu berlebihan'],
        image: PORTAL_IMAGES.englishPhonics,
        imageAlt: 'Ilustrasi balok huruf phonics A B C dan megafon mainan yang ceria',
        bgClass: 'bg-[#FFF0F3]',
        labelClass: 'text-[#B23850]',
      },
      {
        id: 'english-phrases',
        label: 'Ekspresi · Sapaan',
        title: 'Kalimat Sapaan & Percakapan Mini',
        description:
          'Frasa sopan dan dialog super pendek yang langsung bisa dipraktikkan bersama orang tua di rumah.',
        points: ['Greetings & polite words', 'Mengenal perasaan & benda sekitar', 'Contoh kalimat pendek mudah diingat'],
        image: PORTAL_IMAGES.englishGreetings,
        imageAlt: 'Ilustrasi dua anak melambai ceria saling menyapa di taman pagi',
        bgClass: 'bg-[#FFF8E4]',
        labelClass: 'text-[#9A6300]',
      },
    ],
  },
  'app-logika-karakter': {
    mascotName: 'Beruang Tunas Nalar & Rasa',
    mascotIntro:
      'Dengan kaca pembesar, potongan puzzle, dan tanda hati di rompinya, Beruang Tunas menemani anak memecahkan pola sekaligus mengenali perasaannya sendiri.',
    headline: 'Menyeimbangkan daya pikir logis dan kecerdasan emosi sejak dini.',
    learningFlow: [
      {
        step: '01',
        title: 'Amati & coba',
        body: 'Anak mengamati pola bentuk, warna, atau situasi harian lewat gambar sederhana.',
      },
      {
        step: '02',
        title: 'Susun & pilih respon',
        body: 'Seret atau ketuk potongan yang cocok, lalu kenali pilihan tindakan yang baik.',
      },
      {
        step: '03',
        title: 'Ajak ngobrol',
        body: 'Setiap kartu emosi dan rutinitas mudah dijadikan bahan cerita bersama orang tua.',
      },
    ],
    modules: [
      {
        id: 'nalar-spatial',
        label: 'Logic Pattern & Spatial Play',
        title: 'Pola, Urutan & Permainan Ruang',
        description:
          'Permainan visual seperti melanjutkan pola warna, mencocokkan bayangan, dan menyusun potongan bentuk tangram sederhana.',
        points: ['Melanjutkan pola berulang (AB, AAB, ABC)', 'Mencocokkan bentuk & bayangan', 'Pengenalan posisi atas, bawah, kiri, kanan'],
        image: PORTAL_IMAGES.logic,
        imageAlt: 'Ilustrasi mainan tangram, pola warna, dan balok ruang anak',
        bgClass: 'bg-[#EDF8EE]',
        labelClass: 'text-[#2A7238]',
      },
      {
        id: 'nalar-routine',
        label: 'Daily Life Cards',
        title: 'Kartu Rutinitas & Kemandirian Harian',
        description:
          'Urutan kegiatan sehari-hari mulai dari bangun tidur, gosok gigi, sarapan sehat, merapikan mainan, hingga waktu tidur malam.',
        points: ['Kebiasaan pagi & sebelum tidur', 'Langkah cuci tangan dan kerapian', 'Mudah dipakai sebagai pengingat harian'],
        image: PORTAL_IMAGES.nalarRoutine,
        imageAlt: 'Ilustrasi papan rutinitas pagi anak dengan sikat gigi, sarapan buah, dan tas kuning',
        bgClass: 'bg-[#FFF3E8]',
        labelClass: 'text-[#B84316]',
      },
      {
        id: 'nalar-emotion',
        label: 'Emotion Cards',
        title: 'Kartu Pengenalan Emosi & Respon Tenang',
        description:
          'Kartu bergambar ekspresi wajah untuk membantu anak memberi nama pada perasaan dan belajar cara menenangkan diri dengan lembut.',
        points: ['Mengenal senang, sedih, marah, takut, tenang', 'Langkah sederhana meredakan emosi', 'Pemantik obrolan hangat bersama orang tua'],
        image: PORTAL_IMAGES.emotion,
        imageAlt: 'Ilustrasi kartu pengenalan emosi anak dengan ekspresi ramah',
        bgClass: 'bg-[#FFF8E4]',
        labelClass: 'text-[#9A6300]',
      },
    ],
  },
};

export function getAppPagePath(app: Pick<PortalApp, 'id'>): string {
  switch (app.id) {
    case 'app-dasar':
      return '/fondasi';
    case 'app-english':
      return '/inggris';
    case 'app-logika-karakter':
      return '/nalar-rasa';
    default:
      return `/aplikasi/${app.id}`;
  }
}

export function resolveAppIdFromPath(pathname: string, hash: string): string | null {
  const cleanPath = pathname.replace(/\/+$/, '').toLowerCase();
  const cleanHash = hash.replace(/\/+$/, '').toLowerCase();
  const candidate = cleanPath && cleanPath !== '/' ? cleanPath : cleanHash.replace(/^#/, '');

  if (candidate === '/fondasi') return 'app-dasar';
  if (candidate === '/inggris') return 'app-english';
  if (candidate === '/nalar-rasa') return 'app-logika-karakter';
  if (candidate.startsWith('/aplikasi/')) {
    const id = candidate.slice('/aplikasi/'.length).trim();
    return id || null;
  }
  return null;
}

export function resolveAppMascot(app: PortalApp): string {
  if (app.imageKey === 'custom' && app.customImageUrl && isSafeUrl(app.customImageUrl)) {
    return app.customImageUrl;
  }
  if (app.id === 'app-dasar') return PORTAL_IMAGES.mascotFondasi;
  if (app.id === 'app-english') return PORTAL_IMAGES.mascotInggris;
  if (app.id === 'app-logika-karakter') return PORTAL_IMAGES.mascotNalarRasa;
  return resolveAppImage(app);
}

export function hasCustomMascotPortrait(app: PortalApp): boolean {
  if (app.imageKey === 'custom' && app.customImageUrl && isSafeUrl(app.customImageUrl)) {
    return false;
  }
  return (
    app.id === 'app-dasar' ||
    app.id === 'app-english' ||
    app.id === 'app-logika-karakter'
  );
}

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
