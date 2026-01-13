'use client';

import { LoginForm } from '@/features/auth/components/LoginForm';

export default function LoginPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">로그인</h2>
        <p className="mt-1 text-sm text-gray-600">
          계정에 로그인해서 시작하세요
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
