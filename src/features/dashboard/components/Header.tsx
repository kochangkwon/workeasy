'use client';

import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { Bell, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { HeaderProps } from '../types';

export function Header({ user }: HeaderProps) {
  const currentDate = format(new Date(), 'yyyy년 M월 d일 EEEE', { locale: ko });

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="px-8 py-4 flex items-center justify-between gap-6">
        {/* Left Section - Date */}
        <div>
          <p className="text-sm text-gray-600">{currentDate}</p>
        </div>

        {/* Middle Section - Search */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="검색..."
              className="pl-10 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
            />
          </div>
        </div>

        {/* Right Section - Notifications */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="relative text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </Button>

          {/* User Avatar */}
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
              {user.email.charAt(0).toUpperCase()}
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-gray-900">{user.email.split('@')[0]}</p>
              <p className="text-xs text-gray-500">{user.role === 'manager' ? '매니저' : '알바생'}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
