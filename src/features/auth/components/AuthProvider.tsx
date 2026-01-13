'use client';

import { useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getCurrentUser } from '../api';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, setLoading, setError } = useAuth();

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        setLoading(true);
        const user = await getCurrentUser();
        if (user) {
          setUser(user);
        }
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Authentication failed';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, [setUser, setLoading, setError]);

  return <>{children}</>;
}
