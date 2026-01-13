import { z } from 'zod';

export const DashboardUserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  role: z.enum(['manager', 'employee']),
  name: z.string().optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});

export type DashboardUserInput = z.infer<typeof DashboardUserSchema>;
