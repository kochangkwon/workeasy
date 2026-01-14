import {
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  format,
  parse,
  differenceInMinutes,
  parseISO,
  addMonths,
} from 'date-fns';
import { ko } from 'date-fns/locale';
import type { Schedule } from '../types';

/**
 * Calculate work hours between two times
 * @param startTime Time in HH:mm format
 * @param endTime Time in HH:mm format
 * @returns Number of hours
 */
export function calculateWorkHours(startTime: string, endTime: string): number {
  const today = new Date();
  const start = parse(startTime, 'HH:mm', today);
  const end = parse(endTime, 'HH:mm', today);

  const minutes = differenceInMinutes(end, start);
  return minutes / 60;
}

/**
 * Get total work hours for a list of schedules
 * @param schedules Array of schedules
 * @returns Total hours (excluding cancelled schedules)
 */
export function getWeekScheduleHours(schedules: Schedule[]): number {
  return schedules.reduce((total, schedule) => {
    if (schedule.status === 'cancelled') return total;
    return total + calculateWorkHours(schedule.startTime, schedule.endTime);
  }, 0);
}

/**
 * Format time range as readable string
 * @param startTime Time in HH:mm format
 * @param endTime Time in HH:mm format
 * @returns Formatted string like "09:00 - 17:00"
 */
export function formatTimeRange(startTime: string, endTime: string): string {
  return `${startTime} - ${endTime}`;
}

/**
 * Get the start and end dates of the week containing the given date
 * @param date Date to get week for
 * @returns Object with week start and end dates
 */
export function getWeekDateRange(date: Date) {
  const start = startOfWeek(date, { weekStartsOn: 1 }); // Monday
  const end = endOfWeek(date, { weekStartsOn: 1 }); // Sunday

  return {
    start: format(start, 'yyyy-MM-dd'),
    end: format(end, 'yyyy-MM-dd'),
    startDate: start,
    endDate: end,
  };
}

/**
 * Get the start and end dates of the month containing the given date
 * @param date Date to get month for
 * @returns Object with month start and end dates
 */
export function getMonthDateRange(date: Date) {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  
  // Get the first day of the calendar view (start of week containing month start)
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday
  // Get the last day of the calendar view (end of week containing month end)
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 }); // Sunday

  return {
    start: format(calendarStart, 'yyyy-MM-dd'),
    end: format(calendarEnd, 'yyyy-MM-dd'),
    startDate: calendarStart,
    endDate: calendarEnd,
    monthStart: format(monthStart, 'yyyy-MM-dd'),
    monthEnd: format(monthEnd, 'yyyy-MM-dd'),
  };
}

/**
 * Format a date string to Korean format
 * @param dateStr Date string in ISO format (YYYY-MM-DD)
 * @param formatStr Format string (default: 'PPP')
 * @returns Formatted date string
 */
export function formatDate(dateStr: string, formatStr: string = 'PPP'): string {
  const date = parseISO(dateStr);
  return format(date, formatStr, { locale: ko });
}

/**
 * Format a date to day name (월, 화, 수, etc.)
 * @param dateStr Date string in ISO format
 * @returns Day name in Korean
 */
export function formatDayName(dateStr: string): string {
  const date = parseISO(dateStr);
  return format(date, 'EEEE', { locale: ko });
}

/**
 * Check if a new schedule conflicts with existing schedules
 * @param newSchedule Schedule to check
 * @param existingSchedules List of existing schedules to check against
 * @returns True if there's a conflict, false otherwise
 */
export function isScheduleConflict(
  newSchedule: { date: string; startTime: string; endTime: string; employeeId?: string },
  existingSchedules: Schedule[],
  excludeScheduleId?: string
): boolean {
  const employeeId = newSchedule.employeeId;

  return existingSchedules.some((existing) => {
    // Exclude the schedule being edited
    if (excludeScheduleId && existing.id === excludeScheduleId) return false;

    // Only check schedules for the same employee and date
    if (existing.date !== newSchedule.date) return false;
    if (employeeId && existing.employeeId !== employeeId) return false;

    // Skip cancelled schedules
    if (existing.status === 'cancelled') return false;

    // Check if time ranges overlap
    const newStart = parse(newSchedule.startTime, 'HH:mm', new Date());
    const newEnd = parse(newSchedule.endTime, 'HH:mm', new Date());
    const existingStart = parse(existing.startTime, 'HH:mm', new Date());
    const existingEnd = parse(existing.endTime, 'HH:mm', new Date());

    return (
      (newStart >= existingStart && newStart < existingEnd) ||
      (newEnd > existingStart && newEnd <= existingEnd) ||
      (newStart <= existingStart && newEnd >= existingEnd)
    );
  });
}

/**
 * Get next occurring schedule from a list
 * @param schedules List of schedules
 * @returns The next upcoming scheduled shift, or undefined
 */
export function getNextSchedule(schedules: Schedule[]): Schedule | undefined {
  const now = new Date();
  const today = format(now, 'yyyy-MM-dd');

  return schedules.find((schedule) => {
    if (schedule.status !== 'scheduled') return false;
    if (schedule.date < today) return false;
    if (schedule.date === today) {
      const scheduleTime = parse(schedule.startTime, 'HH:mm', now);
      return scheduleTime >= now;
    }
    return true;
  });
}

/**
 * Get day of week as number (0 = Monday, 6 = Sunday)
 * @param dateStr Date string in ISO format
 * @returns Day number (0-6)
 */
export function getDayOfWeek(dateStr: string): number {
  const date = parseISO(dateStr);
  const dayOfWeek = date.getDay();
  // Convert JS day (0 = Sunday) to our convention (0 = Monday)
  return dayOfWeek === 0 ? 6 : dayOfWeek - 1;
}
