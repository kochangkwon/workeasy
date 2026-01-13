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
import { signUp } from '../api';
import { SignUpSchema, type SignUpInput } from '../schema';
import Link from 'next/link';
import { Eye, EyeOff, CheckCircle2 } from 'lucide-react';

export function SignUpForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { setUser, setLoading, setError } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<SignUpInput>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      role: 'employee',
    },
  });

  const selectedRole = watch('role');
  const password = watch('password');

  const onSubmit = async (data: SignUpInput) => {
    try {
      setIsSubmitting(true);
      setLoading(true);
      setError(null);

      const result = await signUp(data);

      setUser(result.user);

      toast({
        description: '회원가입 완료되었습니다!',
      });

      // 회원가입 후 홈으로 리다이렉트
      router.push('/');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : '회원가입에 실패했습니다';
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
        <h2 className="text-2xl font-bold text-gray-900">계정 만들기</h2>
        <p className="text-gray-600 text-sm">
          이메일 인증 없이 바로 시작할 수 있습니다
        </p>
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

      {/* 역할 선택 */}
      <div className="space-y-3">
        <Label className="text-gray-700 font-medium">역할 선택</Label>
        <div className="grid grid-cols-2 gap-3">
          <label
            className="relative flex items-center gap-3 p-4 border-2 rounded-2xl cursor-pointer transition-all hover:bg-blue-50"
            style={{
              borderColor: selectedRole === 'manager' ? '#3b82f6' : '#e5e7eb',
              backgroundColor:
                selectedRole === 'manager' ? '#f0f9ff' : 'transparent',
            }}
          >
            <input
              type="radio"
              value="manager"
              {...register('role')}
              disabled={isSubmitting}
              className="w-4 h-4 cursor-pointer accent-blue-500"
            />
            <div className="flex-1">
              <span className="text-sm font-semibold text-gray-900">매니저</span>
              <p className="text-xs text-gray-500">일정 관리</p>
            </div>
            {selectedRole === 'manager' && (
              <CheckCircle2 className="w-5 h-5 text-blue-500" />
            )}
          </label>

          <label
            className="relative flex items-center gap-3 p-4 border-2 rounded-2xl cursor-pointer transition-all hover:bg-blue-50"
            style={{
              borderColor: selectedRole === 'employee' ? '#3b82f6' : '#e5e7eb',
              backgroundColor:
                selectedRole === 'employee' ? '#f0f9ff' : 'transparent',
            }}
          >
            <input
              type="radio"
              value="employee"
              {...register('role')}
              disabled={isSubmitting}
              className="w-4 h-4 cursor-pointer accent-blue-500"
            />
            <div className="flex-1">
              <span className="text-sm font-semibold text-gray-900">
                알바생
              </span>
              <p className="text-xs text-gray-500">일정 확인</p>
            </div>
            {selectedRole === 'employee' && (
              <CheckCircle2 className="w-5 h-5 text-blue-500" />
            )}
          </label>
        </div>
        {errors.role && (
          <p className="text-sm text-red-500 font-medium">
            {errors.role.message}
          </p>
        )}
      </div>

      {/* 비밀번호 입력 */}
      <div className="space-y-3">
        <Label htmlFor="password" className="text-gray-700 font-medium">
          비밀번호
        </Label>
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
        {password && (
          <p className="text-xs text-gray-500 font-medium">
            {password.length >= 6 ? '✓ 사용 가능한 비밀번호입니다' : '6자 이상입니다'}
          </p>
        )}
      </div>

      {/* 비밀번호 확인 입력 */}
      <div className="space-y-3">
        <Label htmlFor="confirmPassword" className="text-gray-700 font-medium">
          비밀번호 확인
        </Label>
        <div className="relative">
          <Input
            id="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="••••••••"
            disabled={isSubmitting}
            {...register('confirmPassword')}
            className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-gray-50 hover:bg-white disabled:opacity-50"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            disabled={isSubmitting}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {showConfirmPassword ? (
              <EyeOff className="w-5 h-5" />
            ) : (
              <Eye className="w-5 h-5" />
            )}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="text-sm text-red-500 font-medium">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      {/* 회원가입 버튼 */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 mt-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            가입 중...
          </span>
        ) : (
          '회원가입'
        )}
      </Button>

      {/* 로그인 링크 */}
      <div className="text-center pt-2">
        <p className="text-gray-600 text-sm">
          이미 계정이 있으신가요?{' '}
          <Link
            href="/auth/login"
            className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
          >
            로그인
          </Link>
        </p>
      </div>
    </form>
  );
}
