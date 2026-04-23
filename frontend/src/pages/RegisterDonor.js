import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function RegisterDonor() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    phone: '', bloodGroup: '', city: '', lastDonationDate: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { registerDonor } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      return setError('Passwords do not match');
    }
    if (form.password.length < 6) {
      return setError('Password must be at least 6 characters');
    }
    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      return setError('Phone must be 10 digits starting with 6, 7, 8, or 9');
    }

    setLoading(true);
    try {
      const { confirmPassword, ...submitData } = form;
      await registerDonor({
        ...submitData,
        lastDonationDate: submitData.lastDonationDate || null,
      });
      navigate('/donor-dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen hero-bg pt-20 pb-10 px-4">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full text-3xl mb-4"
            style={{ background: 'linear-gradient(135deg, #c0392b22, #7b1a1322)', border: '1px solid rgba(192,57,43,0.3)' }}>
            👤
          </div>
          <h1 className="text-4xl font-bold text-white mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
            Become a Donor
          </h1>
          <p className="text-white/40">Register to save lives in your community</p>
        </div>

        <div className="glass-card p-8">
          {error && (
            <div className="alert-error mb-6">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white/60 text-sm mb-2">Full Name *</label>
                <input type="text" name="name" value={form.name} onChange={handleChange}
                  placeholder="Rahul Sharma" required className="hemo-input" />
              </div>
              <div>
                <label className="block text-white/60 text-sm mb-2">Phone Number *</label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                  placeholder="9876543210" required maxLength={10} className="hemo-input" />
              </div>
            </div>

            <div>
              <label className="block text-white/60 text-sm mb-2">Email Address *</label>
              <input type="email" name="email" value={form.email} onChange={handleChange}
                placeholder="rahul@gmail.com" required className="hemo-input" />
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white/60 text-sm mb-2">Blood Group *</label>
                <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange} required className="hemo-input">
                  <option value="">Select Blood Group</option>
                  {bloodGroups.map(bg => (
                    <option key={bg} value={bg} style={{ background: '#1a0808' }}>{bg}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-white/60 text-sm mb-2">City *</label>
                <input type="text" name="city" value={form.city} onChange={handleChange}
                  placeholder="Nagpur" required className="hemo-input" />
              </div>
            </div>

            <div>
              <label className="block text-white/60 text-sm mb-2">
                Last Donation Date <span className="text-white/30">(optional)</span>
              </label>
              <input type="date" name="lastDonationDate" value={form.lastDonationDate} onChange={handleChange}
                max={new Date().toISOString().split('T')[0]} className="hemo-input" />
              <p className="text-white/30 text-xs mt-1">
                If within 90 days, your status will be set to unavailable automatically.
              </p>
            </div>

            <button type="submit" disabled={loading}
              className="w-full hemo-btn-primary py-4 text-base rounded-xl mt-2">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Registering...
                </span>
              ) : '🩸 Register as Donor'}
            </button>
          </form>

          <p className="text-center text-white/40 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-red-400 hover:text-red-300 transition-colors">Sign In</Link>
          </p>
          <p className="text-center text-white/30 text-sm mt-2">
            Are you a blood bank?{' '}
            <Link to="/register-bloodbank" className="text-red-400 hover:text-red-300 transition-colors">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
