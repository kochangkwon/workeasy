'use client';

import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Clock,
  Calendar,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { useSchedules } from '@/features/schedule/hooks';
import { getWeekDateRange, getNextSchedule, getWeekScheduleHours, formatDate, formatTimeRange } from '@/features/schedule/lib/utils';
import type { DashboardUser } from '../types';

interface EmployeeDashboardProps {
  user: DashboardUser;
}

export function EmployeeDashboard({ user }: EmployeeDashboardProps) {
  const router = useRouter();
  const weekRange = getWeekDateRange(new Date());
  const { data: schedules = [] } = useSchedules({
    employeeId: user.id,
    startDate: weekRange.start,
    endDate: weekRange.end,
  });

  const nextShift = getNextSchedule(schedules);
  const weeklyHours = getWeekScheduleHours(schedules);
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          안녕하세요, {user.name || user.email.split('@')[0]}님!
        </h1>
        <p className="text-gray-600 mt-2">오늘의 일정을 확인하세요</p>
      </div>

      {/* Next Shift Card */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-blue-600 font-medium">다음 근무</p>
            {nextShift ? (
              <>
                <p className="text-2xl font-bold text-gray-900 mt-3">{formatDate(nextShift.date, 'MMM d일')}</p>
                <p className="text-sm text-gray-600 mt-2">{formatTimeRange(nextShift.startTime, nextShift.endTime)}</p>
                {nextShift.location && <p className="text-sm text-gray-600">{nextShift.location}</p>}
              </>
            ) : (
              <>
                <p className="text-2xl font-bold text-gray-900 mt-3">예정된 근무 없음</p>
                <p className="text-sm text-gray-600 mt-2">일정을 확인하세요</p>
              </>
            )}
          </div>
          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
            <Calendar className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Hours This Week Card */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">이번 주 근무시간</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{weeklyHours.toFixed(1)}</p>
              <p className="text-xs text-gray-500 mt-2">시간</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        {/* Pending Time Off Card */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">대기 중인 휴무 신청</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">0</p>
              <p className="text-xs text-gray-500 mt-2">건</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">빠른 작업</h2>
        <Button className="w-full h-12 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2">
          <AlertCircle className="w-5 h-5" />
          휴무 신청하기
        </Button>
      </div>

      {/* My Schedule */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">나의 일정</h2>
          <Button
            variant="ghost"
            onClick={() => router.push('/dashboard/schedule')}
            className="text-blue-600 hover:text-blue-700 p-0"
          >
            모두 보기 <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        <Card className="p-6">
          <div className="space-y-4">
            <div className="text-center text-gray-500 py-8">
              {schedules.length === 0 ? (
                <>
                  <p>아직 확정된 근무 일정이 없습니다</p>
                  <p className="text-sm mt-2">매니저가 일정을 등록하면 여기에 표시됩니다</p>
                </>
              ) : (
                <p>{schedules.length}개의 일정이 있습니다</p>
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* Announcements */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">공지사항</h2>
          <Button variant="ghost" className="text-blue-600 hover:text-blue-700 p-0">
            모두 보기 <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        <Card className="p-6 text-center text-gray-500">
          <p>아직 공지사항이 없습니다</p>
        </Card>
      </div>
    </div>
  );
}
