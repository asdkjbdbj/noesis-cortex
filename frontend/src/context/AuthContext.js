import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUser } from '../mock';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simula verificação de token no localStorage
    const token = localStorage.getItem('cortex_token');
    if (token) {
      setUser(mockUser);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Mock login
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem('cortex_token', 'mock_token_123');
        setUser(mockUser);
        resolve({ success: true });
      }, 800);
    });
  };

  const register = async (name, email, password) => {
    // Mock register
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem('cortex_token', 'mock_token_123');
        setUser({ ...mockUser, name, email });
        resolve({ success: true });
      }, 800);
    });
  };

  const loginWithGoogle = async () => {
    // Mock Google login
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem('cortex_token', 'mock_token_google');
        setUser(mockUser);
        resolve({ success: true });
      }, 800);
    });
  };

  const loginWithGithub = async () => {
    // Mock GitHub login
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem('cortex_token', 'mock_token_github');
        setUser(mockUser);
        resolve({ success: true });
      }, 800);
    });
  };

  const logout = () => {
    localStorage.removeItem('cortex_token');
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    loginWithGoogle,
    loginWithGithub,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};