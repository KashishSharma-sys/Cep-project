import React, { useState } from 'react';
import API from '../utils/api';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const indianCities = [
  'Nagpur', 'Mumbai', 'Pune', 'Delhi', 'Hyderabad', 'Chennai',
  'Kolkata', 'Bengaluru', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow',
  'Bhopal', 'Chandigarh', 'Indore', 'Patna', 'Coimbatore', 'Vadodara',
];

export default function Search() {
  const [form, setForm] = useState({ bloodGroup: '', city: '' });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setSearched(false);
    try {
      const { data } = await API.get('/donors/search', { params: form });
      setResults(data);
      setSearched(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="min-h-screen hero-bg pt-20 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-white mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            Find <span className="gradient-text">Blood</span>
          </h1>
          <p className="text-white/40 text-lg">
            Search for available donors or blood banks in your city
          </p>
        </div>

        {/* Search Form */}
        <div className="glass-card p-8 mb-8">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-white/60 text-sm mb-2">Blood Group</label>
              <select
                name="bloodGroup"
                value={form.bloodGroup}
                onChange={handleChange}
                required
                className="hemo-input"
              >
                <option value="">Select Blood Group</option>
                {bloodGroups.map(bg => (
                  <option key={bg} value={bg} style={{ background: '#1a0808' }}>{bg}</option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-white/60 text-sm mb-2">City</label>
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Enter city name..."
                required
                list="city-list"
                className="hemo-input"
              />
              <datalist id="city-list">
                {indianCities.map(c => <option key={c} value={c} />)}
              </datalist>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="hemo-btn-primary px-8 py-3 rounded-xl w-full sm:w-auto"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Searching...
                  </span>
                ) : '🔍 Search'}
              </button>
            </div>
          </form>
        </div>

        {error && (
          <div className="alert-error mb-6">
            <span>⚠️</span> {error}
          </div>
        )}

        {/* Results */}
        {searched && results && (
          <div>
            {/* Result type banner */}
            <div className="flex items-center gap-3 mb-6">
              {results.type === 'donors' ? (
                <div className="flex items-center gap-3">
                  <span className="text-2xl">👥</span>
                  <div>
                    <p className="text-white font-semibold text-lg">
                      {results.results.length} Available Donor{results.results.length !== 1 ? 's' : ''} Found
                    </p>
                    <p className="text-white/40 text-sm">
                      Showing {form.bloodGroup} donors in {form.city}
                    </p>
                  </div>
                </div>
              ) : results.results.length > 0 ? (
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🏥</span>
                  <div>
                    <p className="text-white font-semibold text-lg">
                      No donors found — showing {results.results.length} Blood Bank{results.results.length !== 1 ? 's' : ''}
                    </p>
                    <p className="text-white/40 text-sm">
                      Blood banks in {form.city} with {form.bloodGroup} stock available
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="text-2xl">😔</span>
                  <div>
                    <p className="text-white font-semibold text-lg">No results found</p>
                    <p className="text-white/40 text-sm">
                      No available donors or blood banks found in {form.city} for {form.bloodGroup}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Fallback notice */}
            {results.type === 'bloodBanks' && results.results.length > 0 && (
              <div className="mb-4 p-4 rounded-xl text-amber-300 text-sm flex items-start gap-2"
                style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)' }}>
                <span>ℹ️</span>
                <span>
                  No available donors were found for <strong>{form.bloodGroup}</strong> in <strong>{form.city}</strong>.
                  Showing blood banks in the area with stock available.
                </span>
              </div>
            )}

            {/* Donor Cards */}
            {results.type === 'donors' && results.results.length > 0 && (
              <div className="grid md:grid-cols-2 gap-4">
                {results.results.map((donor) => (
                  <div key={donor._id} className="glass-card p-5 hover:border-red-800/30 transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-lg"
                          style={{ background: 'linear-gradient(135deg, #c0392b, #7b1a13)' }}>
                          {donor.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="text-white font-semibold">{donor.name}</h3>
                          <p className="text-white/40 text-sm">📍 {donor.city}</p>
                        </div>
                      </div>
                      <span className="blood-badge">{donor.bloodGroup}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="status-available">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                        Available
                      </span>
                      <a href={`tel:${donor.phone}`}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
                        style={{ background: 'linear-gradient(135deg, #c0392b, #7b1a13)' }}>
                        📞 {donor.phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Blood Bank Cards */}
            {results.type === 'bloodBanks' && results.results.length > 0 && (
              <div className="grid md:grid-cols-2 gap-4">
                {results.results.map((bank) => (
                  <div key={bank._id} className="glass-card p-5 hover:border-amber-800/30 transition-all duration-300"
                    style={{ borderColor: 'rgba(217,119,6,0.2)' }}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                          style={{ background: 'rgba(217,119,6,0.15)', border: '1px solid rgba(217,119,6,0.3)' }}>
                          🏥
                        </div>
                        <div>
                          <h3 className="text-white font-semibold">{bank.name}</h3>
                          <p className="text-white/40 text-sm">📍 {bank.city}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold text-amber-300"
                        style={{ background: 'rgba(217,119,6,0.1)', border: '1px solid rgba(217,119,6,0.2)' }}>
                        🩸 {bank.availableUnits} units of {form.bloodGroup}
                      </div>
                      <a href={`tel:${bank.phone}`}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
                        style={{ background: 'linear-gradient(135deg, #d97706, #92400e)' }}>
                        📞 {bank.phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Empty state */}
            {results.results.length === 0 && (
              <div className="glass-card p-12 text-center">
                <div className="text-6xl mb-4">😔</div>
                <h3 className="text-white text-xl font-semibold mb-2">No Results Found</h3>
                <p className="text-white/40 mb-6">
                  We couldn't find any available donors or blood banks in {form.city} for {form.bloodGroup}.
                </p>
                <p className="text-white/30 text-sm">
                  Try searching in a nearby city or check back later as our network grows daily.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Initial state */}
        {!searched && !loading && (
          <div className="glass-card p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-white text-xl font-semibold mb-2">Search for Blood</h3>
            <p className="text-white/40">
              Select a blood group and enter a city to find available donors or blood banks near you.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {bloodGroups.map(bg => (
                <button key={bg} onClick={() => setForm({ ...form, bloodGroup: bg })}
                  className="blood-badge cursor-pointer hover:scale-105 transition-transform">
                  {bg}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
