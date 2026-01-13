'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { resetPassword } from '../api';
import { ForgotPasswordSchema, type ForgotPasswordInput } from '../schema';
import Link from 'next/link';

export function ForgotPasswordForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(ForgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordInput) => {
    try {
      setIsSubmitting(true);

      await resetPassword(data);

      setIsSuccess(true);
      toast({
        description:
          '비밀번호 초기화 링크가 이메일로 전송되었습니다. 확인해주세요.',
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : '비밀번호 초기화에 실패했습니다';
      toast({
        description: message,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="w-full space-y-4 text-center">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">이메일을 확인해주세요</h3>
          <p className="text-sm text-gray-600">
            비밀번호를 초기화하는 링크가 이메일로 전송되었습니다.
          </p>
        </div>
        <Link href="/auth/login">
          <Button variant="outline" className="w-full">
            로그인 페이지로 돌아가기
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">이메일</Label>
        <Input
          id="email"
          type="email"
          placeholder="example@example.com"
          disabled={isSubmitting}
          {...register('email')}
        />
        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? '전송 중...' : '초기화 링크 전송'}
      </Button>

      <div className="text-center text-sm">
        <Link href="/auth/login" className="text-blue-600 hover:underline">
          로그인으로 돌아가기
        </Link>
      </div>
    </form>
  );
}
