'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/features/auth/hooks/useAuth';

export default function Home() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    // 클라이언트 사이드에서만 실행하고, 로딩이 끝난 후에만 리다이렉트
    if (isClient && !isLoading) {
      if (isAuthenticated && user) {
        router.push('/dashboard');
      } else if (!isAuthenticated) {
        router.push('/auth/login');
      }
    }
  }, [isClient, isAuthenticated, user, isLoading, router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <div className="inline-block w-8 h-8 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin"></div>
        <p className="text-gray-600 mt-4">로딩 중...</p>
      </div>
    </div>
  );
}
