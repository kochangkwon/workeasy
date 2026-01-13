'use client';

import { usePathname } from 'next/navigation';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { managerNavItems, employeeNavItems } from '../lib/nav-items';
import type { DashboardLayoutProps } from '../types';

export function DashboardLayout({ user, children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const navItems = user.role === 'manager' ? managerNavItems : employeeNavItems;

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar user={user} navItems={navItems} currentPath={pathname} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header user={user} />

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="px-8 py-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
