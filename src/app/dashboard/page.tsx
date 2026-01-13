'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout, ManagerDashboard, EmployeeDashboard } from '@/features/dashboard/components';
import { useDashboard } from '@/features/dashboard/hooks';
import type { DashboardUser } from '@/features/dashboard/types';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading, error } = useDashboard();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && !isLoading && !user) {
      router.push('/auth/login');
    }
  }, [isClient, isLoading, user, router]);

  if (!isClient || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin"></div>
          <p className="text-gray-600 mt-4">로딩 중...</p>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <p className="text-red-600">{error || '사용자 정보를 불러올 수 없습니다'}</p>
        </div>
      </div>
    );
  }

  const dashboardUser = user as DashboardUser;

  return (
    <DashboardLayout user={dashboardUser}>
      {dashboardUser.role === 'manager' ? (
        <ManagerDashboard user={dashboardUser} />
      ) : (
        <EmployeeDashboard user={dashboardUser} />
      )}
    </DashboardLayout>
  );
}
