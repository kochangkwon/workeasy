'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteSchedule } from '../api';
import { useToast } from '@/hooks/use-toast';

export function useDeleteSchedule() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (id: string) => deleteSchedule(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schedules'] });
      toast({
        description: '일정이 삭제되었습니다',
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
