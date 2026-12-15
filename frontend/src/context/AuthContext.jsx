import { useCallback, useEffect, useMemo, useState } from 'react';
import { AuthContext } from './authContextInstance';
import { getUserProfile } from '../services/authService';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(() =>
    Boolean(localStorage.getItem('token'))
  );

  useEffect(() => {
    if (!token) {
      return undefined;
    }

    let isMounted = true;
    getUserProfile()
      .then((data) => {
        if (isMounted) {
          setUser(data.user);
        }
      })
      .catch(() => {
        if (isMounted) {
          localStorage.removeItem('token');
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [token]);

  const login = useCallback((authData) => {
    if (authData?.token) {
      localStorage.setItem('token', authData.token);
      setToken(authData.token);
    }
    if (authData?.user) {
      setUser(authData.user);
    }
    setLoading(false);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setLoading(false);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(user && token),
      login,
      logout,
    }),
    [user, token, loading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
