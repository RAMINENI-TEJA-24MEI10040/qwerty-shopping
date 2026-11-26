'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';

type AuthUser = { id: number; username: string; email: string; role: string } | null;

const AuthContext = createContext<{
  user: AuthUser;
  login: (u: AuthUser) => void;
  logout: () => void;
}>({ user: null, login: () => {}, logout: () => {} });

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser>(null);

  useEffect(() => {
    const saved = localStorage.getItem('qwerty-user');
    if (saved) try { setUser(JSON.parse(saved)); } catch {}
  }, []);

  const login = (u: AuthUser) => {
    setUser(u);
    if (u) localStorage.setItem('qwerty-user', JSON.stringify(u));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('qwerty-user');
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
