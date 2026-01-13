import { z } from 'zod';

export const SignUpSchema = z
  .object({
    email: z.string().email('유효한 이메일 주소를 입력해주세요'),
    password: z
      .string()
      .min(6, '비밀번호는 최소 6자 이상이어야 합니다')
      .max(72, '비밀번호는 72자 이하여야 합니다'),
    confirmPassword: z.string(),
    role: z.enum(['manager', 'employee'], {
      errorMap: () => ({ message: '역할을 선택해주세요' }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: '비밀번호가 일치하지 않습니다',
    path: ['confirmPassword'],
  });

export const SignInSchema = z.object({
  email: z.string().email('유효한 이메일 주소를 입력해주세요'),
  password: z.string().min(1, '비밀번호를 입력해주세요'),
});

export const ForgotPasswordSchema = z.object({
  email: z.string().email('유효한 이메일 주소를 입력해주세요'),
});

export type SignUpInput = z.infer<typeof SignUpSchema>;
export type SignInInput = z.infer<typeof SignInSchema>;
export type ForgotPasswordInput = z.infer<typeof ForgotPasswordSchema>;
