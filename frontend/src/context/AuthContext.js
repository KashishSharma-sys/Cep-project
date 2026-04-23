import React, { createContext, useContext, useState, useEffect } from 'react';
import API from '../utils/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('hemolink_user');
    const token = localStorage.getItem('hemolink_token');
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const { data } = await API.post('/auth/login', { email, password });
    localStorage.setItem('hemolink_token', data.token);
    localStorage.setItem('hemolink_user', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const registerDonor = async (formData) => {
    const { data } = await API.post('/auth/register/donor', formData);
    localStorage.setItem('hemolink_token', data.token);
    localStorage.setItem('hemolink_user', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const registerBloodBank = async (formData) => {
    const { data } = await API.post('/auth/register/bloodbank', formData);
    localStorage.setItem('hemolink_token', data.token);
    localStorage.setItem('hemolink_user', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('hemolink_token');
    localStorage.removeItem('hemolink_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, registerDonor, registerBloodBank, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
