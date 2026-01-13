'use client';

import { ForgotPasswordForm } from '@/features/auth/components/ForgotPasswordForm';

export default function ForgotPasswordPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">비밀번호 초기화</h2>
        <p className="mt-1 text-sm text-gray-600">
          등록된 이메일을 입력해주세요. 초기화 링크를 보내드립니다.
        </p>
      </div>
      <ForgotPasswordForm />
    </div>
  );
}
