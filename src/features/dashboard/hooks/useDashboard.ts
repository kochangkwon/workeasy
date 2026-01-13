import { useEffect, useState } from 'react';
import { getDashboardUser } from '../api';
import type { DashboardUser } from '../types';

export function useDashboard() {
  const [user, setUser] = useState<DashboardUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const dashboardUser = await getDashboardUser();

        if (!dashboardUser) {
          setError('사용자 정보를 불러올 수 없습니다');
          return;
        }

        setUser(dashboardUser);
      } catch (err) {
        const message = err instanceof Error ? err.message : '오류가 발생했습니다';
        setError(message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, []);

  return { user, isLoading, error };
}
