import type { NavItem } from '../types';

export const managerNavItems: NavItem[] = [
  {
    id: 'dashboard',
    label: '대시보드',
    href: '/dashboard',
    icon: 'LayoutDashboard',
  },
  {
    id: 'schedule',
    label: '일정 관리',
    href: '/dashboard/schedule',
    icon: 'Calendar',
  },
  {
    id: 'team',
    label: '팀 관리',
    href: '/dashboard/team',
    icon: 'Users',
  },
  {
    id: 'announcements',
    label: '공지사항',
    href: '/dashboard/announcements',
    icon: 'Bell',
  },
  {
    id: 'reports',
    label: '리포트',
    href: '/dashboard/reports',
    icon: 'BarChart3',
  },
];

export const employeeNavItems: NavItem[] = [
  {
    id: 'dashboard',
    label: '대시보드',
    href: '/dashboard',
    icon: 'LayoutDashboard',
  },
  {
    id: 'schedule',
    label: '일정 확인',
    href: '/dashboard/schedule',
    icon: 'Calendar',
  },
  {
    id: 'time-off',
    label: '휴무 신청',
    href: '/dashboard/time-off',
    icon: 'Clock',
  },
  {
    id: 'messages',
    label: '메시지',
    href: '/dashboard/messages',
    icon: 'MessageSquare',
  },
];
