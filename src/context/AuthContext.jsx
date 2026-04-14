import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { USERS } from '../data/mockData';

const AuthContext = createContext(null);
const STORAGE_KEY = 'qwipo_user';

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null; }
    catch { return null; }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  // Sync user to localStorage whenever it changes
  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else       localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 700));
    const found = USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found && password.length >= 4) {
      setUser(found);
      setLoading(false);
      return { success: true };
    }
    setError('Invalid email or password.');
    setLoading(false);
    return { success: false };
  }, []);

  const logout = useCallback((onComplete) => {
    setUser(null);
    if (typeof onComplete === 'function') onComplete();
  }, []);

  const isAdmin       = user?.role === 'admin';
  const hasPermission = (perm) => user?.permissions?.includes(perm) ?? false;
  const canEdit       = hasPermission('edit')   || isAdmin;
  const canDelete     = hasPermission('delete') || isAdmin;

  return (
    <AuthContext.Provider value={{ user, loading, error, login, logout, isAdmin, hasPermission, canEdit, canDelete }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
