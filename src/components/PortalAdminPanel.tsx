import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Database,
  ExternalLink,
  Eye,
  Loader2,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  DEFAULT_PORTAL_APPS,
  getAppPagePath,
  IMAGE_KEY_OPTIONS,
  STATUS_LABELS,
  THEME_OPTIONS,
} from '../data/portalDefaults';
import { PortalApp, PortalAppStatus, PortalConfig, PortalImageKey, PortalTheme } from '../types/portal';
import {
  deletePortalApp,
  fetchAdminPortalApps,
  fetchPortalConfig,
  savePortalApp,
  savePortalConfig,
  seedDefaultPortalApps,
  sortPortalApps,
  validatePortalAppInput,
  validatePortalConfigInput,
} from '../utils/portalStore';
import { AuthModal } from './AuthModal';
import { BrandLogo } from './BrandLogo';

interface PortalAdminPanelProps {
  onBack: () => void;
  onPreviewApp?: (appId: string, path: string) => void;
  onDataChanged: () => void;
  onOpenLegal: (mode: 'privacy' | 'terms') => void;
}

type AdminTab = 'apps' | 'config';

export function PortalAdminPanel({
  onBack,
  onPreviewApp,
  onDataChanged,
  onOpenLegal,
}: PortalAdminPanelProps) {
  const {
    user,
    authLoading,
    isAdmin,
    emailVerified,
    logout,
    resendVerificationEmail,
    refreshVerificationStatus,
  } = useAuth();

  const [tab, setTab] = useState<AdminTab>('apps');
  const [apps, setApps] = useState<PortalApp[]>([]);
  const [hasDocsInDb, setHasDocsInDb] = useState(true);
  const [config, setConfig] = useState<PortalConfig>({
    heroCtaLabel: 'Jelajahi Aplikasi',
    heroCtaUrl: '#aplikasi',
    whatsappUrl: '',
    contactEmail: '',
    instagramUrl: '',
    footerNote: 'Portal utama ekosistem aplikasi belajar anak Rintik Lab.',
  });
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savingConfig, setSavingConfig] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [editingApp, setEditingApp] = useState<PortalApp | null>(null);
  const [highlightsText, setHighlightsText] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [verifying, setVerifying] = useState(false);

  const showToast = (type: 'ok' | 'err', text: string) => {
    setFeedback({ type, text });
    window.setTimeout(() => {
      setFeedback((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  };

  const loadData = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    try {
      const [appsResult, loadedConfig] = await Promise.all([
        fetchAdminPortalApps(),
        fetchPortalConfig(),
      ]);
      setHasDocsInDb(appsResult.hasDocs);
      setApps(appsResult.hasDocs ? appsResult.apps : DEFAULT_PORTAL_APPS);
      setConfig(loadedConfig);
    } catch {
      showToast('err', 'Gagal memuat data dari database. Periksa koneksi lalu coba lagi.');
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin) {
      loadData();
    } else {
      setLoading(false);
    }
  }, [isAdmin, loadData]);

  const handleSeedDefaults = async () => {
    setSeeding(true);
    try {
      const seeded = await seedDefaultPortalApps();
      setApps(seeded);
      setHasDocsInDb(true);
      onDataChanged();
      showToast('ok', '3 aplikasi default berhasil disimpan ke Firestore.');
    } catch {
      showToast('err', 'Gagal menyimpan data default. Pastikan aturan database sudah aktif.');
    } finally {
      setSeeding(false);
    }
  };

  const handleQuickFieldChange = <K extends keyof PortalApp>(
    id: string,
    field: K,
    value: PortalApp[K]
  ) => {
    setApps((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleQuickSave = async (app: PortalApp) => {
    const err = validatePortalAppInput(app);
    if (err) {
      showToast('err', err);
      return;
    }
    setSavingId(app.id);
    try {
      const saved = await savePortalApp(app);
      setApps((prev) => sortPortalApps(prev.map((a) => (a.id === app.id ? saved : a))));
      setHasDocsInDb(true);
      onDataChanged();
      showToast('ok', `Tautan "${saved.title}" berhasil disimpan.`);
    } catch {
      showToast('err', `Gagal menyimpan "${app.title}". Periksa izin admin atau format URL.`);
    } finally {
      setSavingId(null);
    }
  };

  const openEditor = (app: PortalApp) => {
    setEditingApp({ ...app });
    setHighlightsText(app.highlights.join('\n'));
  };

  const openNewAppEditor = () => {
    const nextOrder = apps.length > 0 ? Math.max(...apps.map((a) => a.order)) + 1 : 1;
    const nextNum = String(nextOrder).padStart(2, '0');
    const draft: PortalApp = {
      id: `app-${nextOrder}`,
      order: nextOrder,
      slotLabel: `Aplikasi ${nextNum}`,
      title: '',
      subtitle: '',
      description: '',
      highlights: [],
      ageLabel: 'Usia 4–8 tahun',
      status: 'coming_soon',
      buttonLabel: `Buka Aplikasi ${nextOrder}`,
      targetUrl: '',
      openInNewTab: true,
      theme: 'teal',
      imageKey: 'dasar',
      customImageUrl: '',
      isPublic: true,
    };
    setEditingApp(draft);
    setHighlightsText('');
  };

  const handleSaveEditor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingApp) return;

    const highlights = highlightsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 6);

    const candidate: PortalApp = { ...editingApp, highlights };
    const err = validatePortalAppInput(candidate);
    if (err) {
      showToast('err', err);
      return;
    }

    setSavingId(candidate.id);
    try {
      const saved = await savePortalApp(candidate);
      setApps((prev) => {
        const exists = prev.some((a) => a.id === saved.id);
        const next = exists
          ? prev.map((a) => (a.id === saved.id ? saved : a))
          : [...prev, saved];
        return sortPortalApps(next);
      });
      setHasDocsInDb(true);
      setEditingApp(null);
      onDataChanged();
      showToast('ok', `Aplikasi "${saved.title}" berhasil disimpan.`);
    } catch {
      showToast('err', 'Gagal menyimpan detail aplikasi.');
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteApp = async (appId: string) => {
    setSavingId(appId);
    try {
      await deletePortalApp(appId);
      setApps((prev) => prev.filter((a) => a.id !== appId));
      setConfirmDeleteId(null);
      if (editingApp?.id === appId) setEditingApp(null);
      onDataChanged();
      showToast('ok', 'Aplikasi berhasil dihapus dari daftar.');
    } catch {
      showToast('err', 'Gagal menghapus aplikasi.');
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validatePortalConfigInput(config);
    if (err) {
      showToast('err', err);
      return;
    }
    setSavingConfig(true);
    try {
      const saved = await savePortalConfig(config);
      setConfig(saved);
      onDataChanged();
      showToast('ok', 'Pengaturan portal dan kontak berhasil disimpan.');
    } catch {
      showToast('err', 'Gagal menyimpan pengaturan portal.');
    } finally {
      setSavingConfig(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#EAF7F8] flex items-center justify-center p-6">
        <Loader2 className="w-7 h-7 animate-spin text-[#2E5CB3]" />
      </div>
    );
  }

  if (!user) {
    return (
      <AuthModal
        variant="screen"
        title="Masuk Pengelola Portal"
        subtitle="Masuk dengan akun admin Rintik Lab untuk mengatur link Aplikasi 1, Aplikasi 2, Aplikasi 3, dan tautan lainnya."
        onOpenLegal={onOpenLegal}
        onOpenLanding={onBack}
      />
    );
  }

  if (!emailVerified) {
    return (
      <div className="min-h-screen bg-[#EAF7F8] flex flex-col items-center justify-center p-4">
        <BrandLogo variant="stacked" size="md" className="mb-5" />
        <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-md w-full space-y-4 text-center">
          <h1 className="font-display font-bold text-2xl text-slate-900">
            Verifikasi Email Diperlukan
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Sebelum membuka panel admin, silakan klik tautan verifikasi yang dikirim ke{' '}
            <strong>{user.email}</strong>.
          </p>
          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              disabled={verifying}
              onClick={async () => {
                setVerifying(true);
                const ok = await refreshVerificationStatus();
                setVerifying(false);
                if (!ok) {
                  showToast('err', 'Email belum terverifikasi. Periksa kotak masuk atau spam.');
                }
              }}
              className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 border-b-4 border-sky-800 text-white font-display font-bold text-sm btn-tactile cursor-pointer"
            >
              {verifying ? 'Memeriksa...' : 'Saya Sudah Verifikasi'}
            </button>
            <button
              type="button"
              onClick={() => resendVerificationEmail()}
              className="w-full py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-sm cursor-pointer"
            >
              Kirim Ulang Email Verifikasi
            </button>
            <div className="flex items-center justify-center gap-4 pt-2 text-xs text-slate-500">
              <button type="button" onClick={onBack} className="hover:text-sky-700 cursor-pointer">
                Kembali ke Beranda
              </button>
              <button type="button" onClick={logout} className="hover:text-rose-700 cursor-pointer">
                Keluar
              </button>
            </div>
          </div>
          {feedback && (
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold">
              {feedback.text}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#EAF7F8] flex flex-col items-center justify-center p-4">
        <BrandLogo variant="stacked" size="md" className="mb-5" />
        <div className="bg-white border border-slate-200 rounded-3xl p-6 max-w-md w-full space-y-4 text-center">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="font-display font-bold text-2xl text-slate-900">
            Akses Terbatas
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Akun <strong>{user.email}</strong> tidak memiliki izin admin untuk mengubah tautan
            portal Rintik Lab.
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 pt-2 justify-center">
            <button
              type="button"
              onClick={onBack}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-display font-bold text-sm cursor-pointer"
            >
              Kembali ke Beranda
            </button>
            <button
              type="button"
              onClick={logout}
              className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 border-b-4 border-rose-800 text-white font-display font-bold text-sm btn-tactile cursor-pointer"
            >
              Keluar &amp; Ganti Akun
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#EAF7F8] text-[#243B4C] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b-2 border-[#D4ECEF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-sky-700 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Kembali</span>
            </button>
            <span className="text-slate-300 hidden sm:inline">|</span>
            <span className="font-display font-bold text-base sm:text-lg text-slate-900 truncate">
              Admin Link Rintik Lab
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBack}
              className="px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              Lihat Landing
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex-1 w-full space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
              Pengaturan Link Aplikasi
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Atur tujuan tombol Aplikasi 1, Aplikasi 2, Aplikasi 3, status rilis, dan tautan kontak
              landing page. Masuk sebagai <strong>{user.email}</strong>.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={loadData}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Muat Ulang
            </button>
            <button
              type="button"
              onClick={openNewAppEditor}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 border-b-4 border-sky-800 text-white font-display font-bold text-xs btn-tactile cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Tambah Aplikasi
            </button>
          </div>
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`p-3.5 rounded-2xl border text-sm font-semibold flex items-center gap-2 ${
              feedback.type === 'ok'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-700'
            }`}
          >
            {feedback.type === 'ok' ? (
              <Check className="w-4 h-4 shrink-0" />
            ) : (
              <ShieldAlert className="w-4 h-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Initial Database Seed Prompt */}
        {!loading && !hasDocsInDb && (
          <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="font-display font-bold text-base text-amber-900">
                Database belum berisi daftar aplikasi
              </div>
              <p className="text-xs sm:text-sm text-amber-800">
                Saat ini landing page menampilkan data bawaan (Aplikasi 1–3). Simpan ke Firestore
                agar semua perubahan link aktif langsung untuk seluruh pengunjung.
              </p>
            </div>
            <button
              type="button"
              disabled={seeding}
              onClick={handleSeedDefaults}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 border-b-4 border-amber-800 text-white font-display font-bold text-xs btn-tactile cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              {seeding ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Database className="w-4 h-4" />
              )}
              Simpan 3 Aplikasi Default
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
          <button
            type="button"
            onClick={() => setTab('apps')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
              tab === 'apps'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Link Aplikasi ({apps.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('config')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
              tab === 'config'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tombol Hero &amp; Kontak
          </button>
        </div>

        {loading ? (
          <div className="bg-white border border-slate-200 rounded-3xl p-12 flex items-center justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-sky-600" />
          </div>
        ) : tab === 'apps' ? (
          <div className="space-y-4">
            {apps.map((app) => {
              const isSaving = savingId === app.id;
              const trimmedUrl = app.targetUrl.trim();
              const pagePath = getAppPagePath(app);
              return (
                <section
                  key={app.id}
                  className="bg-white border-2 border-[#D4ECEF] rounded-3xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-[#E6F2F4]">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#557082] flex flex-wrap items-center gap-x-2">
                        <span className="text-[#2E5CB3] font-bold">{app.slotLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>Urutan {app.order}</span>
                        <span aria-hidden="true">·</span>
                        <span>Halaman: {pagePath}</span>
                        <span aria-hidden="true">·</span>
                        <span>{app.isPublic ? 'Tampil di Landing' : 'Tersembunyi'}</span>
                      </div>
                      <h2 className="font-display font-bold text-xl text-[#243B4C] truncate">
                        {app.title}
                      </h2>
                      <p className="text-xs text-[#557082] truncate">{app.subtitle}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {onPreviewApp ? (
                        <button
                          type="button"
                          onClick={() => onPreviewApp(app.id, pagePath)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#EAF7F8] hover:bg-[#D8EFF2] border border-[#BFE2E7] text-xs font-bold text-[#243B4C] cursor-pointer whitespace-nowrap"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Lihat Halaman
                        </button>
                      ) : (
                        <a
                          href={pagePath}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#EAF7F8] hover:bg-[#D8EFF2] border border-[#BFE2E7] text-xs font-bold text-[#243B4C] whitespace-nowrap"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Lihat Halaman
                        </a>
                      )}
                      {trimmedUrl && (
                        <a
                          href={trimmedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-[#FFFBF0] border border-[#D4ECEF] text-xs font-semibold text-[#4C6476] whitespace-nowrap"
                        >
                          Tes Link
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => openEditor(app)}
                        className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#FFFBF0] border border-[#D4ECEF] text-xs font-bold text-[#243B4C] cursor-pointer whitespace-nowrap"
                      >
                        Edit Detail
                      </button>
                      {confirmDeleteId === app.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleDeleteApp(app.id)}
                            disabled={isSaving}
                            className="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                          >
                            Ya, Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2.5 py-1.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(app.id)}
                          aria-label={`Hapus ${app.title}`}
                          className="w-8 h-8 rounded-xl bg-white hover:bg-rose-50 border border-slate-200 text-slate-400 hover:text-rose-600 flex items-center justify-center cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Quick Link Controls Row */}
                  <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_180px_190px_auto] gap-3 items-end">
                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-slate-700">
                        Link Tujuan Tombol ({app.buttonLabel})
                      </span>
                      <input
                        type="text"
                        value={app.targetUrl}
                        onChange={(e) =>
                          handleQuickFieldChange(app.id, 'targetUrl', e.target.value)
                        }
                        maxLength={500}
                        placeholder="https://app1.rintiklab.com atau /app1"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 outline-none text-sm text-slate-800"
                      />
                    </label>

                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-slate-700">Status</span>
                      <select
                        value={app.status}
                        onChange={(e) =>
                          handleQuickFieldChange(
                            app.id,
                            'status',
                            e.target.value as PortalAppStatus
                          )
                        }
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 outline-none text-sm text-slate-800 bg-white"
                      >
                        {(Object.keys(STATUS_LABELS) as PortalAppStatus[]).map((st) => (
                          <option key={st} value={st}>
                            {STATUS_LABELS[st]}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="flex items-center gap-2 py-2.5 px-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={app.openInNewTab}
                        onChange={(e) =>
                          handleQuickFieldChange(app.id, 'openInNewTab', e.target.checked)
                        }
                        className="w-4 h-4 rounded accent-sky-600"
                      />
                      <span>Buka di tab baru</span>
                    </label>

                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => handleQuickSave(app)}
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 border-b-4 border-sky-800 text-white font-display font-bold text-sm btn-tactile cursor-pointer whitespace-nowrap disabled:opacity-60"
                    >
                      {isSaving ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      Simpan
                    </button>
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <form
            onSubmit={handleSaveConfig}
            className="bg-white border border-slate-200 rounded-3xl p-6 space-y-5 max-w-3xl"
          >
            <div>
              <h2 className="font-display font-bold text-xl text-slate-900">
                Pengaturan Tombol Hero &amp; Footer
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Kosongkan link WhatsApp, email, atau Instagram jika belum ingin ditampilkan di
                footer.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">
                  Teks Tombol Utama Header
                </span>
                <input
                  type="text"
                  value={config.heroCtaLabel}
                  onChange={(e) => setConfig({ ...config, heroCtaLabel: e.target.value })}
                  maxLength={40}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 outline-none text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">
                  Link Tombol Utama Header
                </span>
                <input
                  type="text"
                  value={config.heroCtaUrl}
                  onChange={(e) => setConfig({ ...config, heroCtaUrl: e.target.value })}
                  maxLength={500}
                  placeholder="#aplikasi atau https://app1.rintiklab.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 outline-none text-sm"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">Link WhatsApp (opsional)</span>
                <input
                  type="text"
                  value={config.whatsappUrl}
                  onChange={(e) => setConfig({ ...config, whatsappUrl: e.target.value })}
                  maxLength={500}
                  placeholder="https://wa.me/628xxxxxxxxxx"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 outline-none text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">Email Kontak (opsional)</span>
                <input
                  type="email"
                  value={config.contactEmail}
                  onChange={(e) => setConfig({ ...config, contactEmail: e.target.value })}
                  maxLength={120}
                  placeholder="halo@rintiklab.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 outline-none text-sm"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-bold text-slate-700">Link Instagram (opsional)</span>
              <input
                type="text"
                value={config.instagramUrl}
                onChange={(e) => setConfig({ ...config, instagramUrl: e.target.value })}
                maxLength={500}
                placeholder="https://instagram.com/rintiklab"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 outline-none text-sm"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-bold text-slate-700">Catatan Singkat Footer</span>
              <input
                type="text"
                value={config.footerNote}
                onChange={(e) => setConfig({ ...config, footerNote: e.target.value })}
                maxLength={200}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 outline-none text-sm"
              />
            </label>

            <div className="pt-2">
              <button
                type="submit"
                disabled={savingConfig}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 border-b-4 border-sky-800 text-white font-display font-bold text-sm btn-tactile cursor-pointer disabled:opacity-60"
              >
                {savingConfig ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                Simpan Pengaturan
              </button>
            </div>
          </form>
        )}
      </main>

      {/* Full Editor Modal for Creating/Updating an App Card */}
      {editingApp && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveEditor}
            className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-pop-in"
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
              <h2 className="font-display font-bold text-xl text-slate-900">
                {apps.some((a) => a.id === editingApp.id) ? 'Edit Detail Aplikasi' : 'Tambah Aplikasi Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingApp(null)}
                className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
              >
                Tutup
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">ID / Slug</span>
                  <input
                    type="text"
                    value={editingApp.id}
                    disabled={apps.some((a) => a.id === editingApp.id)}
                    onChange={(e) => setEditingApp({ ...editingApp, id: e.target.value })}
                    maxLength={64}
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm disabled:bg-slate-100 disabled:text-slate-500"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Label Slot</span>
                  <input
                    type="text"
                    value={editingApp.slotLabel}
                    onChange={(e) => setEditingApp({ ...editingApp, slotLabel: e.target.value })}
                    maxLength={40}
                    required
                    placeholder="Aplikasi 01"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Urutan Tampil</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={editingApp.order}
                    onChange={(e) =>
                      setEditingApp({ ...editingApp, order: Number(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm tabular-nums"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Judul Aplikasi</span>
                  <input
                    type="text"
                    value={editingApp.title}
                    onChange={(e) => setEditingApp({ ...editingApp, title: e.target.value })}
                    maxLength={80}
                    required
                    placeholder="Rintik Lab: Fondasi"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Rentang Usia</span>
                  <input
                    type="text"
                    value={editingApp.ageLabel}
                    onChange={(e) => setEditingApp({ ...editingApp, ageLabel: e.target.value })}
                    maxLength={40}
                    placeholder="TK A – SD 1"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">Subjudul</span>
                <input
                  type="text"
                  value={editingApp.subtitle}
                  onChange={(e) => setEditingApp({ ...editingApp, subtitle: e.target.value })}
                  maxLength={120}
                  required
                  placeholder="Matematika, Membaca & Iqro"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">Deskripsi</span>
                <textarea
                  value={editingApp.description}
                  onChange={(e) => setEditingApp({ ...editingApp, description: e.target.value })}
                  maxLength={400}
                  rows={3}
                  required
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">
                  Poin Ringkasan (1 baris = 1 poin, maksimal 6)
                </span>
                <textarea
                  value={highlightsText}
                  onChange={(e) => setHighlightsText(e.target.value)}
                  rows={3}
                  placeholder="Matematika TK A–SD 1&#10;Membaca Jilid 1–8&#10;Iqro 1–6"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Teks Tombol</span>
                  <input
                    type="text"
                    value={editingApp.buttonLabel}
                    onChange={(e) => setEditingApp({ ...editingApp, buttonLabel: e.target.value })}
                    maxLength={40}
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Status Rilis</span>
                  <select
                    value={editingApp.status}
                    onChange={(e) =>
                      setEditingApp({
                        ...editingApp,
                        status: e.target.value as PortalAppStatus,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    {(Object.keys(STATUS_LABELS) as PortalAppStatus[]).map((st) => (
                      <option key={st} value={st}>
                        {STATUS_LABELS[st]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-slate-700">Link Tujuan</span>
                <input
                  type="text"
                  value={editingApp.targetUrl}
                  onChange={(e) => setEditingApp({ ...editingApp, targetUrl: e.target.value })}
                  maxLength={500}
                  placeholder="https://app1.rintiklab.com atau /app1"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Tema Warna</span>
                  <select
                    value={editingApp.theme}
                    onChange={(e) =>
                      setEditingApp({ ...editingApp, theme: e.target.value as PortalTheme })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    {THEME_OPTIONS.map((t) => (
                      <option key={t.key} value={t.key}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Ilustrasi Kartu</span>
                  <select
                    value={editingApp.imageKey}
                    onChange={(e) =>
                      setEditingApp({
                        ...editingApp,
                        imageKey: e.target.value as PortalImageKey,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    {IMAGE_KEY_OPTIONS.map((img) => (
                      <option key={img.key} value={img.key}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {editingApp.imageKey === 'custom' && (
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">URL Gambar Kustom</span>
                  <input
                    type="text"
                    value={editingApp.customImageUrl || ''}
                    onChange={(e) =>
                      setEditingApp({ ...editingApp, customImageUrl: e.target.value })
                    }
                    maxLength={500}
                    placeholder="https://... atau /assets/..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </label>
              )}

              <div className="flex flex-wrap gap-5 pt-1 text-xs font-semibold text-slate-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingApp.openInNewTab}
                    onChange={(e) =>
                      setEditingApp({ ...editingApp, openInNewTab: e.target.checked })
                    }
                    className="w-4 h-4 accent-sky-600"
                  />
                  <span>Buka link di tab baru</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingApp.isPublic}
                    onChange={(e) =>
                      setEditingApp({ ...editingApp, isPublic: e.target.checked })
                    }
                    className="w-4 h-4 accent-sky-600"
                  />
                  <span>Tampilkan di halaman utama</span>
                </label>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingApp(null)}
                className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-sm font-bold text-slate-700 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={savingId === editingApp.id}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 border-b-4 border-sky-800 text-white font-display font-bold text-sm btn-tactile cursor-pointer disabled:opacity-60"
              >
                {savingId === editingApp.id && <Loader2 className="w-4 h-4 animate-spin" />}
                Simpan Perubahan
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
