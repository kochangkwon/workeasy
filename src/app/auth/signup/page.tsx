'use client';

import { SignUpForm } from '@/features/auth/components/SignUpForm';

export default function SignUpPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">계정 만들기</h2>
        <p className="mt-1 text-sm text-gray-600">
          새 계정을 만들어 시작하세요
        </p>
      </div>
      <SignUpForm />
    </div>
  );
}
