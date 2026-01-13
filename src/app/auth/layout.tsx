'use client';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md px-4 py-12">
        <div className="space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold">워크이지</h1>
            <p className="mt-2 text-gray-600">
              스케줄 관리 및 팀 커뮤니케이션 도구
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
