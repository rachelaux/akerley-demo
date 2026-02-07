'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import NotificationDropdown from './NotificationDropdown';

interface NavItem {
  label: string;
  href: string;
  matchPaths?: string[]; // Additional paths that should highlight this nav item
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Jobs', href: '/dashboard', matchPaths: ['/dashboard/job', '/dashboard/new-job'] },
  { label: 'Help desk', href: '/dashboard/helpdesk' },
  { label: 'Approvals', href: '/dashboard/approvals' },
  { label: 'Billing', href: '/dashboard/billing' },
  { label: 'Reports', href: '/dashboard/reports', matchPaths: ['/dashboard/reports/'] },
  { label: 'Calendar', href: '/dashboard/calendar' },
  { label: 'Admin', href: '/dashboard/admin', matchPaths: ['/dashboard/admin/'] },
];

export default function DashboardHeader() {
  const pathname = usePathname();

  const isActive = (item: NavItem) => {
    if (pathname === item.href) return true;
    if (item.matchPaths) {
      return item.matchPaths.some(path => pathname.startsWith(path));
    }
    return false;
  };

  return (
    <header
      className="sticky top-0 z-40 px-8 py-2"
      style={{
        background: 'var(--surface-raised)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center">
          <img
            src="/Akerley-Tech-Logo-Modern-Blue.svg"
            alt="Akerley Technologies"
            className="h-14"
          />
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm font-500 rounded-lg transition-all"
                style={{
                  color: active ? 'var(--orange-600)' : 'var(--text-secondary)',
                  background: active ? 'var(--orange-50)' : 'transparent',
                }}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Notifications */}
          <NotificationDropdown />
        </nav>
      </div>
    </header>
  );
}
