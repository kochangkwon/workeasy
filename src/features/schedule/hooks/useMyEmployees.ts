'use client';

import { useQuery } from '@tanstack/react-query';
import { getMyEmployees } from '../api';

export function useMyEmployees() {
  return useQuery({
    queryKey: ['my-employees'],
    queryFn: getMyEmployees,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}
