import { z } from 'zod';

export const ScheduleFormSchema = z
  .object({
    employeeId: z.string().uuid('직원을 선택해주세요'),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, '날짜를 선택해주세요'),
    startTime: z.string().regex(/^\d{2}:\d{2}$/, '시작 시간을 입력해주세요 (HH:mm)'),
    endTime: z.string().regex(/^\d{2}:\d{2}$/, '종료 시간을 입력해주세요 (HH:mm)'),
    location: z.string().optional(),
    notes: z.string().optional(),
  })
  .refine((data) => data.startTime < data.endTime, {
    message: '종료 시간은 시작 시간 이후여야 합니다',
    path: ['endTime'],
  });

export const ScheduleFilterSchema = z.object({
  employeeId: z.string().uuid().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  status: z.enum(['scheduled', 'completed', 'cancelled']).optional(),
});

export type ScheduleFormInput = z.infer<typeof ScheduleFormSchema>;
export type ScheduleFilterInput = z.infer<typeof ScheduleFilterSchema>;
