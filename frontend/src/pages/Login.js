import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      if (user.role === 'donor') navigate('/donor-dashboard');
      else if (user.role === 'bloodBank') navigate('/bloodbank-dashboard');
      else if (user.role === 'admin') navigate('/admin-dashboard');
      else navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 hero-bg pt-16">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full text-3xl mb-4"
            style={{ background: 'linear-gradient(135deg, #c0392b22, #7b1a1322)', border: '1px solid rgba(192,57,43,0.3)' }}>
            🩸
          </div>
          <h1 className="text-4xl font-bold text-white mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>Welcome Back</h1>
          <p className="text-white/40">Sign in to your HemoLink account</p>
        </div>

        <div className="glass-card p-8">
          {error && (
            <div className="alert-error mb-6">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-white/60 text-sm mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                className="hemo-input"
              />
            </div>

            <div>
              <label className="block text-white/60 text-sm mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="hemo-input"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full hemo-btn-primary py-4 text-base rounded-xl mt-2"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Signing in...
                </span>
              ) : 'Sign In →'}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 p-4 rounded-xl text-xs text-white/40 space-y-1"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <p className="font-semibold text-white/50 mb-2">🔑 Demo Credentials</p>
            <p>Admin: <span className="text-red-400">admin@hemolink.com</span> / <span className="text-red-400">admin123</span></p>
            <p>Donor: <span className="text-red-400">rahul.sharma@gmail.com</span> / <span className="text-red-400">password123</span></p>
            <p>Blood Bank: <span className="text-red-400">redcross.ngp@hemolink.com</span> / <span className="text-red-400">password123</span></p>
          </div>

          <div className="mt-6 text-center space-y-3 text-sm text-white/40">
            <p>Don't have an account?</p>
            <div className="flex gap-3 justify-center">
              <Link to="/register-donor" className="text-red-400 hover:text-red-300 transition-colors">
                Register as Donor
              </Link>
              <span>·</span>
              <Link to="/register-bloodbank" className="text-red-400 hover:text-red-300 transition-colors">
                Register Blood Bank
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
