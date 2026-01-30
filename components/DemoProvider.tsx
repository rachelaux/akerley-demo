'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export type UserRole = 'owner' | 'office_manager' | 'project_manager' | 'field_staff';
export type ViewMode = 'mobile' | 'desktop' | null;

interface DemoContextValue {
  currentView: ViewMode;
  userRole: UserRole | null;
  userName: string | null;
  userId: string | null;
  isLoading: boolean;
  setView: (view: 'mobile' | 'desktop') => void;
  setRole: (role: UserRole, userId: string, userName: string) => void;
  clearRole: () => void;
  showRoleModal: boolean;
  setShowRoleModal: (show: boolean) => void;
}

const DemoContext = createContext<DemoContextValue | undefined>(undefined);

export function useDemoContext() {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error('useDemoContext must be used within DemoProvider');
  }
  return context;
}

interface DemoProviderProps {
  children: ReactNode;
}

export function DemoProvider({ children }: DemoProviderProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [currentView, setCurrentView] = useState<ViewMode>(null);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showRoleModal, setShowRoleModal] = useState(false);

  // Initialize from localStorage on mount
  useEffect(() => {
    const savedView = localStorage.getItem('demoViewMode') as ViewMode;
    const savedRole = localStorage.getItem('demoUserRole') as UserRole | null;
    const savedName = localStorage.getItem('demoUserName');
    const savedId = localStorage.getItem('demoUserId');

    setCurrentView(savedView);
    setUserRole(savedRole);
    setUserName(savedName);
    setUserId(savedId);
    setIsLoading(false);
  }, []);

  const setView = useCallback((view: 'mobile' | 'desktop') => {
    setCurrentView(view);
    localStorage.setItem('demoViewMode', view);

    if (view === 'mobile') {
      // Check if user has a role
      const role = localStorage.getItem('demoUserRole');

      if (!role) {
        // No role, show modal
        setShowRoleModal(true);
      } else {
        // Has role, navigate to last mobile route or default
        const lastRoute = localStorage.getItem('demoLastMobileRoute');
        router.push(lastRoute || '/mobile/time-entry');
      }
    } else {
      // Desktop view
      const lastRoute = localStorage.getItem('demoLastDesktopRoute');
      router.push(lastRoute || '/dashboard');
    }
  }, [router]);

  const setRole = useCallback((role: UserRole, id: string, name: string) => {
    setUserRole(role);
    setUserId(id);
    setUserName(name);

    localStorage.setItem('demoUserRole', role);
    localStorage.setItem('demoUserId', id);
    localStorage.setItem('demoUserName', name);

    // After setting role, navigate to mobile
    setShowRoleModal(false);
    const lastRoute = localStorage.getItem('demoLastMobileRoute');
    router.push(lastRoute || '/mobile/time-entry');
  }, [router]);

  const clearRole = useCallback(() => {
    setUserRole(null);
    setUserId(null);
    setUserName(null);
    setCurrentView(null);

    localStorage.removeItem('demoUserRole');
    localStorage.removeItem('demoUserId');
    localStorage.removeItem('demoUserName');
    localStorage.removeItem('demoViewMode');
    localStorage.removeItem('demoLastMobileRoute');
    localStorage.removeItem('demoLastDesktopRoute');

    router.push('/');
  }, [router]);

  // Track current route for persistence
  useEffect(() => {
    if (!pathname) return;

    if (pathname.startsWith('/mobile') && pathname !== '/mobile/sign-in') {
      localStorage.setItem('demoLastMobileRoute', pathname);
    } else if (pathname.startsWith('/dashboard')) {
      localStorage.setItem('demoLastDesktopRoute', pathname);
    }
  }, [pathname]);

  const value: DemoContextValue = {
    currentView,
    userRole,
    userName,
    userId,
    isLoading,
    setView,
    setRole,
    clearRole,
    showRoleModal,
    setShowRoleModal,
  };

  return (
    <DemoContext.Provider value={value}>
      {children}
    </DemoContext.Provider>
  );
}
