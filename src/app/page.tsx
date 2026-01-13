'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { signOut } from '@/features/auth/api';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await signOut();
      toast({
        description: '로그아웃되었습니다',
      });
      router.push('/auth/login');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : '로그아웃에 실패했습니다';
      toast({
        description: message,
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="max-w-md w-full px-4">
        {isAuthenticated ? (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold">워크이지</h1>
              <p className="mt-2 text-gray-600">
                스케줄 관리 및 팀 커뮤니케이션 도구
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
              <div className="text-center">
                <p className="text-sm text-gray-600">로그인된 이메일</p>
                <p className="text-lg font-semibold mt-1">{user?.email}</p>
              </div>

              <Button onClick={handleLogout} variant="destructive" className="w-full gap-2">
                <LogOut className="w-4 h-4" />
                로그아웃
              </Button>

              <p className="text-sm text-center text-gray-600">
                인증 시스템이 성공적으로 구현되었습니다.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold">워크이지</h1>
              <p className="mt-2 text-gray-600">
                스케줄 관리 및 팀 커뮤니케이션 도구
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
              <p className="text-center text-gray-600">
                계정에 로그인하여 시작하세요
              </p>
              <Button
                onClick={() => router.push('/auth/login')}
                className="w-full"
              >
                로그인
              </Button>
              <Button
                onClick={() => router.push('/auth/signup')}
                variant="outline"
                className="w-full"
              >
                회원가입
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
