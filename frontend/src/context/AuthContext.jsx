import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('site_builder_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const signup = async (name, email, password) => {
    console.log('[Frontend Auth] Initiating signup request to http://localhost:5000/api/auth/signup with payload:', { name, email });
    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      console.log(`[Frontend Auth] Signup response received with HTTP status: ${response.status}`);
      const data = await response.json();

      if (!response.ok) {
        console.warn('[Frontend Auth] Signup unsuccessful:', data.message || 'Signup failed');
        throw new Error(data.message || 'Signup failed');
      }

      console.log('[Frontend Auth] Signup successful:', data);
      return data;
    } catch (error) {
      console.error('[Frontend Auth] Fetch error encountered during signup:', error);
      throw error;
    }
  };

  const login = async (email, password) => {
    console.log('[Frontend Auth] Initiating login request to http://localhost:5000/api/auth/login for:', email);
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      console.log(`[Frontend Auth] Login response received with HTTP status: ${response.status}`);
      const data = await response.json();

      if (!response.ok) {
        console.warn('[Frontend Auth] Login unsuccessful:', data.message || 'Login failed');
        throw new Error(data.message || 'Login failed');
      }

      // Store in localStorage
      localStorage.setItem('site_builder_user', JSON.stringify(data));
      setUser(data);
      console.log('[Frontend Auth] Login successful, user session stored:', data);
      return data;
    } catch (error) {
      console.error('[Frontend Auth] Fetch error encountered during login:', error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('site_builder_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
