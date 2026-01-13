'use client';

import { createClient } from '@/lib/supabase';
import type { Schedule, ScheduleWithEmployee, ScheduleFilters } from './types';
import type { ScheduleFormInput } from './schema';

/**
 * Fetch schedules with optional filters
 */
export async function getSchedules(filters?: ScheduleFilters): Promise<ScheduleWithEmployee[]> {
  const supabase = createClient();

  let query = supabase
    .from('schedules')
    .select(
      `
      *,
      employee:user_profiles!schedules_employee_id_fkey(id, name, email)
    `
    )
    .order('date', { ascending: true })
    .order('start_time', { ascending: true });

  if (filters?.employeeId) {
    query = query.eq('employee_id', filters.employeeId);
  }

  if (filters?.startDate) {
    query = query.gte('date', filters.startDate);
  }

  if (filters?.endDate) {
    query = query.lte('date', filters.endDate);
  }

  if (filters?.status) {
    query = query.eq('status', filters.status);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error('일정을 불러오는데 실패했습니다');
  }

  return (data || []).map(transformScheduleDataWithEmployee);
}

/**
 * Fetch a single schedule by ID
 */
export async function getScheduleById(id: string): Promise<Schedule | null> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from('schedules')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) {
    return null;
  }

  return transformScheduleData(data);
}

/**
 * Create a new schedule
 */
export async function createSchedule(input: ScheduleFormInput): Promise<Schedule> {
  const supabase = createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('로그인이 필요합니다');
  }

  const { data, error } = await supabase
    .from('schedules')
    .insert({
      manager_id: user.id,
      employee_id: input.employeeId,
      date: input.date,
      start_time: input.startTime,
      end_time: input.endTime,
      location: input.location || null,
      notes: input.notes || null,
      status: 'scheduled',
    })
    .select()
    .single();

  if (error) {
    throw new Error('일정 생성에 실패했습니다');
  }

  return transformScheduleData(data);
}

/**
 * Update an existing schedule
 */
export async function updateSchedule(id: string, input: Partial<ScheduleFormInput>): Promise<Schedule> {
  const supabase = createClient();

  const updateData: any = {};

  if (input.employeeId) updateData.employee_id = input.employeeId;
  if (input.date) updateData.date = input.date;
  if (input.startTime) updateData.start_time = input.startTime;
  if (input.endTime) updateData.end_time = input.endTime;
  if (input.location !== undefined) updateData.location = input.location || null;
  if (input.notes !== undefined) updateData.notes = input.notes || null;

  const { data, error } = await supabase
    .from('schedules')
    .update(updateData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw new Error('일정 수정에 실패했습니다');
  }

  return transformScheduleData(data);
}

/**
 * Delete a schedule
 */
export async function deleteSchedule(id: string): Promise<void> {
  const supabase = createClient();

  const { error } = await supabase.from('schedules').delete().eq('id', id);

  if (error) {
    throw new Error('일정 삭제에 실패했습니다');
  }
}

/**
 * Fetch manager's team members (employees assigned to this manager)
 */
export async function getMyEmployees(): Promise<Array<{ id: string; name?: string; email: string }>> {
  const supabase = createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('로그인이 필요합니다');
  }

  const { data, error } = await supabase
    .from('user_profiles')
    .select('id, name, email')
    .eq('manager_id', user.id)
    .eq('role', 'employee');

  if (error) {
    throw new Error('직원 목록을 불러오는데 실패했습니다');
  }

  return data || [];
}

/**
 * Helper function to transform snake_case database fields to camelCase
 */
function transformScheduleData(data: any): Schedule {
  return {
    id: data.id,
    managerId: data.manager_id,
    employeeId: data.employee_id,
    date: data.date,
    startTime: data.start_time,
    endTime: data.end_time,
    location: data.location,
    notes: data.notes,
    status: data.status,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
}

/**
 * Helper function to transform with employee data included
 */
function transformScheduleDataWithEmployee(data: any): ScheduleWithEmployee {
  return {
    ...transformScheduleData(data),
    employee: data.employee || { id: data.employee_id, email: '' },
  };
}
