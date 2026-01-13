'use client';

import { createClient } from '@/lib/supabase';
import type { DashboardUser, ManagerDashboardData, EmployeeDashboardData } from './types';

/**
 * Fetch the current user's dashboard profile with role information
 */
export async function getDashboardUser(): Promise<DashboardUser | null> {
  const supabase = createClient();

  // Get current auth user
  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser) {
    return null;
  }

  // Get user profile from user_profiles table
  const { data: profileData, error: profileError } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', authUser.id)
    .single();

  if (profileError || !profileData) {
    console.error('Failed to fetch user profile:', profileError);
    return null;
  }

  return {
    id: authUser.id,
    email: authUser.email || '',
    user_metadata: authUser.user_metadata,
    role: profileData.role as 'manager' | 'employee',
    name: profileData.name,
    created_at: profileData.created_at,
    updated_at: profileData.updated_at,
  };
}

/**
 * Fetch manager dashboard data
 */
export async function getManagerDashboardData(userId: string): Promise<ManagerDashboardData | null> {
  const supabase = createClient();

  // Get user profile
  const { data: userProfile, error: userError } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (userError || !userProfile) {
    return null;
  }

  const dashboardUser: DashboardUser = {
    id: userId,
    email: userProfile.email,
    user_metadata: {},
    role: userProfile.role as 'manager' | 'employee',
    name: userProfile.name,
    created_at: userProfile.created_at,
    updated_at: userProfile.updated_at,
  };

  // TODO: Fetch team members count, schedule count, pending requests
  // This will be implemented when we create the schedule and team management features

  return {
    user: dashboardUser,
    teamMembersCount: 0,
    scheduleCount: 0,
    pendingRequests: 0,
  };
}

/**
 * Fetch employee dashboard data
 */
export async function getEmployeeDashboardData(userId: string): Promise<EmployeeDashboardData | null> {
  const supabase = createClient();

  // Get user profile
  const { data: userProfile, error: userError } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (userError || !userProfile) {
    return null;
  }

  const dashboardUser: DashboardUser = {
    id: userId,
    email: userProfile.email,
    user_metadata: {},
    role: userProfile.role as 'manager' | 'employee',
    name: userProfile.name,
    created_at: userProfile.created_at,
    updated_at: userProfile.updated_at,
  };

  // TODO: Fetch next shift, hours this week, pending time off
  // This will be implemented when we create the schedule and time-off features

  return {
    user: dashboardUser,
    hoursThisWeek: 0,
    pendingTimeOff: 0,
  };
}
