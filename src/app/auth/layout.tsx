'use client';

import { usePathname } from 'next/navigation';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/auth/login';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* 배경 데코레이션 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {isLoginPage ? (
        <div className="relative w-full">{children}</div>
      ) : (
        <div className="relative w-full max-w-md px-4 py-12">
          <div className="space-y-8">
            {/* 헤더 */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mb-4 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                워크이지
              </h1>
              <p className="mt-3 text-gray-600 font-medium">
                스케줄 관리 및 팀 커뮤니케이션
              </p>
            </div>

            {/* 폼 카드 */}
            <div className="bg-white rounded-2xl shadow-xl shadow-blue-100/50 border border-blue-100/50 p-8">
              {children}
            </div>

            {/* 푸터 */}
            <div className="text-center">
              <p className="text-xs text-gray-500">
                안전하고 편리한 일정 관리를 시작하세요
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
