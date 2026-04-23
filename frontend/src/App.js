import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import RegisterDonor from './pages/RegisterDonor';
import RegisterBloodBank from './pages/RegisterBloodBank';
import Search from './pages/Search';
import DonorDashboard from './pages/DonorDashboard';
import BloodBankDashboard from './pages/BloodBankDashboard';
import AdminDashboard from './pages/AdminDashboard';

function AppRoutes() {
  const { user } = useAuth();

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
        <Route path="/register-donor" element={user ? <Navigate to="/" replace /> : <RegisterDonor />} />
        <Route path="/register-bloodbank" element={user ? <Navigate to="/" replace /> : <RegisterBloodBank />} />
        <Route path="/search" element={<Search />} />
        <Route path="/donor-dashboard" element={
          <ProtectedRoute roles={['donor']}>
            <DonorDashboard />
          </ProtectedRoute>
        } />
        <Route path="/bloodbank-dashboard" element={
          <ProtectedRoute roles={['bloodBank']}>
            <BloodBankDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin-dashboard" element={
          <ProtectedRoute roles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="*" element={
          <div className="min-h-screen hero-bg flex items-center justify-center">
            <div className="text-center">
              <div className="text-8xl mb-4">404</div>
              <h1 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>Page Not Found</h1>
              <a href="/" className="hemo-btn-primary px-6 py-3 rounded-xl inline-block">Go Home</a>
            </div>
          </div>
        } />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}
