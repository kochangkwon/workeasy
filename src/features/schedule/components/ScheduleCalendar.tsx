'use client';

import { useState } from 'react';
import { addMonths, format, parseISO, isSameDay, isSameMonth } from 'date-fns';
import { ko } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScheduleCard } from './ScheduleCard';
import { getMonthDateRange } from '../lib/utils';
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
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthRange = getMonthDateRange(currentMonth);
  const calendarStart = parseISO(monthRange.start);
  const calendarEnd = parseISO(monthRange.end);
  const monthStart = parseISO(monthRange.monthStart);
  const monthEnd = parseISO(monthRange.monthEnd);

  // Calculate total days in calendar view
  const totalDays = Math.ceil((calendarEnd.getTime() - calendarStart.getTime()) / (1000 * 60 * 60 * 24)) + 1;

  // Get schedules for each day
  const getDaySchedules = (dayIndex: number) => {
    const day = new Date(calendarStart);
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
          onClick={() => setCurrentMonth(addMonths(currentMonth, -1))}
          className="text-gray-600 hover:text-gray-900"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>

        <h3 className="text-lg font-bold text-gray-900">
          {format(currentMonth, 'yyyy년 M월', { locale: ko })}
        </h3>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          className="text-gray-600 hover:text-gray-900"
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {/* Day headers */}
        {WEEK_DAYS.map((day) => (
          <div key={day} className="text-center p-2 rounded-lg font-semibold bg-gray-50 text-gray-700">
            <p>{day}</p>
          </div>
        ))}

        {/* Day cells - 전체 한 달 분량 */}
        {Array.from({ length: totalDays }).map((_, dayIndex) => {
          const date = new Date(calendarStart);
          date.setDate(date.getDate() + dayIndex);
          const dateStr = format(date, 'yyyy-MM-dd');
          const daySchedules = getDaySchedules(dayIndex);
          const isToday = isSameDay(date, new Date());
          const isCurrentMonth = isSameMonth(date, currentMonth);
          const dayOfWeek = date.getDay() === 0 ? 6 : date.getDay() - 1; // 월요일=0, 일요일=6

          return (
            <div
              key={dayIndex}
              className={`min-h-24 rounded-lg p-2 border transition-colors cursor-pointer ${
                isToday
                  ? 'bg-blue-50 border-blue-300 hover:bg-blue-100'
                  : isCurrentMonth
                  ? 'bg-white border-gray-200 hover:bg-gray-50'
                  : 'bg-gray-50 border-gray-100 text-gray-400 hover:bg-gray-100'
              }`}
              onClick={() => onDateClick?.(date)}
            >
              <div className="flex flex-col h-full">
                <div className={`text-xs font-semibold mb-1 ${isToday ? 'text-blue-600' : isCurrentMonth ? 'text-gray-900' : 'text-gray-400'}`}>
                  {format(date, 'd')}
                </div>
                <div className="flex-1 space-y-1 overflow-y-auto">
                  {daySchedules.length === 0 ? (
                    <div className="text-xs text-transparent">-</div>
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
                        {isManager && schedule.employee?.name && (
                          <p className="truncate text-[10px]">{schedule.employee.name}</p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Schedules list below calendar */}
      {schedules.length > 0 && (
        <div className="mt-8 pt-8 border-t border-gray-200">
          <h4 className="font-bold text-gray-900 mb-4">이번 달 일정</h4>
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
