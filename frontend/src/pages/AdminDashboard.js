import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [donors, setDonors] = useState([]);
  const [bloodBanks, setBloodBanks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [filterBG, setFilterBG] = useState('');
  const [filterCity, setFilterCity] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') { navigate('/login'); return; }
    fetchAll();
  }, [user, navigate]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchAll = async () => {
    try {
      const [donorRes, bankRes, statsRes] = await Promise.all([
        API.get('/admin/users?role=donor'),
        API.get('/admin/users?role=bloodBank'),
        API.get('/admin/stats'),
      ]);
      setDonors(donorRes.data);
      setBloodBanks(bankRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      await API.delete(`/admin/users/${id}`);
      setDonors(d => d.filter(u => u._id !== id));
      setBloodBanks(b => b.filter(u => u._id !== id));
      await API.get('/admin/stats').then(r => setStats(r.data));
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    } finally {
      setDeletingId(null);
    }
  };

  const filteredDonors = donors.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.city?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchBG = filterBG ? d.bloodGroup === filterBG : true;
    const matchCity = filterCity ? d.city?.toLowerCase().includes(filterCity.toLowerCase()) : true;
    return matchSearch && matchBG && matchCity;
  });

  const filteredBanks = bloodBanks.filter(b =>
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.city?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="min-h-screen hero-bg pt-16 flex items-center justify-center">
      <div className="text-center">
        <div className="spinner mx-auto mb-4"></div>
        <p className="text-white/40">Loading admin dashboard...</p>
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
              style={{ background: 'linear-gradient(135deg, #c0392b, #7b1a13)' }}>
              ⚙️
            </div>
            <h3 className="text-white font-semibold">Admin Panel</h3>
            <p className="text-white/40 text-xs mt-1">HemoLink Control</p>
          </div>
          <nav className="space-y-1">
            {['overview', 'donors', 'bloodbanks'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`nav-link w-full ${activeTab === tab ? 'active' : ''}`}>
                <span>{tab === 'overview' ? '📊' : tab === 'donors' ? '👥' : '🏥'}</span>
                {tab === 'overview' ? 'Overview' : tab === 'donors' ? `Donors (${donors.length})` : `Blood Banks (${bloodBanks.length})`}
              </button>
            ))}
          </nav>
          <div className="mt-auto pt-4">
            <button onClick={() => { logout(); navigate('/'); }}
              className="nav-link w-full text-red-400 hover:text-red-300 hover:bg-red-900/20">
              <span>🚪</span> Logout
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-4 sm:p-8 overflow-x-hidden">
          {/* Mobile tabs */}
          <div className="flex gap-2 mb-6 lg:hidden overflow-x-auto pb-1">
            {['overview', 'donors', 'bloodbanks'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium capitalize transition-colors ${activeTab === tab ? 'text-white' : 'text-white/50 bg-white/5'}`}
                style={activeTab === tab ? { background: 'linear-gradient(135deg, #c0392b, #7b1a13)' } : {}}>
                {tab === 'overview' ? '📊' : tab === 'donors' ? '👥' : '🏥'} {tab}
              </button>
            ))}
          </div>

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && stats && (
            <div className="space-y-6">
              <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                Admin Overview
              </h1>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Total Donors', value: stats.totalDonors, icon: '👥', color: 'text-blue-400' },
                  { label: 'Available Donors', value: stats.availableDonors, icon: '✅', color: 'text-green-400' },
                  { label: 'Unavailable', value: stats.unavailableDonors, icon: '⏳', color: 'text-amber-400' },
                  { label: 'Blood Banks', value: stats.totalBanks, icon: '🏥', color: 'text-red-400' },
                ].map((s, i) => (
                  <div key={i} className="stat-card">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{s.icon}</span>
                      <p className="text-white/40 text-xs uppercase tracking-wider">{s.label}</p>
                    </div>
                    <p className={`text-4xl font-bold ${s.color}`}>{s.value}</p>
                  </div>
                ))}
              </div>

              {/* Blood Group Distribution */}
              <div className="glass-card p-6">
                <h2 className="text-white font-semibold text-lg mb-5">Donors by Blood Group</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {bloodGroups.map(bg => (
                    <div key={bg} className="rounded-xl p-4 text-center"
                      style={{ background: 'rgba(192,57,43,0.08)', border: '1px solid rgba(192,57,43,0.15)' }}>
                      <span className="blood-badge text-sm mb-2 block">{bg}</span>
                      <p className="text-3xl font-bold text-white">{stats.donorsByBloodGroup?.[bg] || 0}</p>
                      <p className="text-white/30 text-xs">donors</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* DONORS TAB */}
          {activeTab === 'donors' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Donors ({filteredDonors.length})
                </h1>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input type="text" placeholder="🔍 Search name, email, city..."
                  value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="hemo-input" />
                <select value={filterBG} onChange={e => setFilterBG(e.target.value)} className="hemo-input">
                  <option value="">All Blood Groups</option>
                  {bloodGroups.map(bg => <option key={bg} value={bg} style={{ background: '#1a0808' }}>{bg}</option>)}
                </select>
                <input type="text" placeholder="Filter by city..."
                  value={filterCity} onChange={e => setFilterCity(e.target.value)} className="hemo-input" />
              </div>

              <div className="glass-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="hemo-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Blood</th>
                        <th>City</th>
                        <th>Phone</th>
                        <th>Status</th>
                        <th>Last Donation</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredDonors.length === 0 ? (
                        <tr><td colSpan={7} className="text-center py-8 text-white/30">No donors found</td></tr>
                      ) : filteredDonors.map(donor => (
                        <tr key={donor._id}>
                          <td>
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                                style={{ background: 'linear-gradient(135deg, #c0392b, #7b1a13)' }}>
                                {donor.name?.charAt(0)}
                              </div>
                              <div>
                                <p className="text-white text-sm font-medium">{donor.name}</p>
                                <p className="text-white/30 text-xs">{donor.email}</p>
                              </div>
                            </div>
                          </td>
                          <td><span className="blood-badge text-xs">{donor.bloodGroup}</span></td>
                          <td><span className="text-white/70 text-sm">{donor.city}</span></td>
                          <td><span className="text-white/70 text-sm">{donor.phone}</span></td>
                          <td>
                            {donor.status === 'available'
                              ? <span className="status-available">✅ Available</span>
                              : <span className="status-unavailable">⏳ Unavailable</span>}
                          </td>
                          <td>
                            <span className="text-white/50 text-xs">
                              {donor.lastDonationDate ? new Date(donor.lastDonationDate).toLocaleDateString('en-IN') : 'Never'}
                            </span>
                          </td>
                          <td>
                            <button
                              onClick={() => handleDelete(donor._id, donor.name)}
                              disabled={deletingId === donor._id}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-400 border border-red-800/30 hover:bg-red-900/20 transition-colors disabled:opacity-50">
                              {deletingId === donor._id ? '...' : '🗑 Delete'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* BLOOD BANKS TAB */}
          {activeTab === 'bloodbanks' && (
            <div className="space-y-6">
              <h1 className="text-3xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                Blood Banks ({filteredBanks.length})
              </h1>
              <input type="text" placeholder="🔍 Search blood banks..."
                value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="hemo-input max-w-sm" />

              <div className="glass-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="hemo-table">
                    <thead>
                      <tr>
                        <th>Blood Bank</th>
                        <th>City</th>
                        <th>Phone</th>
                        <th>Total Stock</th>
                        <th>Stock Details</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBanks.length === 0 ? (
                        <tr><td colSpan={6} className="text-center py-8 text-white/30">No blood banks found</td></tr>
                      ) : filteredBanks.map(bank => {
                        const total = bloodGroups.reduce((s, bg) => s + (bank.bloodStock?.[bg] || 0), 0);
                        return (
                          <tr key={bank._id}>
                            <td>
                              <div className="flex items-center gap-2">
                                <span className="text-xl">🏥</span>
                                <div>
                                  <p className="text-white text-sm font-medium">{bank.name}</p>
                                  <p className="text-white/30 text-xs">{bank.email}</p>
                                </div>
                              </div>
                            </td>
                            <td><span className="text-white/70 text-sm">{bank.city}</span></td>
                            <td><span className="text-white/70 text-sm">{bank.phone}</span></td>
                            <td>
                              <span className={`font-bold text-lg ${total > 20 ? 'text-green-400' : total > 5 ? 'text-amber-400' : 'text-red-400'}`}>
                                {total}
                              </span>
                              <span className="text-white/30 text-xs ml-1">units</span>
                            </td>
                            <td>
                              <div className="flex flex-wrap gap-1">
                                {bloodGroups.filter(bg => (bank.bloodStock?.[bg] || 0) > 0).map(bg => (
                                  <span key={bg} className="text-xs px-1.5 py-0.5 rounded text-white/70"
                                    style={{ background: 'rgba(192,57,43,0.15)', border: '1px solid rgba(192,57,43,0.2)' }}>
                                    {bg}:{bank.bloodStock[bg]}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td>
                              <button
                                onClick={() => handleDelete(bank._id, bank.name)}
                                disabled={deletingId === bank._id}
                                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-red-400 border border-red-800/30 hover:bg-red-900/20 transition-colors disabled:opacity-50">
                                {deletingId === bank._id ? '...' : '🗑 Delete'}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
