'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createSchedule } from '../api';
import { useToast } from '@/hooks/use-toast';
import type { ScheduleFormInput } from '../schema';

export function useCreateSchedule() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (input: ScheduleFormInput) => createSchedule(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schedules'] });
      toast({
        description: '일정이 생성되었습니다',
      });
    },
    onError: (error: Error) => {
      toast({
        description: error.message,
        variant: 'destructive',
      });
    },
  });
}
