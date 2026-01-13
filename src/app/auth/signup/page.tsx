'use client';

import { SignUpForm } from '@/features/auth/components/SignUpForm';

export default function SignUpPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">계정 만들기</h2>
        <p className="mt-1 text-sm text-gray-600">
          이메일 인증 없이 바로 시작할 수 있습니다
        </p>
      </div>
      <SignUpForm />
    </div>
  );
}
