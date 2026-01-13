'use client';

import { useState } from 'react';
import { addWeeks, startOfWeek, format, parseISO, isSameDay } from 'date-fns';
import { ko } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScheduleCard } from './ScheduleCard';
import { getWeekDateRange } from '../lib/utils';
import type { ScheduleWithEmployee, Schedule } from '../types';

interface ScheduleCalendarProps {
  schedules?: ScheduleWithEmployee[];
  isLoading?: boolean;
  isManager?: boolean;
  onScheduleClick?: (schedule: Schedule) => void;
  onDateClick?: (date: Date) => void;
  onEditClick?: (schedule: Schedule) => void;
  onDeleteClick?: (scheduleId: string) => void;
}

const WEEK_DAYS = ['월', '화', '수', '목', '금', '토', '일'];

export function ScheduleCalendar({
  schedules = [],
  isLoading = false,
  isManager = false,
  onScheduleClick,
  onDateClick,
  onEditClick,
  onDeleteClick,
}: ScheduleCalendarProps) {
  const [currentWeek, setCurrentWeek] = useState(new Date());

  const weekRange = getWeekDateRange(currentWeek);
  const weekStart = parseISO(weekRange.start);

  // Get schedules for each day
  const getDaySchedules = (dayIndex: number) => {
    const day = new Date(weekStart);
    day.setDate(day.getDate() + dayIndex);
    const dateStr = format(day, 'yyyy-MM-dd');

    return schedules.filter((s) => s.date === dateStr);
  };

  // Loading state
  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="inline-block w-8 h-8 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin"></div>
            <p className="text-gray-600 mt-4">로딩 중...</p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      {/* Header with navigation */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCurrentWeek(addWeeks(currentWeek, -1))}
          className="text-gray-600 hover:text-gray-900"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>

        <h3 className="text-lg font-bold text-gray-900">
          {format(weekStart, 'yyyy년 M월 d일', { locale: ko })} -{' '}
          {format(new Date(weekStart.getTime() + 6 * 24 * 60 * 60 * 1000), 'M월 d일', {
            locale: ko,
          })}
        </h3>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}
          className="text-gray-600 hover:text-gray-900"
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {/* Day headers */}
        {WEEK_DAYS.map((day, idx) => {
          const date = new Date(weekStart);
          date.setDate(date.getDate() + idx);
          const isToday = isSameDay(date, new Date());

          return (
            <div key={day} className={`text-center p-2 rounded-lg font-semibold ${isToday ? 'bg-blue-100 text-blue-600' : 'bg-gray-50 text-gray-700'}`}>
              <p>{day}</p>
              <p className="text-sm">{format(date, 'd')}</p>
            </div>
          );
        })}

        {/* Day cells */}
        {Array.from({ length: 7 }).map((_, dayIndex) => {
          const date = new Date(weekStart);
          date.setDate(date.getDate() + dayIndex);
          const daySchedules = getDaySchedules(dayIndex);

          return (
            <div
              key={dayIndex}
              className="min-h-24 bg-gray-50 rounded-lg p-2 border border-gray-200 hover:bg-gray-100 transition-colors cursor-pointer"
              onClick={() => onDateClick?.(date)}
            >
              <div className="space-y-1">
                {daySchedules.length === 0 ? (
                  <p className="text-xs text-gray-400 p-1">-</p>
                ) : (
                  daySchedules.map((schedule) => (
                    <div
                      key={schedule.id}
                      className="bg-blue-100 text-blue-700 text-xs p-1 rounded truncate hover:bg-blue-200 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        onScheduleClick?.(schedule as Schedule);
                      }}
                    >
                      <p className="font-semibold truncate">{schedule.startTime}</p>
                      <p className="truncate">{schedule.employee?.name || '직원'}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Schedules list below calendar */}
      {schedules.length > 0 && (
        <div className="mt-8 pt-8 border-t border-gray-200">
          <h4 className="font-bold text-gray-900 mb-4">이번 주 일정</h4>
          <div className="space-y-3">
            {schedules
              .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime))
              .map((schedule) => (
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
      )}
    </Card>
  );
}
