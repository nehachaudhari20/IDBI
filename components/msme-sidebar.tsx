'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  CreditCard,
  FileCheck,
  FileStack,
  MessageSquare,
  Bell,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { SutraLogo } from '@/components/idbi-logo';
import { useState } from 'react';

const sidebarItems = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/msme/dashboard' },
  { label: 'Financial Identity', icon: FileCheck, href: '/msme/identity' },
  { label: 'Health Card', icon: CreditCard, href: '/msme/health-card' },
  { label: 'Loan Readiness', icon: FileStack, href: '/msme/loan-readiness' },
  { label: 'Apply Loan', icon: FileStack, href: '/msme/apply-loan' },
  { label: 'Financial Coach', icon: MessageSquare, href: '/msme/coach' },
  { label: 'Notifications', icon: Bell, href: '/msme/notifications' },
  { label: 'Settings', icon: Settings, href: '/msme/settings' },
];

interface MSMESidebarProps {
  businessName?: string;
}

export function MSMESidebar({ businessName = 'Your Business' }: MSMESidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen bg-white border-r border-gray-100 transition-all duration-300 z-40',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Logo Section */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-100">
        {!collapsed && (
          <Link href="/msme/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-idbi-primary flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-semibold text-idbi-primary">Sutra</span>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5 text-gray-500" />
          ) : (
            <ChevronLeft className="w-5 h-5 text-gray-500" />
          )}
        </button>
      </div>

      {/* Business Name */}
      {!collapsed && (
        <div className="px-4 py-4 border-b border-gray-100">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Business</p>
          <p className="font-medium text-gray-900 truncate">{businessName}</p>
        </div>
      )}

      {/* Navigation */}
      <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100vh-12rem)]">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200',
                isActive
                  ? 'bg-idbi-primary/10 text-idbi-primary font-medium'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-idbi-primary'
              )}
              title={collapsed ? item.label : undefined}
            >
              <item.icon
                className={cn(
                  'w-5 h-5 flex-shrink-0',
                  isActive ? 'text-idbi-primary' : 'text-gray-400'
                )}
              />
              {!collapsed && <span className="text-sm">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-gray-100 bg-white">
        <Link
          href="/"
          className={cn(
            'flex items-center gap-3 px-3 py-3 rounded-xl text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200'
          )}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span className="text-sm">Logout</span>}
        </Link>
      </div>
    </aside>
  );
}
