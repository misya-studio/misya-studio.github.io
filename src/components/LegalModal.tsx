import { ShieldCheck, X } from 'lucide-react';

interface LegalModalProps {
  mode: 'privacy' | 'terms';
  onClose: () => void;
}

export function LegalModal({ mode, onClose }: LegalModalProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="fixed inset-0 z-[70] bg-slate-900/50 flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full max-h-[85vh] flex flex-col overflow-hidden animate-pop-in">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <ShieldCheck className="w-5 h-5 text-sky-600 shrink-0" />
            <h2 className="font-display font-bold text-lg text-slate-900 truncate">
              {isPrivacy ? 'Kebijakan Privasi' : 'Syarat & Ketentuan'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 text-sm text-slate-600 leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                Halaman utama <strong>Rintik Lab</strong> berfungsi sebagai portal informasi dan
                tautan menuju setiap aplikasi belajar dalam ekosistem kami.
              </p>
              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-slate-900">1. Kunjungan Publik</h3>
                <p>
                  Pengunjung dapat melihat daftar aplikasi dan membuka tautan yang tersedia tanpa
                  perlu mendaftar atau menyerahkan data pribadi di halaman utama ini.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-slate-900">2. Autentikasi Pengelola</h3>
                <p>
                  Fitur masuk akun pada halaman ini hanya diperuntukkan bagi administrator untuk
                  mengelola daftar aplikasi dan tautan tujuan.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-slate-900">3. Kebijakan per Aplikasi</h3>
                <p>
                  Setiap aplikasi belajar yang dibuka melalui tautan di portal ini memiliki
                  pengaturan privasi dan penyimpanan progres masing-masing sesuai fitur di
                  dalamnya.
                </p>
              </div>
            </>
          ) : (
            <>
              <p>
                Dengan mengakses portal <strong>Rintik Lab</strong>, Anda memahami ketentuan
                penggunaan halaman utama berikut.
              </p>
              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-slate-900">1. Ketersediaan Aplikasi</h3>
                <p>
                  Beberapa aplikasi dalam ekosistem Rintik Lab dirilis secara bertahap. Status
                  setiap aplikasi (Tersedia, Uji Coba, atau Segera Hadir) diperbarui langsung oleh
                  tim pengelola.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-slate-900">2. Tautan Eksternal</h3>
                <p>
                  Tombol pada kartu aplikasi akan mengarahkan Anda ke alamat resmi masing-masing
                  aplikasi Rintik Lab yang dikonfigurasi melalui panel admin.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="px-6 py-3.5 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 border-b-4 border-sky-800 text-white font-display font-bold text-sm btn-tactile cursor-pointer"
          >
            Mengerti
          </button>
        </div>
      </div>
    </div>
  );
}
