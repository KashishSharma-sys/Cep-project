import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const stockColor = (units) => {
  if (units === 0) return 'text-red-400';
  if (units < 5) return 'text-amber-400';
  return 'text-green-400';
};

const stockBg = (units) => {
  if (units === 0) return 'rgba(239,68,68,0.1)';
  if (units < 5) return 'rgba(245,158,11,0.1)';
  return 'rgba(34,197,94,0.1)';
};

const stockBorder = (units) => {
  if (units === 0) return 'rgba(239,68,68,0.2)';
  if (units < 5) return 'rgba(245,158,11,0.2)';
  return 'rgba(34,197,94,0.2)';
};

export default function BloodBankDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [stockForm, setStockForm] = useState({});
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!user || user.role !== 'bloodBank') { navigate('/login'); return; }
    fetchProfile();
  }, [user, navigate]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchProfile = async () => {
    try {
      const { data } = await API.get('/bloodbanks/profile');
      setProfile(data);
      const initial = {};
      bloodGroups.forEach(bg => { initial[bg] = data.bloodStock?.[bg] ?? 0; });
      setStockForm(initial);
    } catch (err) {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleStockUpdate = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    setSaving(true);
    try {
      const { data } = await API.put('/bloodbanks/stock', { bloodStock: stockForm });
      setProfile(data);
      const updated = {};
      bloodGroups.forEach(bg => { updated[bg] = data.bloodStock?.[bg] ?? 0; });
      setStockForm(updated);
      setSuccess('Blood stock updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const totalUnits = profile ? bloodGroups.reduce((sum, bg) => sum + (profile.bloodStock?.[bg] || 0), 0) : 0;
  const availableTypes = profile ? bloodGroups.filter(bg => (profile.bloodStock?.[bg] || 0) > 0).length : 0;
  const criticalTypes = profile ? bloodGroups.filter(bg => (profile.bloodStock?.[bg] || 0) === 0).length : 0;

  if (loading) return (
    <div className="min-h-screen hero-bg pt-16 flex items-center justify-center">
      <div className="text-center">
        <div className="spinner mx-auto mb-4"></div>
        <p className="text-white/40">Loading dashboard...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: '#0f0505' }}>
      <div className="flex pt-16">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 min-h-screen border-r border-white/5 p-4"
          style={{ background: 'rgba(255,255,255,0.02)' }}>
          <div className="pt-4 pb-8 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-3"
              style={{ background: 'linear-gradient(135deg, #c0392b22, #7b1a1322)', border: '1px solid rgba(192,57,43,0.3)' }}>
              🏥
            </div>
            <h3 className="text-white font-semibold text-sm">{profile?.name}</h3>
            <p className="text-white/40 text-xs mt-1">📍 {profile?.city}</p>
          </div>
          <nav className="space-y-1">
            <button onClick={() => setActiveTab('overview')} className={`nav-link w-full ${activeTab === 'overview' ? 'active' : ''}`}>
              <span>📊</span> Overview
            </button>
            <button onClick={() => setActiveTab('stock')} className={`nav-link w-full ${activeTab === 'stock' ? 'active' : ''}`}>
              <span>🩸</span> Update Stock
            </button>
          </nav>
          <div className="mt-auto pt-4">
            <button onClick={() => { logout(); navigate('/'); }}
              className="nav-link w-full text-red-400 hover:text-red-300 hover:bg-red-900/20">
              <span>🚪</span> Logout
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-4 sm:p-8">
          {/* Mobile tabs */}
          <div className="flex gap-2 mb-6 lg:hidden">
            {['overview', 'stock'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 rounded-xl text-sm font-medium capitalize transition-colors ${activeTab === tab ? 'text-white' : 'text-white/50 bg-white/5'}`}
                style={activeTab === tab ? { background: 'linear-gradient(135deg, #c0392b, #7b1a13)' } : {}}>
                {tab === 'overview' ? '📊 Overview' : '🩸 Update Stock'}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Blood Bank Dashboard
                </h1>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="stat-card">
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Total Units</p>
                  <p className="text-4xl font-bold gradient-text">{totalUnits}</p>
                  <p className="text-white/30 text-xs mt-1">across all blood types</p>
                </div>
                <div className="stat-card">
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Blood Types Available</p>
                  <p className="text-4xl font-bold text-green-400">{availableTypes}/8</p>
                  <p className="text-white/30 text-xs mt-1">types in stock</p>
                </div>
                <div className="stat-card">
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Critical (Out of Stock)</p>
                  <p className={`text-4xl font-bold ${criticalTypes > 0 ? 'text-red-400' : 'text-green-400'}`}>{criticalTypes}</p>
                  <p className="text-white/30 text-xs mt-1">blood types</p>
                </div>
              </div>

              {/* Blood Stock Grid */}
              <div className="glass-card p-6">
                <h2 className="text-white font-semibold text-lg mb-5 flex items-center gap-2">
                  <span>🩸</span> Current Blood Stock
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {bloodGroups.map(bg => {
                    const units = profile?.bloodStock?.[bg] ?? 0;
                    return (
                      <div key={bg} className="rounded-xl p-4 text-center transition-all"
                        style={{ background: stockBg(units), border: `1px solid ${stockBorder(units)}` }}>
                        <span className="blood-badge text-base mb-3 block">{bg}</span>
                        <p className={`text-3xl font-bold ${stockColor(units)}`}>{units}</p>
                        <p className="text-white/30 text-xs mt-1">units</p>
                        {units === 0 && <p className="text-red-400 text-xs mt-1 font-semibold">OUT OF STOCK</p>}
                        {units > 0 && units < 5 && <p className="text-amber-400 text-xs mt-1 font-semibold">LOW STOCK</p>}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Info */}
              <div className="glass-card p-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Bank Name', value: profile?.name, icon: '🏥' },
                    { label: 'City', value: profile?.city, icon: '📍' },
                    { label: 'Phone', value: profile?.phone, icon: '📞' },
                    { label: 'Email', value: profile?.email, icon: '📧' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-lg">{item.icon}</span>
                      <div>
                        <p className="text-white/40 text-xs">{item.label}</p>
                        <p className="text-white text-sm font-medium">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'stock' && (
            <div className="max-w-2xl space-y-6">
              <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                Update Blood Stock
              </h1>

              {success && <div className="alert-success"><span>✅</span> {success}</div>}
              {error && <div className="alert-error"><span>⚠️</span> {error}</div>}

              <div className="glass-card p-6">
                <p className="text-white/40 text-sm mb-6">
                  Update the number of available units for each blood group. Changes are saved immediately.
                </p>
                <form onSubmit={handleStockUpdate} className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {bloodGroups.map(bg => (
                      <div key={bg}>
                        <label className="block text-center mb-2">
                          <span className="blood-badge text-sm">{bg}</span>
                        </label>
                        <input
                          type="number"
                          min="0"
                          value={stockForm[bg] ?? ''}
                          onChange={(e) => setStockForm({ ...stockForm, [bg]: e.target.value === '' ? '' : parseInt(e.target.value) || 0 })}
                          className="hemo-input text-center text-lg font-bold"
                          placeholder="0"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <button type="submit" disabled={saving} className="w-full hemo-btn-primary py-4 rounded-xl text-base">
                      {saving ? (
                        <span className="flex items-center justify-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                          Updating...
                        </span>
                      ) : '🩸 Update Stock'}
                    </button>
                  </div>
                </form>
              </div>

              {/* Stock Legend */}
              <div className="glass-card p-5">
                <h3 className="text-white/60 text-sm font-semibold mb-3">Stock Level Legend</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-3"><span className="w-3 h-3 rounded-full bg-green-400"></span><span className="text-white/60">5+ units — Normal stock</span></div>
                  <div className="flex items-center gap-3"><span className="w-3 h-3 rounded-full bg-amber-400"></span><span className="text-white/60">1-4 units — Low stock, replenish soon</span></div>
                  <div className="flex items-center gap-3"><span className="w-3 h-3 rounded-full bg-red-400"></span><span className="text-white/60">0 units — Out of stock</span></div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
