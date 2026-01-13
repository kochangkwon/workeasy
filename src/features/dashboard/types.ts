import type { AuthUser } from '@/features/auth/types';

// User profile with role information
export interface DashboardUser extends AuthUser {
  role: 'manager' | 'employee';
  name?: string;
  created_at?: string;
  updated_at?: string;
}

// Navigation menu item
export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  badge?: number;
}

// Manager dashboard data
export interface ManagerDashboardData {
  user: DashboardUser;
  teamMembersCount: number;
  scheduleCount: number;
  pendingRequests: number;
}

// Employee dashboard data
export interface EmployeeDashboardData {
  user: DashboardUser;
  nextShift?: {
    date: string;
    startTime: string;
    endTime: string;
    location?: string;
  };
  hoursThisWeek: number;
  pendingTimeOff: number;
}

// Dashboard layout props
export interface DashboardLayoutProps {
  user: DashboardUser;
  children: React.ReactNode;
}

// Sidebar props
export interface SidebarProps {
  user: DashboardUser;
  navItems: NavItem[];
  currentPath: string;
}

// Header props
export interface HeaderProps {
  user: DashboardUser;
}
