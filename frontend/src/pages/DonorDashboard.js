import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';

export default function DonorDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [form, setForm] = useState({ lastDonationDate: '', city: '', phone: '' });
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    if (!user || user.role !== 'donor') {
      navigate('/login');
      return;
    }
    fetchProfile();
  }, [user, navigate]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchProfile = async () => {
    try {
      const { data } = await API.get('/donors/profile');
      setProfile(data);
      setForm({
        lastDonationDate: data.lastDonationDate ? data.lastDonationDate.split('T')[0] : '',
        city: data.city || '',
        phone: data.phone || '',
      });
    } catch (err) {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);
    try {
      const { data } = await API.put('/donors/profile', {
        lastDonationDate: form.lastDonationDate || null,
        city: form.city,
        phone: form.phone,
      });
      setProfile(data);
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => { logout(); navigate('/'); };

  if (loading) return (
    <div className="min-h-screen hero-bg pt-16 flex items-center justify-center">
      <div className="text-center">
        <div className="spinner mx-auto mb-4"></div>
        <p className="text-white/40">Loading your profile...</p>
      </div>
    </div>
  );

  const daysSinceLastDonation = profile?.lastDonationDate
    ? Math.floor((new Date() - new Date(profile.lastDonationDate)) / (1000 * 60 * 60 * 24))
    : null;

  const nextEligibleDate = profile?.lastDonationDate
    ? new Date(new Date(profile.lastDonationDate).getTime() + 90 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : null;

  return (
    <div className="min-h-screen" style={{ background: '#0f0505' }}>
      <div className="flex pt-16">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 min-h-screen border-r border-white/5 p-4"
          style={{ background: 'rgba(255,255,255,0.02)' }}>
          <div className="pt-4 pb-8">
            <div className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl text-white mx-auto mb-3"
              style={{ background: 'linear-gradient(135deg, #c0392b, #7b1a13)' }}>
              {profile?.name?.charAt(0).toUpperCase()}
            </div>
            <h3 className="text-white font-semibold text-center">{profile?.name}</h3>
            <p className="text-white/40 text-xs text-center mt-1">{profile?.email}</p>
            <div className="flex justify-center mt-3">
              <span className="blood-badge">{profile?.bloodGroup}</span>
            </div>
          </div>

          <nav className="space-y-1">
            <button onClick={() => setActiveTab('profile')} className={`nav-link w-full ${activeTab === 'profile' ? 'active' : ''}`}>
              <span>👤</span> My Profile
            </button>
            <button onClick={() => setActiveTab('update')} className={`nav-link w-full ${activeTab === 'update' ? 'active' : ''}`}>
              <span>✏️</span> Update Info
            </button>
          </nav>

          <div className="mt-auto pt-4">
            <button onClick={handleLogout}
              className="nav-link w-full text-red-400 hover:text-red-300 hover:bg-red-900/20">
              <span>🚪</span> Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-8">
          {/* Mobile tabs */}
          <div className="flex gap-2 mb-6 lg:hidden">
            {['profile', 'update'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 rounded-xl text-sm font-medium capitalize transition-colors ${activeTab === tab ? 'text-white' : 'text-white/50 bg-white/5'}`}
                style={activeTab === tab ? { background: 'linear-gradient(135deg, #c0392b, #7b1a13)' } : {}}>
                {tab === 'profile' ? '👤 Profile' : '✏️ Update'}
              </button>
            ))}
          </div>

          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                Donor Dashboard
              </h1>

              {/* Status cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="stat-card">
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Status</p>
                  {profile?.status === 'available' ? (
                    <span className="status-available text-sm">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                      Available to Donate
                    </span>
                  ) : (
                    <span className="status-unavailable text-sm">
                      <span className="w-2 h-2 rounded-full bg-red-400"></span>
                      Unavailable
                    </span>
                  )}
                </div>
                <div className="stat-card">
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Days Since Last Donation</p>
                  <p className="text-2xl font-bold text-white">
                    {daysSinceLastDonation !== null ? daysSinceLastDonation : '—'}
                    {daysSinceLastDonation !== null && <span className="text-sm font-normal text-white/40 ml-1">days</span>}
                  </p>
                </div>
                <div className="stat-card">
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Next Eligible Date</p>
                  <p className="text-white text-sm font-medium">{nextEligibleDate || 'Eligible now'}</p>
                </div>
              </div>

              {/* Profile details */}
              <div className="glass-card p-6">
                <h2 className="text-white font-semibold text-lg mb-5 flex items-center gap-2">
                  <span>📋</span> Profile Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {[
                    { label: 'Full Name', value: profile?.name, icon: '👤' },
                    { label: 'Email', value: profile?.email, icon: '📧' },
                    { label: 'Phone', value: profile?.phone, icon: '📞' },
                    { label: 'City', value: profile?.city, icon: '📍' },
                    { label: 'Blood Group', value: profile?.bloodGroup, icon: '🩸' },
                    { label: 'Last Donation', value: profile?.lastDonationDate ? new Date(profile.lastDonationDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Never donated', icon: '📅' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                      <span className="text-xl">{item.icon}</span>
                      <div>
                        <p className="text-white/40 text-xs mb-1">{item.label}</p>
                        <p className="text-white font-medium">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Info card */}
              <div className="glass-card p-5 flex gap-4"
                style={{ borderColor: 'rgba(59,130,246,0.2)' }}>
                <span className="text-2xl">ℹ️</span>
                <div>
                  <p className="text-blue-300 font-semibold mb-1">Automatic Status Management</p>
                  <p className="text-white/40 text-sm">
                    Your availability status is automatically calculated based on your last donation date. 
                    If you donated within 90 days, you'll be marked as unavailable until you're eligible again.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'update' && (
            <div className="max-w-lg space-y-6">
              <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                Update Profile
              </h1>

              {success && <div className="alert-success"><span>✅</span> {success}</div>}
              {error && <div className="alert-error"><span>⚠️</span> {error}</div>}

              <div className="glass-card p-6">
                <form onSubmit={handleUpdate} className="space-y-5">
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Last Donation Date</label>
                    <input
                      type="date"
                      value={form.lastDonationDate}
                      onChange={(e) => setForm({ ...form, lastDonationDate: e.target.value })}
                      max={new Date().toISOString().split('T')[0]}
                      className="hemo-input"
                    />
                    <p className="text-white/30 text-xs mt-1">
                      Status will auto-update: within 90 days = unavailable, else = available
                    </p>
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2">City</label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="Your city"
                      className="hemo-input"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="10-digit phone"
                      maxLength={10}
                      className="hemo-input"
                    />
                  </div>
                  <button type="submit" disabled={saving} className="w-full hemo-btn-primary py-3 rounded-xl">
                    {saving ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        Saving...
                      </span>
                    ) : 'Save Changes'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
