import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { setToken } from '../api/axiosInstance';
import * as authApi from '../api/authApi';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // Swallow errors — we always clear local state
    }
    setToken(null);
    setUser(null);
  }, []);

  // Restore session on app mount via httpOnly refresh cookie
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const { accessToken, user } = await authApi.refresh();
        setToken(accessToken);
        setUser(user);
      } catch {
        // No valid session — user must log in
      } finally {
        setLoading(false);
      }
    };
    restoreSession();
  }, []);

  // Listen for forced logout events dispatched by the Axios interceptor
  useEffect(() => {
    window.addEventListener('auth:logout', logout);
    return () => window.removeEventListener('auth:logout', logout);
  }, [logout]);

  const login = async (credentials) => {
    const res = await authApi.login(credentials);
    setToken(res.accessToken);
    setUser(res.user);
    return res.user;
  };

  const register = async (data) => {
    const res = await authApi.register(data);
    setToken(res.accessToken);
    setUser(res.user);
    return res.user;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider');
  return ctx;
};
