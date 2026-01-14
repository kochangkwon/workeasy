'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { match } from 'ts-pattern';
import { BriefcaseBusiness, User } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { LoginForm } from './LoginForm';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

type LoginRole = 'manager' | 'employee';

const ROLE_OPTIONS: Array<{
  role: LoginRole;
  label: string;
  description: string;
  icon: typeof BriefcaseBusiness;
}> = [
  {
    role: 'manager',
    label: '매니저',
    description: '스케줄 생성 · 공지 · 출근 관리',
    icon: BriefcaseBusiness,
  },
  {
    role: 'employee',
    label: '알바생',
    description: '스케줄 확인 · 요청 · 공지 확인',
    icon: User,
  },
];

function getHeroCopy(role: LoginRole) {
  return match(role)
    .with('manager', () => ({
      title: '팀 운영을 더 쉽게',
      bullets: ['스케줄을 빠르게 배치', '공지/요청을 한 곳에서', '변경사항을 즉시 공유'],
    }))
    .with('employee', () => ({
      title: '내 일정 확인을 더 빠르게',
      bullets: ['근무 일정 한 눈에', '요청/문의 쉽게 남기기', '공지 놓치지 않기'],
    }))
    .exhaustive();
}

export function LoginOnboarding() {
  const { toast } = useToast();
  const [role, setRole] = useState<LoginRole>('manager');
  const hero = useMemo(() => getHeroCopy(role), [role]);
  const [inviteCode, setInviteCode] = useState('');

  const applyInviteCode = () => {
    const normalized = inviteCode.trim();
    if (!normalized) {
      toast({
        description: '초대코드를 입력해주세요.',
        variant: 'destructive',
      });
      return;
    }

    // 초대코드 형식은 아직 확정되지 않았으므로 과한 제약을 두지 않습니다.
    if (normalized.length < 4) {
      toast({
        description: '초대코드는 4자 이상이어야 합니다.',
        variant: 'destructive',
      });
      return;
    }

    try {
      window.localStorage.setItem('workeasy_invite_code', normalized);
      toast({
        description: '초대코드를 저장했어요. 이제 로그인하면 됩니다.',
      });
    } catch {
      toast({
        description: '초대코드 저장에 실패했어요. 다시 시도해주세요.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-blue-50 via-white to-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-10 sm:grid-cols-[minmax(360px,440px)_1fr] sm:items-stretch sm:py-16">
        {/* Left: Onboarding + form */}
        <div className="flex w-full flex-col justify-center sm:py-2">
          <div className="mb-6 space-y-2">
            <p className="text-sm font-semibold tracking-tight text-blue-700">
              Workeasy
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              역할을 선택하고 시작하세요
            </h1>
            <p className="text-sm text-gray-600">
              내 역할에 맞는 안내와 설정으로 더 빠르게 로그인할 수 있어요.
            </p>
          </div>

          {/* Role segmented control */}
          <div className="mb-6 grid grid-cols-2 gap-2">
            {ROLE_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const isActive = role === opt.role;

              return (
                <button
                  key={opt.role}
                  type="button"
                  onClick={() => setRole(opt.role)}
                  className={cn(
                    'group flex w-full items-center justify-between rounded-xl border bg-white px-4 py-3 text-left transition-colors',
                    isActive
                      ? 'border-blue-200 ring-2 ring-blue-100'
                      : 'border-gray-200 hover:border-gray-300'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'flex h-10 w-10 items-center justify-center rounded-lg',
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 group-hover:bg-gray-200'
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-sm font-semibold text-gray-900">
                        {opt.label}
                      </div>
                      <div className="text-xs text-gray-600">
                        {opt.description}
                      </div>
                    </div>
                  </div>
                  <div
                    className={cn(
                      'h-2.5 w-2.5 rounded-full',
                      isActive ? 'bg-blue-600' : 'bg-gray-200'
                    )}
                    aria-hidden
                  />
                </button>
              );
            })}
          </div>

          <Card className="w-full rounded-2xl border-gray-200 bg-white p-6 shadow-sm sm:p-7">
            {role === 'employee' && (
              <div className="mb-6 space-y-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-blue-900">
                    초대코드가 있나요?
                  </p>
                  <p className="text-xs text-blue-900/80">
                    매니저가 공유한 초대코드를 입력하면 이후 설정이 더 쉬워져요.
                  </p>
                </div>

                <div className="grid gap-2 sm:grid-cols-[1fr_auto] sm:items-end">
                  <div className="space-y-2">
                    <Label
                      htmlFor="inviteCode"
                      className="text-xs font-medium text-blue-900"
                    >
                      초대코드
                    </Label>
                    <Input
                      id="inviteCode"
                      value={inviteCode}
                      onChange={(e) => setInviteCode(e.target.value)}
                      placeholder="예: ABCD-1234"
                      className="rounded-xl border-blue-200 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      inputMode="text"
                      autoComplete="one-time-code"
                    />
                  </div>

                  <Button
                    type="button"
                    onClick={applyInviteCode}
                    className="rounded-xl bg-blue-600 text-white hover:bg-blue-700 sm:h-11"
                  >
                    적용
                  </Button>
                </div>
              </div>
            )}

            <LoginForm role={role} />

            <div className="mt-6 rounded-xl bg-blue-50 px-4 py-3 text-xs text-blue-900">
              {role === 'manager'
                ? '매니저 계정이 없다면 먼저 회원가입 후, 조직 정보를 설정하세요.'
                : '알바생 계정이 없다면 매니저에게 초대 링크를 요청하세요.'}
            </div>
          </Card>

          {/* Mobile-only: collapsible hero */}
          <div className="mt-6 sm:hidden">
            <div className="rounded-2xl border border-blue-100 bg-white/70 px-4">
              <Accordion type="single" collapsible defaultValue="hero">
                <AccordionItem value="hero" className="border-b-0">
                  <AccordionTrigger className="py-4 text-sm font-semibold text-blue-900 hover:no-underline">
                    {role === 'manager'
                      ? '매니저 기능 한눈에 보기'
                      : '알바생 기능 한눈에 보기'}
                  </AccordionTrigger>
                  <AccordionContent className="pt-1">
                    <p className="text-xs font-semibold text-blue-700">
                      {hero.title}
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-gray-700">
                      {hero.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-blue-600" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 overflow-hidden rounded-xl border border-blue-100 bg-blue-50">
                      <Image
                        src="https://picsum.photos/seed/workeasy-login-mobile/1200/720"
                        alt="워크이지 모바일 온보딩 이미지"
                        width={1200}
                        height={720}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>

        {/* Right: Hero / illustration */}
        <div className="hidden w-full flex-col justify-center sm:flex">
          <div className="relative h-full overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-transparent" />

            <div className="relative flex h-full flex-col p-10">
              <p className="text-sm font-semibold text-blue-700">
                {hero.title}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-gray-700">
                {hero.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-blue-600" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex-1 overflow-hidden rounded-2xl border border-blue-100 bg-blue-50">
                <Image
                  src="https://picsum.photos/seed/workeasy-login/1200/800"
                  alt="워크이지 로그인 온보딩 이미지"
                  width={1200}
                  height={800}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>

              <p className="mt-4 text-xs text-gray-500">
                로그인 후 대시보드에서 스케줄과 팀 커뮤니케이션을 시작할 수 있어요.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


