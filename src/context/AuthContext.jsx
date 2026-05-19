import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../lib/api';
import { clearSession, readSession, saveSession } from '../lib/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readSession().user);
  const [token, setToken] = useState(() => readSession().token);
  const [loading, setLoading] = useState(true);

  const hydrate = async () => {
    try {
      if (!token) {
        setLoading(false);
        return;
      }
      const { data } = await api.get('/auth/me');
      setUser(data.data.user);
      saveSession(token, data.data.user);
    } catch (err) {
      clearSession();
      setUser(null);
      setToken(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { hydrate(); }, []);

  useEffect(() => {
    const onLogout = () => {
      setUser(null);
      setToken(null);
      clearSession();
    };
    window.addEventListener('shikari:auth:logout', onLogout);
    return () => window.removeEventListener('shikari:auth:logout', onLogout);
  }, []);

  const login = (sessionToken, sessionUser) => {
    setToken(sessionToken);
    setUser(sessionUser);
    saveSession(sessionToken, sessionUser);
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch {}
    clearSession();
    setUser(null);
    setToken(null);
  };

  const value = useMemo(() => ({
    user,
    token,
    loading,
    isAuthenticated: !!token && !!user,
    isAdmin: user?.role === 'admin',
    isStudent: user?.role === 'student',
    login,
    logout,
    setUser,
  }), [user, token, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}