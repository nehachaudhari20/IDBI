'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Layers,
  FileCheck,
  Eye,
  CheckCircle,
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  User,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const sidebarItems = [
  { label: 'Dashboard', icon: Layers, href: '/officer/dashboard' },
  { label: 'Applications', icon: FileCheck, href: '/officer/applications' },
  { label: 'Monitoring', icon: Eye, href: '/officer/monitoring' },
  { label: 'Approvals', icon: CheckCircle, href: '/officer/approvals' },
  { label: 'Reports', icon: BarChart3, href: '/officer/reports' },
  { label: 'Settings', icon: Settings, href: '/officer/settings' },
];

interface CreditOfficerSidebarProps {
  officerName?: string;
}

export function CreditOfficerSidebar({ officerName = 'Credit Officer' }: CreditOfficerSidebarProps) {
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
          <Link href="/officer/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-idbi-secondary flex items-center justify-center">
              <span className="text-white font-bold text-sm">CU</span>
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-gray-900 text-sm">IDBI Sutra</span>
              <span className="text-xs text-gray-500">Underwriting</span>
            </div>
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

      {/* Officer Info */}
      {!collapsed && (
        <div className="px-4 py-4 border-b border-gray-100">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Officer</p>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-idbi-primary/10 flex items-center justify-center">
              <User className="w-4 h-4 text-idbi-primary" />
            </div>
            <p className="font-medium text-gray-900 truncate">{officerName}</p>
          </div>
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
                  ? 'bg-idbi-secondary/10 text-idbi-secondary-dark font-medium'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-idbi-secondary-dark'
              )}
              title={collapsed ? item.label : undefined}
            >
              <item.icon
                className={cn(
                  'w-5 h-5 flex-shrink-0',
                  isActive ? 'text-idbi-secondary' : 'text-gray-400'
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
