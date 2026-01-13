'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateSchedule } from '../api';
import { useToast } from '@/hooks/use-toast';
import type { ScheduleFormInput } from '../schema';

export function useUpdateSchedule() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ScheduleFormInput> }) =>
      updateSchedule(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schedules'] });
      toast({
        description: '일정이 수정되었습니다',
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
