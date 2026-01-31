'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getCurrentUserRole, getRolePermissions } from '@/lib/rolePermissions';

export default function MobileNav() {
  const pathname = usePathname();
  const [permissions, setPermissions] = useState({
    canViewApprovals: false,
    canSubmitTM: false,
    canViewJobs: true,
  });

  useEffect(() => {
    const role = getCurrentUserRole();
    if (role) {
      const perms = getRolePermissions(role);
      setPermissions({
        canViewApprovals: perms.canViewApprovals,
        canSubmitTM: perms.canSubmitTM,
        canViewJobs: perms.canViewJobs,
      });
    }
  }, []);

  const allNavItems = [
    {
      name: 'Jobs',
      href: '/mobile/jobs',
      icon: (active: boolean) => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.5 : 1.75} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      requiresPermission: 'canViewJobs',
    },
    {
      name: 'Approvals',
      href: '/mobile/approvals',
      icon: (active: boolean) => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.5 : 1.75} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      requiresPermission: 'canViewApprovals',
    },
    {
      name: 'Time',
      href: '/mobile/time-entry',
      icon: (active: boolean) => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.5 : 1.75} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      name: 'Expenses',
      href: '/mobile/expenses',
      icon: (active: boolean) => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.5 : 1.75} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      name: 'T&M',
      href: '/mobile/tm-ticket',
      icon: (active: boolean) => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.5 : 1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      requiresPermission: 'canSubmitTM',
    },
  ];

  const navItems = allNavItems.filter(item => {
    if (!item.requiresPermission) return true;
    return permissions[item.requiresPermission as keyof typeof permissions];
  });

  return (
    <nav 
      className="absolute bottom-0 left-0 right-0 z-50 safe-area-bottom"
      style={{ 
        background: 'var(--surface-raised)',
        borderTop: '1px solid var(--border-subtle)'
      }}
    >
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className="flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors"
              style={{ color: isActive ? 'var(--orange-500)' : 'var(--text-muted)' }}
            >
              {item.icon(isActive)}
              <span 
                className="text-xs"
                style={{ fontWeight: isActive ? 600 : 500 }}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
