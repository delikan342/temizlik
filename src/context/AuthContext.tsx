import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User;
  login: (password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

const ADMIN_PASSWORD = 'admin123'; // In production, use secure authentication

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User>({ isAuthenticated: false, isAdmin: false });

  const login = (password: string): boolean => {
    if (password === ADMIN_PASSWORD) {
      setUser({ isAuthenticated: true, isAdmin: true });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser({ isAuthenticated: false, isAdmin: false });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};