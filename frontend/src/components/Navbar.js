import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const getDashboardLink = () => {
    if (!user) return null;
    if (user.role === 'donor') return '/donor-dashboard';
    if (user.role === 'bloodBank') return '/bloodbank-dashboard';
    if (user.role === 'admin') return '/admin-dashboard';
    return null;
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5"
      style={{ background: 'rgba(15,5,5,0.92)', backdropFilter: 'blur(20px)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-lg"
              style={{ background: 'linear-gradient(135deg, #c0392b, #7b1a13)' }}>
              🩸
            </div>
            <div>
              <span className="font-bold text-lg gradient-text" style={{ fontFamily: 'Playfair Display, serif' }}>
                HemoLink
              </span>
              <div className="text-xs text-white/30 -mt-0.5 hidden sm:block">Blood Donation Network</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <Link to="/search" className={`px-4 py-2 rounded-xl text-sm transition-colors ${isActive('/search') ? 'text-white bg-white/8' : 'text-white/60 hover:text-white hover:bg-white/5'}`}>
              🔍 Find Blood
            </Link>
            {user ? (
              <>
                <Link to={getDashboardLink()} className={`px-4 py-2 rounded-xl text-sm transition-colors ${location.pathname.includes('dashboard') ? 'text-white bg-white/8' : 'text-white/60 hover:text-white hover:bg-white/5'}`}>
                  Dashboard
                </Link>
                <button onClick={handleLogout}
                  className="ml-2 px-4 py-2 rounded-xl text-sm border border-red-800/40 text-red-400 hover:bg-red-900/20 transition-colors">
                  Logout
                </button>
                <div className="ml-3 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #c0392b, #7b1a13)' }}>
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm text-white/70">{user.name?.split(' ')[0]}</span>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className={`px-4 py-2 rounded-xl text-sm transition-colors ${isActive('/login') ? 'text-white bg-white/8' : 'text-white/60 hover:text-white hover:bg-white/5'}`}>
                  Login
                </Link>
                <Link to="/register-donor"
                  className="ml-2 px-5 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
                  style={{ background: 'linear-gradient(135deg, #c0392b, #7b1a13)' }}>
                  Donate Blood
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 text-white/60 hover:text-white" onClick={() => setMenuOpen(!menuOpen)}>
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-current transition-all ${menuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/5 py-4 px-4 space-y-2"
          style={{ background: 'rgba(15,5,5,0.98)' }}>
          <Link to="/search" onClick={() => setMenuOpen(false)} className="block px-4 py-3 rounded-xl text-white/70 hover:text-white hover:bg-white/5">🔍 Find Blood</Link>
          {user ? (
            <>
              <Link to={getDashboardLink()} onClick={() => setMenuOpen(false)} className="block px-4 py-3 rounded-xl text-white/70 hover:text-white hover:bg-white/5">Dashboard</Link>
              <button onClick={handleLogout} className="w-full text-left px-4 py-3 rounded-xl text-red-400 hover:bg-red-900/20">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="block px-4 py-3 rounded-xl text-white/70 hover:text-white hover:bg-white/5">Login</Link>
              <Link to="/register-donor" onClick={() => setMenuOpen(false)} className="block px-4 py-3 rounded-xl text-white font-semibold" style={{ background: 'linear-gradient(135deg, #c0392b, #7b1a13)' }}>Donate Blood</Link>
              <Link to="/register-bloodbank" onClick={() => setMenuOpen(false)} className="block px-4 py-3 rounded-xl text-white/70 hover:text-white hover:bg-white/5">Register Blood Bank</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
