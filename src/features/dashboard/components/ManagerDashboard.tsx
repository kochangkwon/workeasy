'use client';

import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Users,
  Calendar,
  Clock,
  Plus,
  ArrowRight,
} from 'lucide-react';
import { useSchedules } from '@/features/schedule/hooks';
import { getWeekDateRange } from '@/features/schedule/lib/utils';
import type { DashboardUser } from '../types';

interface ManagerDashboardProps {
  user: DashboardUser;
}

export function ManagerDashboard({ user }: ManagerDashboardProps) {
  const router = useRouter();
  const weekRange = getWeekDateRange(new Date());
  const { data: schedules = [] } = useSchedules({
    startDate: weekRange.start,
    endDate: weekRange.end,
    status: 'scheduled',
  });

  const scheduleCount = schedules.length;
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          안녕하세요, {user.name || user.email.split('@')[0]}님!
        </h1>
        <p className="text-gray-600 mt-2">오늘의 업무를 확인하세요</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Team Members Card */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">팀원</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
              <p className="text-xs text-gray-500 mt-2">명</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        {/* Schedules Card */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">이번 주 일정</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{scheduleCount}</p>
              <p className="text-xs text-gray-500 mt-2">건</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        {/* Pending Requests Card */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">대기 중인 요청</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
              <p className="text-xs text-gray-500 mt-2">건</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">빠른 작업</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            onClick={() => router.push('/dashboard/schedule')}
            className="h-12 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            일정 등록
          </Button>
          <Button className="h-12 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" />
            팀원 초대
          </Button>
        </div>
      </div>

      {/* Recent Schedule */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">이번 주 일정</h2>
          <Button
            variant="ghost"
            onClick={() => router.push('/dashboard/schedule')}
            className="text-blue-600 hover:text-blue-700 p-0"
          >
            모두 보기 <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        <Card className="p-6 text-center text-gray-500">
          {scheduleCount === 0 ? (
            <p>아직 등록된 일정이 없습니다</p>
          ) : (
            <p>{scheduleCount}개의 일정이 있습니다</p>
          )}
        </Card>
      </div>

      {/* Team Members */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">팀원 목록</h2>
          <Button variant="ghost" className="text-blue-600 hover:text-blue-700 p-0">
            모두 보기 <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        <Card className="p-6 text-center text-gray-500">
          <p>아직 팀원이 없습니다</p>
        </Card>
      </div>
    </div>
  );
}
