import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  DEFAULT_PORTAL_APPS,
  DEFAULT_PORTAL_CONFIG,
  isSafeExternalOrPathUrl,
  isSafeUrl,
  slugifyAppId,
} from '../data/portalDefaults';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { PortalApp, PortalConfig } from '../types/portal';

const PORTAL_APPS_COLLECTION = 'portal_apps';
const PORTAL_CONFIG_COLLECTION = 'portal_config';
const PORTAL_CONFIG_DOC_ID = 'main';

export function sortPortalApps(apps: PortalApp[]): PortalApp[] {
  return [...apps].sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order;
    return a.id.localeCompare(b.id);
  });
}

function normalizePortalApp(id: string, raw: Partial<PortalApp>): PortalApp {
  return {
    id: raw.id || id,
    order: typeof raw.order === 'number' && Number.isFinite(raw.order) ? Math.max(0, Math.min(100, Math.round(raw.order))) : 1,
    slotLabel: (raw.slotLabel || 'Aplikasi').trim().slice(0, 40),
    title: (raw.title || 'Aplikasi Rintik Lab').trim().slice(0, 80),
    subtitle: (raw.subtitle || '').trim().slice(0, 120),
    description: (raw.description || '').trim().slice(0, 400),
    highlights: Array.isArray(raw.highlights)
      ? raw.highlights
          .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
          .map((item) => item.trim().slice(0, 100))
          .slice(0, 6)
      : [],
    ageLabel: (raw.ageLabel || '').trim().slice(0, 40),
    status: raw.status === 'live' || raw.status === 'beta' || raw.status === 'coming_soon' ? raw.status : 'coming_soon',
    buttonLabel: (raw.buttonLabel || 'Buka Aplikasi').trim().slice(0, 40),
    targetUrl: typeof raw.targetUrl === 'string' && isSafeUrl(raw.targetUrl) ? raw.targetUrl.trim().slice(0, 500) : '',
    openInNewTab: Boolean(raw.openInNewTab),
    theme:
      raw.theme === 'sky' ||
      raw.theme === 'indigo' ||
      raw.theme === 'emerald' ||
      raw.theme === 'amber' ||
      raw.theme === 'teal' ||
      raw.theme === 'rose'
        ? raw.theme
        : 'sky',
    imageKey:
      raw.imageKey === 'dasar' ||
      raw.imageKey === 'english' ||
      raw.imageKey === 'logic' ||
      raw.imageKey === 'emotion' ||
      raw.imageKey === 'reading' ||
      raw.imageKey === 'iqro' ||
      raw.imageKey === 'custom'
        ? raw.imageKey
        : 'dasar',
    customImageUrl:
      typeof raw.customImageUrl === 'string' && isSafeExternalOrPathUrl(raw.customImageUrl)
        ? raw.customImageUrl.trim().slice(0, 500)
        : '',
    isPublic: raw.isPublic !== false,
    updatedAt: raw.updatedAt ?? null,
    updatedBy: raw.updatedBy,
  };
}

function normalizePortalConfig(raw: Partial<PortalConfig> | undefined): PortalConfig {
  if (!raw) return { ...DEFAULT_PORTAL_CONFIG };
  return {
    heroCtaLabel: (raw.heroCtaLabel || DEFAULT_PORTAL_CONFIG.heroCtaLabel).trim().slice(0, 40),
    heroCtaUrl:
      typeof raw.heroCtaUrl === 'string' && isSafeUrl(raw.heroCtaUrl)
        ? raw.heroCtaUrl.trim().slice(0, 500)
        : '#aplikasi',
    whatsappUrl:
      typeof raw.whatsappUrl === 'string' && isSafeExternalOrPathUrl(raw.whatsappUrl)
        ? raw.whatsappUrl.trim().slice(0, 500)
        : '',
    contactEmail: typeof raw.contactEmail === 'string' ? raw.contactEmail.trim().slice(0, 120) : '',
    instagramUrl:
      typeof raw.instagramUrl === 'string' && isSafeExternalOrPathUrl(raw.instagramUrl)
        ? raw.instagramUrl.trim().slice(0, 500)
        : '',
    footerNote:
      typeof raw.footerNote === 'string' && raw.footerNote.trim().length > 0
        ? raw.footerNote.trim().slice(0, 200)
        : DEFAULT_PORTAL_CONFIG.footerNote,
    updatedAt: raw.updatedAt ?? null,
    updatedBy: raw.updatedBy,
  };
}

export async function fetchPublicPortalApps(): Promise<{ apps: PortalApp[]; fromFirestore: boolean }> {
  try {
    const q = query(
      collection(db, PORTAL_APPS_COLLECTION),
      where('isPublic', '==', true),
      limit(20)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return { apps: DEFAULT_PORTAL_APPS, fromFirestore: false };
    }
    const list = snap.docs.map((d) => normalizePortalApp(d.id, d.data() as Partial<PortalApp>));
    return { apps: sortPortalApps(list), fromFirestore: true };
  } catch (error) {
    console.warn('Fallback to default portal apps:', error);
    return { apps: DEFAULT_PORTAL_APPS, fromFirestore: false };
  }
}

export async function fetchAdminPortalApps(): Promise<{ apps: PortalApp[]; hasDocs: boolean }> {
  const path = PORTAL_APPS_COLLECTION;
  try {
    const q = query(collection(db, PORTAL_APPS_COLLECTION), limit(30));
    const snap = await getDocs(q);
    if (snap.empty) {
      return { apps: [], hasDocs: false };
    }
    const list = snap.docs.map((d) => normalizePortalApp(d.id, d.data() as Partial<PortalApp>));
    return { apps: sortPortalApps(list), hasDocs: true };
  } catch (error) {
    throw handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPortalConfig(): Promise<PortalConfig> {
  try {
    const snap = await getDoc(doc(db, PORTAL_CONFIG_COLLECTION, PORTAL_CONFIG_DOC_ID));
    if (!snap.exists()) return { ...DEFAULT_PORTAL_CONFIG };
    return normalizePortalConfig(snap.data() as Partial<PortalConfig>);
  } catch (error) {
    console.warn('Fallback to default portal config:', error);
    return { ...DEFAULT_PORTAL_CONFIG };
  }
}

export function validatePortalAppInput(app: PortalApp): string | null {
  if (!app.title.trim()) return 'Judul aplikasi wajib diisi.';
  if (!app.slotLabel.trim()) return 'Label slot (mis. Aplikasi 01) wajib diisi.';
  if (!app.subtitle.trim()) return 'Subjudul aplikasi wajib diisi.';
  if (!app.description.trim()) return 'Deskripsi singkat wajib diisi.';
  if (!app.buttonLabel.trim()) return 'Teks tombol wajib diisi.';
  if (app.targetUrl.trim() && !isSafeUrl(app.targetUrl)) {
    return 'Format URL tujuan tidak valid. Gunakan https://..., http://..., /path, atau #bagian.';
  }
  if (
    app.imageKey === 'custom' &&
    app.customImageUrl &&
    !isSafeExternalOrPathUrl(app.customImageUrl)
  ) {
    return 'URL gambar kustom harus diawali https://, http://, atau /.';
  }
  return null;
}

export async function savePortalApp(app: PortalApp): Promise<PortalApp> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Silakan masuk sebagai admin terlebih dahulu.');

  const safeId = slugifyAppId(app.id);
  const path = `${PORTAL_APPS_COLLECTION}/${safeId}`;
  const cleaned = normalizePortalApp(safeId, app);

  const payload = {
    id: safeId,
    order: cleaned.order,
    slotLabel: cleaned.slotLabel,
    title: cleaned.title,
    subtitle: cleaned.subtitle,
    description: cleaned.description,
    highlights: cleaned.highlights,
    ageLabel: cleaned.ageLabel,
    status: cleaned.status,
    buttonLabel: cleaned.buttonLabel,
    targetUrl: cleaned.targetUrl,
    openInNewTab: cleaned.openInNewTab,
    theme: cleaned.theme,
    imageKey: cleaned.imageKey,
    customImageUrl: cleaned.customImageUrl || '',
    isPublic: cleaned.isPublic,
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  };

  try {
    await setDoc(doc(db, PORTAL_APPS_COLLECTION, safeId), payload);
    return cleaned;
  } catch (error) {
    throw handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deletePortalApp(appId: string): Promise<void> {
  const safeId = slugifyAppId(appId);
  const path = `${PORTAL_APPS_COLLECTION}/${safeId}`;
  try {
    await deleteDoc(doc(db, PORTAL_APPS_COLLECTION, safeId));
  } catch (error) {
    throw handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedDefaultPortalApps(): Promise<PortalApp[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Silakan masuk sebagai admin terlebih dahulu.');

  try {
    const batch = writeBatch(db);
    for (const app of DEFAULT_PORTAL_APPS) {
      const ref = doc(db, PORTAL_APPS_COLLECTION, app.id);
      batch.set(ref, {
        id: app.id,
        order: app.order,
        slotLabel: app.slotLabel,
        title: app.title,
        subtitle: app.subtitle,
        description: app.description,
        highlights: app.highlights,
        ageLabel: app.ageLabel,
        status: app.status,
        buttonLabel: app.buttonLabel,
        targetUrl: app.targetUrl,
        openInNewTab: app.openInNewTab,
        theme: app.theme,
        imageKey: app.imageKey,
        customImageUrl: app.customImageUrl || '',
        isPublic: app.isPublic,
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      });
    }
    const configRef = doc(db, PORTAL_CONFIG_COLLECTION, PORTAL_CONFIG_DOC_ID);
    batch.set(configRef, {
      heroCtaLabel: DEFAULT_PORTAL_CONFIG.heroCtaLabel,
      heroCtaUrl: DEFAULT_PORTAL_CONFIG.heroCtaUrl,
      whatsappUrl: DEFAULT_PORTAL_CONFIG.whatsappUrl,
      contactEmail: DEFAULT_PORTAL_CONFIG.contactEmail,
      instagramUrl: DEFAULT_PORTAL_CONFIG.instagramUrl,
      footerNote: DEFAULT_PORTAL_CONFIG.footerNote,
      updatedAt: serverTimestamp(),
      updatedBy: uid,
    });
    await batch.commit();
    return sortPortalApps(DEFAULT_PORTAL_APPS);
  } catch (error) {
    throw handleFirestoreError(error, OperationType.WRITE, PORTAL_APPS_COLLECTION);
  }
}

export function validatePortalConfigInput(config: PortalConfig): string | null {
  if (!config.heroCtaLabel.trim()) return 'Teks tombol utama hero wajib diisi.';
  if (config.heroCtaUrl.trim() && !isSafeUrl(config.heroCtaUrl)) {
    return 'URL tombol utama hero tidak valid.';
  }
  if (config.whatsappUrl.trim() && !isSafeExternalOrPathUrl(config.whatsappUrl)) {
    return 'URL WhatsApp harus diawali https://, http://, atau /.';
  }
  if (config.instagramUrl.trim() && !isSafeExternalOrPathUrl(config.instagramUrl)) {
    return 'URL Instagram harus diawali https://, http://, atau /.';
  }
  if (
    config.contactEmail.trim() &&
    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(config.contactEmail.trim())
  ) {
    return 'Format email kontak belum benar.';
  }
  return null;
}

export async function savePortalConfig(config: PortalConfig): Promise<PortalConfig> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Silakan masuk sebagai admin terlebih dahulu.');

  const cleaned = normalizePortalConfig(config);
  const path = `${PORTAL_CONFIG_COLLECTION}/${PORTAL_CONFIG_DOC_ID}`;

  try {
    await setDoc(doc(db, PORTAL_CONFIG_COLLECTION, PORTAL_CONFIG_DOC_ID), {
      heroCtaLabel: cleaned.heroCtaLabel,
      heroCtaUrl: cleaned.heroCtaUrl,
      whatsappUrl: cleaned.whatsappUrl,
      contactEmail: cleaned.contactEmail,
      instagramUrl: cleaned.instagramUrl,
      footerNote: cleaned.footerNote,
      updatedAt: serverTimestamp(),
      updatedBy: uid,
    });
    return cleaned;
  } catch (error) {
    throw handleFirestoreError(error, OperationType.WRITE, path);
  }
}
