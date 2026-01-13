'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard,
  Calendar,
  Users,
  Bell,
  BarChart3,
  Clock,
  MessageSquare,
  LogOut,
} from 'lucide-react';
import type { SidebarProps } from '../types';

const iconMap = {
  LayoutDashboard,
  Calendar,
  Users,
  Bell,
  BarChart3,
  Clock,
  MessageSquare,
};

export function Sidebar({ user, navItems, currentPath }: SidebarProps) {
  const pathname = usePathname();

  const handleLogout = async () => {
    const { signOut } = await import('@/features/auth/api');
    try {
      await signOut();
      window.location.href = '/auth/login';
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-200">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
            W
          </div>
          <span className="font-bold text-gray-900">WorkEasy</span>
        </Link>
      </div>

      {/* User Info Section */}
      <div className="px-6 py-4 border-b border-gray-200">
        <p className="text-sm font-medium text-gray-900">{user.email}</p>
        <p className="text-xs text-gray-500 mt-1">
          {user.role === 'manager' ? '매니저' : '알바생'}
        </p>
      </div>

      {/* Navigation Section */}
      <nav className="flex-1 overflow-y-auto px-4 py-6">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const IconComponent = iconMap[item.icon as keyof typeof iconMap];
            const isActive = pathname === item.href;

            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {IconComponent && <IconComponent className="w-5 h-5" />}
                  <span>{item.label}</span>
                  {item.badge && item.badge > 0 && (
                    <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout Button */}
      <div className="px-4 py-6 border-t border-gray-200">
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full flex items-center justify-center gap-2 text-gray-700 border-gray-300 hover:bg-gray-50"
        >
          <LogOut className="w-4 h-4" />
          로그아웃
        </Button>
      </div>
    </aside>
  );
}
