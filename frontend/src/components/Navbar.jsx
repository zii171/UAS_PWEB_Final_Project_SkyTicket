import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, LayoutDashboard, MapPin, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const navLinkClass = ({ isActive }) =>
  `font-ui text-sm font-medium px-1 pb-1 border-b-[3px] transition-colors ${
    isActive
      ? 'text-ocean border-ocean font-semibold'
      : 'text-charcoal dark:text-off-white border-transparent hover:text-ocean'
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  const ThemeToggleButton = ({ className = '' }) => (
    <button
      onClick={toggleTheme}
      aria-label="Ganti mode gelap/terang"
      className={`flex items-center justify-center w-10 h-10 rounded-full border border-border-light dark:border-slate text-charcoal dark:text-off-white hover:bg-off-white dark:hover:bg-slate transition-colors ${className}`}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-navy shadow-[0px_2px_8px_rgba(0,0,0,0.08)] transition-colors">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 py-4 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <MapPin className="text-ocean" size={26} strokeWidth={2.5} />
          <span className="font-ui text-xl font-extrabold text-ocean tracking-tight">
            Sky<span className="text-green-bright">Ticket</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" end className={navLinkClass}>Beranda</NavLink>
          <NavLink to="/flights" className={navLinkClass}>Cari Tiket</NavLink>
          {isAuthenticated && (
            <NavLink to="/my-bookings" className={navLinkClass}>Booking Saya</NavLink>
          )}
          {isAdmin && (
            <NavLink to="/dashboard" className={navLinkClass}>Dashboard Admin</NavLink>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggleButton />
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-sm font-ui text-charcoal dark:text-off-white">
                <User size={18} className="text-ocean" />
                {user?.name}
              </div>
              <button
                onClick={handleLogout}
                className="font-ui flex items-center gap-1.5 text-sm font-semibold px-4 py-2.5 rounded-[24px] border-2 border-ocean text-ocean hover:bg-cyan-light dark:hover:bg-slate transition-colors"
              >
                <LogOut size={16} /> Keluar
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="font-ui text-sm font-semibold px-4 py-2.5 rounded-[24px] border-2 border-ocean text-ocean hover:bg-cyan-light dark:hover:bg-slate transition-colors"
              >
                Masuk
              </Link>
              <Link
                to="/register"
                className="font-ui text-sm font-bold text-white px-6 py-2.5 rounded-[24px] bg-ocean shadow-[0px_2px_8px_rgba(2,69,144,0.24)] hover:bg-emerald hover:shadow-[0px_4px_12px_rgba(2,69,144,0.32)] transition-all"
              >
                Daftar
              </Link>
            </>
          )}
        </div>

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggleButton />
          <button className="text-charcoal dark:text-off-white" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white dark:bg-navy border-t border-border-light dark:border-slate px-4 py-4 flex flex-col gap-3">
          <NavLink to="/" end className={navLinkClass} onClick={() => setOpen(false)}>Beranda</NavLink>
          <NavLink to="/flights" className={navLinkClass} onClick={() => setOpen(false)}>Cari Tiket</NavLink>
          {isAuthenticated && (
            <NavLink to="/my-bookings" className={navLinkClass} onClick={() => setOpen(false)}>Booking Saya</NavLink>
          )}
          {isAdmin && (
            <NavLink to="/dashboard" className={navLinkClass} onClick={() => setOpen(false)}>
              <span className="flex items-center gap-1.5"><LayoutDashboard size={16} /> Dashboard Admin</span>
            </NavLink>
          )}
          <hr className="border-border-light dark:border-slate" />
          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="font-ui flex items-center justify-center gap-1.5 text-sm font-semibold px-4 py-3 rounded-[24px] border-2 border-ocean text-ocean"
            >
              <LogOut size={16} /> Keluar ({user?.name})
            </button>
          ) : (
            <div className="flex flex-col gap-2">
              <Link to="/login" onClick={() => setOpen(false)} className="font-ui text-center text-sm font-semibold px-4 py-3 rounded-[24px] border-2 border-ocean text-ocean">
                Masuk
              </Link>
              <Link to="/register" onClick={() => setOpen(false)} className="font-ui text-center text-sm font-bold text-white px-4 py-3 rounded-[24px] bg-ocean">
                Daftar
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}