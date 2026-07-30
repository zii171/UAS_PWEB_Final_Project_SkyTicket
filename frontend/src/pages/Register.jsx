import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, MapPin, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/Toast';
import { useToast } from '../hooks/useToast';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const { toast, showToast, clearToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Password dan Konfirmasi Password tidak sama.');
      return;
    }

    setIsSubmitting(true);
    try {
      await register(name, email, password); 
      
      showToast('Pendaftaran berhasil! Silakan login.');
      navigate('/login', { replace: true });
    } catch (err) {
      showToast('Gagal mendaftar, cek kembali data kamu.', 'error');
      setError(err.response?.data?.message || 'Terjadi kesalahan, silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-off-white px-4 py-10">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <MapPin className="text-ocean" size={28} strokeWidth={2.5} />
          <span className="font-ui text-2xl font-extrabold text-ocean">
            sky<span className="text-green-bright">ticket</span>
          </span>
        </Link>

        <div className="bg-white rounded-[12px] border border-border-light shadow-[0px_1px_3px_rgba(0,0,0,0.08)] p-8">
          <h1 className="font-ui text-2xl font-bold text-charcoal mb-1">Buat Akun Baru</h1>
          <p className="text-sm text-gray-pale mb-6" style={{ fontFamily: 'var(--font-body)' }}>
            Gratis dan cuma butuh waktu 1 menit.
          </p>

          {error && (
            <div className="flex items-center gap-2 bg-[#FDECEA] border border-[#D32F2F] text-[#D32F2F] text-sm px-4 py-3 rounded-[8px] mb-4 font-ui">
              <AlertCircle size={16} className="shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="name" className="font-ui text-sm font-semibold text-charcoal block mb-1.5">Nama Lengkap</label>
              <div className="flex items-center gap-2 border border-border-light rounded-[8px] px-4 py-3 focus-within:border-sky focus-within:shadow-[0px_0px_0px_3px_rgba(10,154,242,0.1)] transition-all">
                <User size={17} className="text-gray-pale shrink-0" />
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama kamu"
                  className="w-full outline-none text-sm font-ui text-charcoal"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="font-ui text-sm font-semibold text-charcoal block mb-1.5">Email</label>
              <div className="flex items-center gap-2 border border-border-light rounded-[8px] px-4 py-3 focus-within:border-sky focus-within:shadow-[0px_0px_0px_3px_rgba(10,154,242,0.1)] transition-all">
                <Mail size={17} className="text-gray-pale shrink-0" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full outline-none text-sm font-ui text-charcoal"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="font-ui text-sm font-semibold text-charcoal block mb-1.5">Password</label>
              <div className="flex items-center gap-2 border border-border-light rounded-[8px] px-4 py-3 focus-within:border-sky focus-within:shadow-[0px_0px_0px_3px_rgba(10,154,242,0.1)] transition-all">
                <Lock size={17} className="text-gray-pale shrink-0" />
                <input
                  id="password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full outline-none text-sm font-ui text-charcoal"
                />
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="font-ui text-sm font-semibold text-charcoal block mb-1.5">Konfirmasi Password</label>
              <div className="flex items-center gap-2 border border-border-light rounded-[8px] px-4 py-3 focus-within:border-sky focus-within:shadow-[0px_0px_0px_3px_rgba(10,154,242,0.1)] transition-all">
                <Lock size={17} className="text-gray-pale shrink-0" />
                <input
                  id="confirmPassword"
                  type="password"
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi password"
                  className="w-full outline-none text-sm font-ui text-charcoal"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="font-ui mt-2 text-sm font-bold text-white px-6 py-3.5 rounded-[24px] bg-ocean shadow-[0px_2px_8px_rgba(2,69,144,0.24)] hover:bg-emerald transition-all disabled:bg-gray-light disabled:shadow-none"
            >
              {isSubmitting ? 'Memproses...' : 'Daftar'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-pale mt-6 font-ui">
            Sudah punya akun?{' '}
            <Link to="/login" className="text-electric font-semibold hover:underline">Masuk di sini</Link>
          </p>
        </div>
      </div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={clearToast} />}
    </div>
  );
}
