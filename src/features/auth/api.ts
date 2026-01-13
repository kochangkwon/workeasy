'use client';

import { createClient } from '@/lib/supabase';
import type { AuthUser } from './types';
import type { SignUpInput, SignInInput, ForgotPasswordInput } from './schema';

export async function signUp(input: SignUpInput): Promise<{ user: AuthUser }> {
  const supabase = createClient();

  const { data, error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      data: {
        role: input.role,
      },
      emailRedirectTo: `${typeof window !== 'undefined' ? window.location.origin : ''}/auth/callback`,
    },
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data.user) {
    throw new Error('회원가입에 실패했습니다');
  }

  // user_profiles 테이블에 프로필 데이터 저장
  try {
    const { error: profileError } = await supabase
      .from('user_profiles')
      .insert({
        id: data.user.id,
        email: input.email,
        role: input.role,
      });

    if (profileError) {
      console.error('Failed to create user profile:', profileError);
      throw new Error('사용자 프로필 생성에 실패했습니다');
    }
  } catch (profileError) {
    console.error('Error creating user profile:', profileError);
    // 프로필 생성 실패해도 회원가입은 진행 (로그에만 기록)
  }

  // 회원가입 후 자동으로 로그인 시도
  try {
    await signIn({
      email: input.email,
      password: input.password,
    });
  } catch (signInError) {
    // 자동 로그인 실패해도 회원가입은 성공 (사용자가 직접 로그인하면 됨)
    console.log('Auto login after signup failed, user can login manually');
  }

  return {
    user: {
      id: data.user.id,
      email: data.user.email || '',
      user_metadata: data.user.user_metadata,
    },
  };
}

export async function signIn(input: SignInInput): Promise<{ user: AuthUser }> {
  const supabase = createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: input.email,
    password: input.password,
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data.user) {
    throw new Error('로그인에 실패했습니다');
  }

  return {
    user: {
      id: data.user.id,
      email: data.user.email || '',
      user_metadata: data.user.user_metadata,
    },
  };
}

export async function signOut(): Promise<void> {
  const supabase = createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error(error.message);
  }
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const supabase = createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  return {
    id: user.id,
    email: user.email || '',
    user_metadata: user.user_metadata,
  };
}

export async function resetPassword(
  input: ForgotPasswordInput
): Promise<{ success: boolean }> {
  const supabase = createClient();

  const { error } = await supabase.auth.resetPasswordForEmail(input.email, {
    redirectTo: `${window.location.origin}/auth/reset-password`,
  });

  if (error) {
    throw new Error(error.message);
  }

  return { success: true };
}

export async function updatePassword(newPassword: string): Promise<void> {
  const supabase = createClient();

  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (error) {
    throw new Error(error.message);
  }
}
