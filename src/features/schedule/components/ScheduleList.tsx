'use client';

import { useMemo } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScheduleCard } from './ScheduleCard';
import { formatDate } from '../lib/utils';
import type { ScheduleWithEmployee, Schedule } from '../types';

interface ScheduleListProps {
  schedules?: ScheduleWithEmployee[];
  isLoading?: boolean;
  isManager?: boolean;
  onCreateClick?: () => void;
  onEditClick?: (schedule: Schedule) => void;
  onDeleteClick?: (scheduleId: string) => void;
  isEmpty?: boolean;
}

export function ScheduleList({
  schedules = [],
  isLoading = false,
  isManager = false,
  onCreateClick,
  onEditClick,
  onDeleteClick,
  isEmpty = false,
}: ScheduleListProps) {
  // Group schedules by date
  const groupedSchedules = useMemo(() => {
    if (!schedules || schedules.length === 0) return {};

    return schedules.reduce(
      (acc, schedule) => {
        const date = schedule.date;
        if (!acc[date]) {
          acc[date] = [];
        }
        acc[date].push(schedule);
        return acc;
      },
      {} as Record<string, ScheduleWithEmployee[]>
    );
  }, [schedules]);

  const sortedDates = useMemo(
    () => Object.keys(groupedSchedules).sort((a, b) => a.localeCompare(b)),
    [groupedSchedules]
  );

  // Loading skeleton
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="p-4 animate-pulse">
            <div className="space-y-3">
              <div className="h-4 bg-gray-200 rounded w-1/3"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  // Empty state
  if (isEmpty || sortedDates.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-gray-500 text-lg mb-4">등록된 일정이 없습니다</p>
        {isManager && onCreateClick && (
          <Button
            onClick={onCreateClick}
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            일정 등록
          </Button>
        )}
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {isManager && onCreateClick && (
        <Button
          onClick={onCreateClick}
          className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
        >
          <Plus className="w-5 h-5" />
          일정 등록
        </Button>
      )}

      {sortedDates.map((date) => (
        <div key={date}>
          {/* Date Header */}
          <h3 className="text-lg font-bold text-gray-900 mb-3">{formatDate(date, 'PPP')}</h3>

          {/* Schedules for this date */}
          <div className="space-y-3">
            {groupedSchedules[date].map((schedule) => (
              <ScheduleCard
                key={schedule.id}
                schedule={schedule}
                isManager={isManager}
                onEdit={onEditClick}
                onDelete={onDeleteClick}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
