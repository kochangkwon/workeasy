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
    // 클라이언트 사이드에서만 실행하고, 로딩이 완전히 끝난 후에만 리다이렉트 체크
    if (isClient && !isLoading) {
      // 약간의 딜레이를 주어 AuthProvider의 초기화가 완료되도록 보장
      const timer = setTimeout(() => {
        // 에러가 있는 경우(예: 프로필 조회 실패)는 로그인으로 튕기지 말고 에러 화면을 보여줍니다.
        if (!user && !error) {
          router.push('/auth/login');
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [isClient, isLoading, user, error, router]);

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
