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
import Link from 'next/link';

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { setUser, setLoading, setError } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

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

      toast({
        description: '로그인되었습니다',
      });

      router.push('/');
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

      <div className="space-y-2">
        <Label htmlFor="password">비밀번호</Label>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          disabled={isSubmitting}
          {...register('password')}
        />
        {errors.password && (
          <p className="text-sm text-red-500">{errors.password.message}</p>
        )}
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? '로그인 중...' : '로그인'}
      </Button>

      <div className="flex items-center justify-between text-sm">
        <Link href="/auth/signup" className="text-blue-600 hover:underline">
          계정이 없으신가요?
        </Link>
        <Link
          href="/auth/forgot-password"
          className="text-blue-600 hover:underline"
        >
          비밀번호를 잊으셨나요?
        </Link>
      </div>
    </form>
  );
}
