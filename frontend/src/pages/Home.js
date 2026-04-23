import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const stats = [
  { label: 'Registered Donors', value: '50+', icon: '👤' },
  { label: 'Blood Banks', value: '30+', icon: '🏥' },
  { label: 'Cities Covered', value: '12+', icon: '🌆' },
  { label: 'Lives Saved', value: '∞', icon: '❤️' },
];

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const steps = [
  { step: '01', title: 'Register as Donor', desc: 'Create your profile with blood group and city details. It takes less than 2 minutes.', icon: '📝' },
  { step: '02', title: 'Stay Available', desc: 'Update your donation status and last donation date. System auto-manages your availability.', icon: '✅' },
  { step: '03', title: 'Get Matched', desc: 'Recipients search by blood group and city. Your contact details appear instantly.', icon: '🔗' },
  { step: '04', title: 'Save a Life', desc: 'Connect, donate, and become someone\'s hero. Every drop counts.', icon: '🩸' },
];

export default function Home() {
  const { user } = useAuth();

  const getDashboardLink = () => {
    if (!user) return null;
    if (user.role === 'donor') return '/donor-dashboard';
    if (user.role === 'bloodBank') return '/bloodbank-dashboard';
    if (user.role === 'admin') return '/admin-dashboard';
    return null;
  };

  return (
    <div className="min-h-screen" style={{ background: '#0f0505' }}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg pt-16">
        {/* Decorative circles */}
        <div className="absolute top-20 right-10 w-96 h-96 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #c0392b, transparent)' }}></div>
        <div className="absolute bottom-20 left-10 w-64 h-64 rounded-full opacity-8"
          style={{ background: 'radial-gradient(circle, #7b1a13, transparent)' }}></div>
        
        {/* Floating blood drops */}
        {['top-32 left-20', 'top-48 right-32', 'bottom-40 left-1/3', 'top-1/3 right-20'].map((pos, i) => (
          <div key={i} className={`absolute ${pos} text-2xl opacity-20`}
            style={{ animation: `float ${4 + i}s ease-in-out infinite`, animationDelay: `${i * 0.8}s` }}>
            🩸
          </div>
        ))}

        <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm font-medium text-red-300 border border-red-800/40"
            style={{ background: 'rgba(192,57,43,0.1)' }}>
            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></span>
            India's Blood Donation Network
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-6 leading-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            <span className="gradient-text">One Drop</span>
            <br />
            <span className="text-white">Can Save</span>
            <br />
            <span className="text-white/30">a Life</span>
          </h1>

          <p className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
            HemoLink connects blood donors with those in need across India. 
            Find donors by blood group and city, or locate the nearest blood bank — instantly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {user ? (
              <>
                <Link to="/search"
                  className="hemo-btn-primary px-8 py-4 text-base rounded-2xl">
                  🔍 Find Blood Now
                </Link>
                <Link to={getDashboardLink()}
                  className="hemo-btn-outline px-8 py-4 text-base rounded-2xl">
                  Go to Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link to="/register-donor"
                  className="hemo-btn-primary px-8 py-4 text-base rounded-2xl">
                  🩸 Become a Donor
                </Link>
                <Link to="/search"
                  className="hemo-btn-outline px-8 py-4 text-base rounded-2xl">
                  🔍 Find Blood
                </Link>
              </>
            )}
          </div>

          {/* Blood group pills */}
          <div className="mt-14 flex flex-wrap justify-center gap-3">
            {bloodGroups.map(bg => (
              <span key={bg} className="blood-badge text-base">{bg}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="glass-card p-6 text-center hover:border-red-800/30 transition-all">
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="text-3xl font-bold gradient-text mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>{s.value}</div>
              <div className="text-white/40 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              How <span className="gradient-text">HemoLink</span> Works
            </h2>
            <p className="text-white/40 text-lg">Simple steps to connect donors and recipients</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={i} className="glass-card p-6 relative group hover:border-red-800/40 transition-all duration-300">
                <div className="text-5xl font-bold text-white/4 absolute top-4 right-4"
                  style={{ fontFamily: 'Playfair Display, serif' }}>{s.step}</div>
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{s.desc}</p>
                {i < 3 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-red-800 text-2xl z-10">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card p-12 relative overflow-hidden"
            style={{ borderColor: 'rgba(192,57,43,0.2)' }}>
            <div className="absolute inset-0 opacity-5"
              style={{ background: 'radial-gradient(ellipse at center, #c0392b, transparent)' }}></div>
            <div className="relative z-10">
              <div className="text-6xl mb-6">🏥</div>
              <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                Are You a Blood Bank?
              </h2>
              <p className="text-white/50 mb-8 text-lg">
                Register your blood bank on HemoLink to manage your inventory and help 
                people in your city find the blood they need.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register-bloodbank" className="hemo-btn-primary px-8 py-4 rounded-2xl">
                  🏥 Register Blood Bank
                </Link>
                <Link to="/search" className="hemo-btn-outline px-8 py-4 rounded-2xl">
                  Search Donors
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-2xl">🩸</span>
          <span className="font-bold text-lg gradient-text" style={{ fontFamily: 'Playfair Display, serif' }}>HemoLink</span>
        </div>
        <p className="text-white/30 text-sm">Connecting donors, saving lives across India</p>
        <p className="text-white/20 text-xs mt-2">© 2024 HemoLink. Built with ❤️ for humanity.</p>
      </footer>
    </div>
  );
}
