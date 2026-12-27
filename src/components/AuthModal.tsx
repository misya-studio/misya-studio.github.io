import { useEffect, useState } from 'react';
import { Loader2, Lock, Mail, User as UserIcon, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { BrandLogo } from './BrandLogo';

interface AuthModalProps {
  onClose?: () => void;
  onOpenLegal: (mode: 'privacy' | 'terms') => void;
  onOpenLanding?: () => void;
  title?: string;
  subtitle?: string;
  defaultTab?: AuthTab;
  variant?: 'modal' | 'screen';
}

type AuthTab = 'login' | 'register' | 'reset';

function isInIframe(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

function getAuthErrorCode(err: unknown): string {
  return err && typeof err === 'object' && 'code' in err ? String(err.code) : '';
}

function mapAuthError(err: unknown): string {
  const code = getAuthErrorCode(err);
  const host = typeof window !== 'undefined' ? window.location.hostname : '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email atau kata sandi belum cocok. Silakan periksa kembali.';
    case 'auth/email-already-in-use':
      return 'Email ini sudah terdaftar. Silakan pilih tab Masuk.';
    case 'auth/weak-password':
      return 'Kata sandi minimal 6 karakter.';
    case 'auth/invalid-email':
      return 'Format alamat email belum benar.';
    case 'auth/unauthorized-domain':
      return `Domain "${host}" belum diizinkan untuk login Google. Tambahkan "${host}" di Firebase Console → Authentication → Settings → Authorized domains.`;
    case 'auth/popup-closed-by-user':
      return `Jendela login Google tertutup sebelum selesai. Jika tertutup otomatis, pastikan domain "${host}" sudah ada di Authorized domains Firebase atau coba login mode Redirect di bawah.`;
    case 'auth/cancelled-popup-request':
      return 'Permintaan popup login sebelumnya dibatalkan. Silakan klik sekali lagi.';
    case 'auth/popup-blocked':
      return 'Browser memblokir popup login. Izinkan popup atau coba login mode Redirect di bawah.';
    case 'auth/web-storage-unsupported':
      return 'Browser memblokir penyimpanan/cookie pihak ketiga. Coba buka di Chrome/Safari biasa tanpa mode samaran.';
    case 'auth/operation-not-allowed':
      return 'Metode login ini belum diaktifkan di Firebase Console → Authentication → Sign-in method.';
    case 'auth/too-many-requests':
      return 'Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.';
    default: {
      const rawMsg =
        err instanceof Error && err.message ? err.message.slice(0, 140) : '';
      if (code) {
        return `Belum berhasil masuk (${code}) di domain "${host}". ${rawMsg || 'Periksa pengaturan Firebase atau koneksi internet.'}`;
      }
      return rawMsg
        ? `Belum berhasil masuk di "${host}": ${rawMsg}`
        : `Belum berhasil masuk di "${host}". Periksa koneksi internet lalu coba lagi.`;
    }
  }
}

export function AuthModal({
  onClose,
  onOpenLegal,
  onOpenLanding,
  title,
  subtitle,
  defaultTab = 'login',
  variant = 'modal',
}: AuthModalProps) {
  const {
    loginWithGoogle,
    loginWithGoogleRedirect,
    loginWithEmail,
    registerWithEmail,
    sendResetPassword,
    authRedirectError,
    clearAuthRedirectError,
  } = useAuth();
  const [tab, setTab] = useState<AuthTab>(defaultTab);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [showRedirectFallback, setShowRedirectFallback] = useState(false);
  const isScreen = variant === 'screen';

  useEffect(() => {
    if (authRedirectError) {
      setErrorMsg(mapAuthError(authRedirectError));
      clearAuthRedirectError();
    }
  }, [authRedirectError, clearAuthRedirectError]);

  const handleGoogle = async () => {
    setErrorMsg('');
    setInfoMsg('');
    setShowRedirectFallback(false);
    setBusy(true);
    try {
      await loginWithGoogle();
      onClose?.();
    } catch (err) {
      console.error('Google popup sign-in error:', err);
      const code = getAuthErrorCode(err);
      if (
        !isInIframe() &&
        (code === 'auth/popup-closed-by-user' ||
          code === 'auth/popup-blocked' ||
          code === 'auth/cancelled-popup-request' ||
          code === 'auth/internal-error')
      ) {
        setShowRedirectFallback(true);
      }
      setErrorMsg(mapAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleRedirect = async () => {
    setErrorMsg('');
    setInfoMsg('Mengarahkan ke halaman login Google...');
    setBusy(true);
    try {
      await loginWithGoogleRedirect();
    } catch (err) {
      console.error('Google redirect start error:', err);
      setInfoMsg('');
      setErrorMsg(mapAuthError(err));
      setBusy(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');
    setBusy(true);
    try {
      if (tab === 'login') {
        await loginWithEmail(email, password);
        onClose?.();
      } else if (tab === 'register') {
        if (!name.trim()) {
          setErrorMsg('Silakan isi nama orang tua atau anak.');
          setBusy(false);
          return;
        }
        await registerWithEmail(name, email, password);
        setInfoMsg(
          'Akun berhasil dibuat! Kami telah mengirim tautan verifikasi ke email Anda. Silakan klik tautan tersebut untuk mengaktifkan sinkronisasi & batas perangkat.'
        );
        setPassword('');
      } else {
        await sendResetPassword(email);
        setInfoMsg('Tautan reset kata sandi telah dikirim ke email Anda. Periksa kotak masuk atau folder spam.');
      }
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className={
        isScreen
          ? 'min-h-screen bg-[#F6F9FC] flex flex-col items-center justify-center p-4 sm:p-6'
          : 'fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4'
      }
    >
      {isScreen && (
        <BrandLogo variant="stacked" size="lg" showTagline className="mb-5" />
      )}

      <div
        className={`bg-white border-2 border-slate-200 rounded-3xl p-6 max-w-md w-full space-y-5 animate-pop-in ${
          isScreen ? 'shadow-sm' : 'max-h-[92vh] overflow-y-auto'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-2xl text-slate-900">
              {tab === 'reset'
                ? 'Reset Kata Sandi'
                : title
                ? title
                : tab === 'login'
                ? isScreen
                  ? 'Masuk ke Rintik Lab'
                  : 'Masuk untuk Coba Gratis'
                : 'Daftar Akun Baru'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {subtitle ||
                'Masukkan email atau masuk dengan Google agar progres belajar anak langsung tersimpan aman.'}
            </p>
          </div>
          {!isScreen && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup"
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Google Sign-In Button */}
        {tab !== 'reset' && (
          <>
            <button
              type="button"
              disabled={busy}
              onClick={handleGoogle}
              className="w-full py-3 px-4 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-200 border-b-4 text-slate-800 font-display font-bold text-sm flex items-center justify-center gap-2.5 btn-tactile cursor-pointer disabled:opacity-60"
            >
              {busy ? (
                <Loader2 className="w-4 h-4 animate-spin text-sky-600" />
              ) : (
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              )}
              Lanjutkan dengan Google
            </button>

            {showRedirectFallback && (
              <button
                type="button"
                disabled={busy}
                onClick={handleGoogleRedirect}
                className="w-full py-2 px-3 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 font-semibold text-xs cursor-pointer disabled:opacity-60"
              >
                Popup tertutup otomatis? Coba login tanpa popup (Redirect)
              </button>
            )}

            <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-400">
              <div className="flex-1 h-px bg-slate-200" />
              <span>atau dengan email</span>
              <div className="flex-1 h-px bg-slate-200" />
            </div>
          </>
        )}

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => {
              setTab('login');
              setErrorMsg('');
              setInfoMsg('');
            }}
            className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              tab === 'login' ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-600'
            }`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('register');
              setErrorMsg('');
              setInfoMsg('');
            }}
            className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              tab === 'register' ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-600'
            }`}
          >
            Daftar Baru
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {tab === 'register' && (
            <label className="block space-y-1">
              <span className="text-xs font-bold text-slate-700">Nama</span>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  placeholder="Contoh: Bunda Rina"
                  required
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-sky-500 outline-none text-sm text-slate-800"
                />
              </div>
            </label>
          )}

          <label className="block space-y-1">
            <span className="text-xs font-bold text-slate-700">Email</span>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={120}
                placeholder="nama@email.com"
                required
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-sky-500 outline-none text-sm text-slate-800"
              />
            </div>
          </label>

          {tab !== 'reset' && (
            <label className="block space-y-1">
              <span className="text-xs font-bold text-slate-700">Kata Sandi</span>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={6}
                  placeholder="Minimal 6 karakter"
                  required
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-sky-500 outline-none text-sm text-slate-800"
                />
              </div>
            </label>
          )}

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
              {errorMsg}
            </div>
          )}

          {infoMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
              {infoMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full py-3 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 border-b-4 border-sky-700 text-white font-display font-bold text-sm flex items-center justify-center gap-2 btn-tactile cursor-pointer disabled:opacity-60"
          >
            {busy && <Loader2 className="w-4 h-4 animate-spin" />}
            {tab === 'login'
              ? 'Masuk'
              : tab === 'register'
              ? 'Buat Akun'
              : 'Kirim Tautan Reset'}
          </button>

          {tab === 'login' && (
            <button
              type="button"
              onClick={() => {
                setTab('reset');
                setErrorMsg('');
                setInfoMsg('');
              }}
              className="w-full text-center text-xs font-semibold text-sky-600 hover:underline cursor-pointer pt-1"
            >
              Lupa kata sandi?
            </button>
          )}
        </form>

        <p className="text-[11px] text-center text-slate-400 leading-relaxed pt-1 border-t border-slate-100">
          Dengan masuk, Anda menyetujui{' '}
          <button
            type="button"
            onClick={() => onOpenLegal('terms')}
            className="text-slate-600 underline cursor-pointer"
          >
            Syarat &amp; Ketentuan
          </button>{' '}
          dan{' '}
          <button
            type="button"
            onClick={() => onOpenLegal('privacy')}
            className="text-slate-600 underline cursor-pointer"
          >
            Kebijakan Privasi
          </button>
          .
        </p>
      </div>

      {isScreen && onOpenLanding && (
        <button
          type="button"
          onClick={onOpenLanding}
          className="mt-5 text-xs font-semibold text-slate-500 hover:text-sky-700 underline underline-offset-4 cursor-pointer"
        >
          Kembali ke Beranda Rintik Lab
        </button>
      )}
    </div>
  );
}
