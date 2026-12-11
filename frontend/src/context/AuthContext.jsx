import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiClient } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('sg_auth_token');
    const storedUser = localStorage.getItem('sg_auth_user');

    if (token && storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        // Clean up any legacy dummy demo client account
        if (parsed.email === 'client@demo.com' || parsed.id === 'usr-client-demo') {
          localStorage.removeItem('sg_auth_token');
          localStorage.removeItem('sg_auth_user');
          setUser(null);
          setLoading(false);
          return;
        }

        // Fix any legacy placeholder number in cached user session
        if (parsed.phone === '+91 98765 43210' || (parsed.email === 'admin@softgrowth.com' && parsed.phone !== '+91 9052743029')) {
          parsed.phone = parsed.email === 'admin@softgrowth.com' ? '+91 9052743029' : '';
          localStorage.setItem('sg_auth_user', JSON.stringify(parsed));
        }

        setUser(parsed);
        // Verify with backend
        apiClient.getMe()
          .then((res) => {
            if (res.user) {
              setUser(res.user);
              localStorage.setItem('sg_auth_user', JSON.stringify(res.user));
            }
          })
          .catch(() => {
            // Token expired or invalid
            localStorage.removeItem('sg_auth_token');
            localStorage.removeItem('sg_auth_user');
            setUser(null);
          })
          .finally(() => setLoading(false));
      } catch (e) {
        setUser(null);
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    try {
      const res = await apiClient.login(email, password);
      if (res.token && res.user) {
        localStorage.setItem('sg_auth_token', res.token);
        localStorage.setItem('sg_auth_user', JSON.stringify(res.user));
        setUser(res.user);
        return res.user;
      }
    } catch (apiErr) {
      // If error is an explicit 401 from backend, throw it
      if (apiErr.message && apiErr.message.includes('Invalid email or password')) {
        throw apiErr;
      }

      // Offline / network fallback
      const normalizedEmail = (email || '').trim().toLowerCase();

      // Demo Admin
      if (normalizedEmail === 'admin@softgrowth.com' && (password === 'admin123' || password === 'admin')) {
        const adminUser = {
          id: 'usr-admin-master',
          name: 'Soft-Growth Admin',
          email: 'admin@softgrowth.com',
          role: 'admin',
          phone: '+91 9052743029',
          locality: 'Studio HQ'
        };
        const token = `sgt_mock_${Date.now()}`;
        localStorage.setItem('sg_auth_token', token);
        localStorage.setItem('sg_auth_user', JSON.stringify(adminUser));
        setUser(adminUser);
        return adminUser;
      }

      // Check locally registered users
      const localUsers = JSON.parse(localStorage.getItem('sg_local_users') || '[]');
      const found = localUsers.find(u => u.email === normalizedEmail && u.password === password);
      if (found) {
        const { password: _, ...safeUser } = found;
        const token = `sgt_user_${Date.now()}`;
        localStorage.setItem('sg_auth_token', token);
        localStorage.setItem('sg_auth_user', JSON.stringify(safeUser));
        setUser(safeUser);
        return safeUser;
      }

      throw new Error(apiErr.message || 'Invalid email or password.');
    }
  };

  const register = async (userData) => {
    try {
      const res = await apiClient.register(userData);
      if (res.token && res.user) {
        localStorage.setItem('sg_auth_token', res.token);
        localStorage.setItem('sg_auth_user', JSON.stringify(res.user));
        setUser(res.user);
        return res.user;
      }
    } catch (apiErr) {
      if (apiErr.message && apiErr.message.includes('already exists')) {
        throw apiErr;
      }

      // Offline / network fallback: save to localStorage
      const normalizedEmail = (userData.email || '').trim().toLowerCase();
      const localUsers = JSON.parse(localStorage.getItem('sg_local_users') || '[]');

      if (localUsers.some(u => u.email === normalizedEmail)) {
        throw new Error('An account with this email already exists.');
      }

      const newUser = {
        id: `usr-${Date.now().toString(36)}`,
        name: userData.name || normalizedEmail.split('@')[0],
        email: normalizedEmail,
        role: 'user',
        phone: userData.phone || '',
        locality: userData.locality || '',
        password: userData.password
      };

      localUsers.push(newUser);
      localStorage.setItem('sg_local_users', JSON.stringify(localUsers));

      const { password: _, ...safeUser } = newUser;
      const token = `sgt_mock_${Date.now()}`;
      localStorage.setItem('sg_auth_token', token);
      localStorage.setItem('sg_auth_user', JSON.stringify(safeUser));
      setUser(safeUser);
      return safeUser;
    }
  };

  const logout = () => {
    localStorage.removeItem('sg_auth_token');
    localStorage.removeItem('sg_auth_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

