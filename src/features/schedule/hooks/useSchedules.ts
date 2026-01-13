'use client';

import { useQuery } from '@tanstack/react-query';
import { getSchedules } from '../api';
import type { ScheduleFilters } from '../types';

export function useSchedules(filters?: ScheduleFilters) {
  return useQuery({
    queryKey: ['schedules', filters],
    queryFn: () => getSchedules(filters),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
