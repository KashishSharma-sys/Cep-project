import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function RegisterBloodBank() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '', phone: '', city: '',
  });
  const [bloodStock, setBloodStock] = useState(
    Object.fromEntries(bloodGroups.map(bg => [bg, '']))
  );
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { registerBloodBank } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleStockChange = (bg, val) => {
    setBloodStock({ ...bloodStock, [bg]: val === '' ? '' : Math.max(0, parseInt(val) || 0) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) return setError('Passwords do not match');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    if (!/^[6-9]\d{9}$/.test(form.phone)) return setError('Phone must be 10 digits starting with 6, 7, 8, or 9');

    setLoading(true);
    try {
      const { confirmPassword, ...submitData } = form;
      const stockObj = Object.fromEntries(
        Object.entries(bloodStock).map(([k, v]) => [k, parseInt(v) || 0])
      );
      await registerBloodBank({ ...submitData, bloodStock: stockObj });
      navigate('/bloodbank-dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen hero-bg pt-20 pb-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full text-3xl mb-4"
            style={{ background: 'linear-gradient(135deg, #c0392b22, #7b1a1322)', border: '1px solid rgba(192,57,43,0.3)' }}>
            🏥
          </div>
          <h1 className="text-4xl font-bold text-white mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
            Register Blood Bank
          </h1>
          <p className="text-white/40">Join HemoLink's network of blood banks across India</p>
        </div>

        <div className="glass-card p-8">
          {error && (
            <div className="alert-error mb-6">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div>
              <h3 className="text-white/70 text-sm font-semibold uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-6 h-px bg-red-800"></span> Basic Information
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-white/60 text-sm mb-2">Blood Bank Name *</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange}
                    placeholder="Red Cross Blood Bank Nagpur" required className="hemo-input" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Phone Number *</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                      placeholder="9876543210" required maxLength={10} className="hemo-input" />
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2">City *</label>
                    <input type="text" name="city" value={form.city} onChange={handleChange}
                      placeholder="Nagpur" required className="hemo-input" />
                  </div>
                </div>
                <div>
                  <label className="block text-white/60 text-sm mb-2">Email Address *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange}
                    placeholder="info@bloodbank.com" required className="hemo-input" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Password *</label>
                    <input type="password" name="password" value={form.password} onChange={handleChange}
                      placeholder="••••••••" required className="hemo-input" />
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Confirm Password *</label>
                    <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange}
                      placeholder="••••••••" required className="hemo-input" />
                  </div>
                </div>
              </div>
            </div>

            {/* Blood Stock */}
            <div>
              <h3 className="text-white/70 text-sm font-semibold uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-6 h-px bg-red-800"></span> Initial Blood Stock (Units)
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {bloodGroups.map(bg => (
                  <div key={bg} className="relative">
                    <label className="block text-center text-xs mb-1">
                      <span className="blood-badge text-xs px-2 py-0.5">{bg}</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={bloodStock[bg]}
                      onChange={(e) => handleStockChange(bg, e.target.value)}
                      placeholder="0"
                      className="hemo-input text-center"
                    />
                  </div>
                ))}
              </div>
              <p className="text-white/30 text-xs mt-2">
                Enter current stock (units). You can update this anytime from your dashboard.
              </p>
            </div>

            <button type="submit" disabled={loading}
              className="w-full hemo-btn-primary py-4 text-base rounded-xl">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Registering...
                </span>
              ) : '🏥 Register Blood Bank'}
            </button>
          </form>

          <p className="text-center text-white/40 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-red-400 hover:text-red-300 transition-colors">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
