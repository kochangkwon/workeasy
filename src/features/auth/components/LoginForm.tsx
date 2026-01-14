'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '../hooks/useAuth';
import { signIn } from '../api';
import { SignInSchema, type SignInInput } from '../schema';
import { createClient } from '@/lib/supabase';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';

type LoginRole = 'manager' | 'employee';

type LoginFormProps = {
  role?: LoginRole;
};

function getLoginCopy(role?: LoginRole) {
  if (role === 'manager') {
    return {
      title: '매니저로 로그인',
      subtitle: '스케줄을 관리하고 팀과 빠르게 소통하세요',
    } as const;
  }

  if (role === 'employee') {
    return {
      title: '알바생으로 로그인',
      subtitle: '스케줄을 확인하고 공지/요청을 쉽게 남기세요',
    } as const;
  }

  return {
    title: '로그인',
    subtitle: '계정에 로그인하여 시작하세요',
  } as const;
}

export function LoginForm({ role }: LoginFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const { setUser, setLoading, setError } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const copy = getLoginCopy(role);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInInput>({
    resolver: zodResolver(SignInSchema),
  });

  const onSubmit = async (data: SignInInput) => {
    try {
      setIsSubmitting(true);
      setLoading(true);
      setError(null);

      const result = await signIn(data);
      setUser(result.user);

      // Supabase 세션이 확실히 설정되었는지 확인
      const supabase = createClient();
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        throw new Error('세션 설정에 실패했습니다');
      }

      toast({
        description: '로그인되었습니다',
      });

      // 전체 페이지 리로드로 Supabase 세션 완전 초기화
      window.location.href = '/dashboard';
    } catch (error) {
      const message =
        error instanceof Error ? error.message : '로그인에 실패했습니다';
      setError(message);
      toast({
        description: message,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-6">
      {/* 페이지 제목 */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-gray-900">{copy.title}</h2>
        <p className="text-gray-600 text-sm">{copy.subtitle}</p>
      </div>

      {/* 이메일 입력 */}
      <div className="space-y-3">
        <Label htmlFor="email" className="text-gray-700 font-medium">
          이메일
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="example@example.com"
          disabled={isSubmitting}
          {...register('email')}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-gray-50 hover:bg-white disabled:opacity-50"
        />
        {errors.email && (
          <p className="text-sm text-red-500 font-medium">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* 비밀번호 입력 */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label htmlFor="password" className="text-gray-700 font-medium">
            비밀번호
          </Label>
        </div>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            disabled={isSubmitting}
            {...register('password')}
            className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-gray-50 hover:bg-white disabled:opacity-50"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            disabled={isSubmitting}
            aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        </div>
        {errors.password && (
          <p className="text-sm text-red-500 font-medium">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* 로그인 버튼 */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 mt-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            로그인 중...
          </span>
        ) : (
          '로그인'
        )}
      </Button>

      {/* 링크 섹션 */}
      <div className="space-y-3 pt-2">
        <Link
          href="/auth/forgot-password"
          className="flex justify-center text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors"
        >
          비밀번호를 잊으셨나요?
        </Link>
        <div className="text-center">
          <p className="text-gray-600 text-sm">
            계정이 없으신가요?{' '}
            <Link
              href="/auth/signup"
              className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
            >
              회원가입
            </Link>
          </p>
        </div>
      </div>
    </form>
  );
}
