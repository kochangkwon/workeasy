'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { DashboardLayout } from '@/features/dashboard/components';
import { useDashboard } from '@/features/dashboard/hooks';
import {
  ScheduleForm,
  ScheduleList,
  ScheduleCalendar,
} from '@/features/schedule/components';
import {
  useSchedules,
  useCreateSchedule,
  useUpdateSchedule,
  useDeleteSchedule,
  useMyEmployees,
} from '@/features/schedule/hooks';
import { getMonthDateRange } from '@/features/schedule/lib/utils';
import type { Schedule } from '@/features/schedule/types';
import type { ScheduleFormInput } from '@/features/schedule/schema';

export default function SchedulePage() {
  const router = useRouter();
  const { user, isLoading: userLoading } = useDashboard();
  const [isClient, setIsClient] = useState(false);
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && !userLoading && !user) {
      router.push('/auth/login');
    }
  }, [isClient, userLoading, user, router]);

  const isManager = user?.role === 'manager';

  // Fetch data
  const monthRange = getMonthDateRange(new Date());
  const {
    data: schedules = [],
    isLoading: schedulesLoading,
    refetch: refetchSchedules,
  } = useSchedules({
    startDate: monthRange.start,
    endDate: monthRange.end,
    ...(isManager ? {} : { employeeId: user?.id }),
  });

  const { data: employees = [] } = useMyEmployees();

  // Mutations
  const createMutation = useCreateSchedule();
  const updateMutation = useUpdateSchedule();
  const deleteMutation = useDeleteSchedule();

  if (!isClient || userLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin"></div>
          <p className="text-gray-600 mt-4">로딩 중...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const handleCreateSchedule = async (data: ScheduleFormInput) => {
    await createMutation.mutateAsync(data);
    refetchSchedules();
  };

  const handleUpdateSchedule = async (data: ScheduleFormInput) => {
    if (!editingSchedule) return;
    await updateMutation.mutateAsync({
      id: editingSchedule.id,
      data,
    });
    setEditingSchedule(null);
    refetchSchedules();
  };

  const handleDeleteSchedule = async (scheduleId: string) => {
    if (confirm('정말 이 일정을 삭제하시겠습니까?')) {
      await deleteMutation.mutateAsync(scheduleId);
      refetchSchedules();
    }
  };

  const handleFormSubmit = (data: ScheduleFormInput) => {
    if (editingSchedule) {
      return handleUpdateSchedule(data);
    } else {
      return handleCreateSchedule(data);
    }
  };

  const handleFormCancel = () => {
    setIsFormOpen(false);
    setEditingSchedule(null);
  };

  const handleEditClick = (schedule: Schedule) => {
    setEditingSchedule(schedule);
    setIsFormOpen(true);
  };

  return (
    <DashboardLayout user={user}>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isManager ? '일정 관리' : '일정 확인'}
          </h1>
          <p className="text-gray-600 mt-2">
            {isManager ? '팀원의 근무 일정을 관리하세요' : '당신의 근무 일정을 확인하세요'}
          </p>
        </div>

        {/* View Controls */}
        <div className="flex items-center gap-4">
          <Button
            onClick={() => setViewMode('calendar')}
            variant={viewMode === 'calendar' ? 'default' : 'outline'}
            className={`flex items-center gap-2 ${
              viewMode === 'calendar'
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Calendar className="w-4 h-4" />
            캘린더
          </Button>
          <Button
            onClick={() => setViewMode('list')}
            variant={viewMode === 'list' ? 'default' : 'outline'}
            className={`flex items-center gap-2 ${
              viewMode === 'list'
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <List className="w-4 h-4" />
            리스트
          </Button>
        </div>

        {/* Content */}
        {viewMode === 'calendar' ? (
          <ScheduleCalendar
            schedules={schedules}
            isLoading={schedulesLoading}
            isManager={isManager}
            onEditClick={handleEditClick}
            onDeleteClick={handleDeleteSchedule}
          />
        ) : (
          <ScheduleList
            schedules={schedules}
            isLoading={schedulesLoading}
            isManager={isManager}
            onCreateClick={() => {
              setEditingSchedule(null);
              setIsFormOpen(true);
            }}
            onEditClick={handleEditClick}
            onDeleteClick={handleDeleteSchedule}
            isEmpty={schedules.length === 0}
          />
        )}

        {/* Schedule Form Dialog */}
        {isManager && (
          <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>
                  {editingSchedule ? '일정 수정' : '일정 등록'}
                </DialogTitle>
              </DialogHeader>
              <ScheduleForm
                employees={employees}
                schedule={editingSchedule || undefined}
                onSubmit={handleFormSubmit}
                onCancel={handleFormCancel}
              />
            </DialogContent>
          </Dialog>
        )}
      </div>
    </DashboardLayout>
  );
}
