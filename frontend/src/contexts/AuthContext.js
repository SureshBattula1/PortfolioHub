import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUser } from '../data/mock';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in (mock implementation)
    const savedUser = localStorage.getItem('portfolioUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Mock login - in real app, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (email === 'demo@example.com' && password === 'demo123') {
        const userData = { ...mockUser, email };
        setUser(userData);
        localStorage.setItem('portfolioUser', JSON.stringify(userData));
        return { success: true };
      } else {
        return { success: false, error: 'Invalid credentials' };
      }
    } catch (error) {
      return { success: false, error: 'Login failed' };
    }
  };

  const register = async (userData) => {
    try {
      // Mock registration - in real app, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser = {
        ...mockUser,
        name: userData.name,
        email: userData.email,
        id: Date.now()
      };
      
      setUser(newUser);
      localStorage.setItem('portfolioUser', JSON.stringify(newUser));
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Registration failed' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('portfolioUser');
  };

  const updateSubscription = (planId) => {
    if (user) {
      const updatedUser = {
        ...user,
        subscription: {
          ...user.subscription,
          plan: planId,
          expiresAt: new Date(Date.now() + (planId === 'yearly' ? 365 : planId === 'sixmonth' ? 180 : 30) * 24 * 60 * 60 * 1000).toISOString()
        }
      };
      setUser(updatedUser);
      localStorage.setItem('portfolioUser', JSON.stringify(updatedUser));
    }
  };

  const updatePortfolio = (portfolioData) => {
    if (user) {
      const updatedUser = {
        ...user,
        portfolio: {
          ...user.portfolio,
          ...portfolioData
        }
      };
      setUser(updatedUser);
      localStorage.setItem('portfolioUser', JSON.stringify(updatedUser));
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateSubscription,
    updatePortfolio
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};