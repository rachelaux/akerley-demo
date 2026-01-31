'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useDemoContext, UserRole } from './DemoProvider';

export interface DemoUser {
  id: string;
  name: string;
  role: UserRole;
  title: string;
  description: string;
  initial: string;
}

const demoUsers: DemoUser[] = [
  {
    id: 'owner-1',
    name: 'Bruce Akerley',
    role: 'owner',
    title: 'Owner',
    description: 'Jobs · Approvals · Billing · Tracking',
    initial: 'BA'
  },
  {
    id: 'office-manager-1',
    name: 'Lesley Shaw',
    role: 'office_manager',
    title: 'Office Manager',
    description: 'Approvals · Billing',
    initial: 'LS'
  },
  {
    id: 'project-manager-1',
    name: 'Rich Frampton',
    role: 'project_manager',
    title: 'Project Manager',
    description: 'Jobs · Time · Expenses · T&M',
    initial: 'RF'
  },
  {
    id: 'field-staff-1',
    name: 'John Smith',
    role: 'field_staff',
    title: 'Field Staff',
    description: 'Time · Expenses · Job assignments',
    initial: 'JS'
  }
];

export default function RoleSelectionModal() {
  const { showRoleModal, setShowRoleModal, setRole } = useDemoContext();
  const [selectedUser, setSelectedUser] = useState<string>('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowRoleModal(false);
        setSelectedUser('');
      }
    };

    if (showRoleModal) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [showRoleModal, setShowRoleModal]);

  const handleSelect = () => {
    if (!selectedUser) return;
    const user = demoUsers.find(u => u.id === selectedUser);
    if (user) {
      setRole(user.role, user.id, user.name);
    }
  };

  const handleBackdropClick = () => {
    setShowRoleModal(false);
    setSelectedUser('');
  };

  if (!showRoleModal || !mounted) return null;

  const modalContent = (
    <div 
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: 'oklch(15% 0.03 250 / 0.85)', backdropFilter: 'blur(4px)' }}
      onClick={handleBackdropClick}
    >
      <div
        className="relative origin-center"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '380px',
          height: '780px',
          transform: 'scale(min(1, (100vh - 80px) / 780px, (100vw - 80px) / 380px))',
        }}
      >
        {/* Phone Frame */}
        <div 
          className="rounded-[2.75rem] p-2 w-full h-full"
          style={{ background: 'oklch(10% 0.02 250)' }}
        >
          {/* Screen */}
          <div 
            className="relative rounded-[2.25rem] overflow-hidden h-full w-full"
            style={{ background: 'var(--surface-raised)' }}
          >
            {/* Top notch area */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-50 w-[140px] h-[28px] rounded-b-2xl" style={{ background: 'oklch(10% 0.02 250)' }} />

            {/* Header */}
            <div 
              className="px-6 pt-14 pb-6"
              style={{ background: 'var(--navy-800)' }}
            >
              <img 
                src="/akerley-logo.png" 
                alt="Akerley Technologies" 
                className="h-8 mb-4"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
              <h1 className="font-display text-2xl font-700 text-white">
                Choose your role
              </h1>
            </div>

            {/* Content */}
            <div className="px-6 py-6 overflow-y-auto phone-content" style={{ height: 'calc(100% - 140px)' }}>
              {/* Role Selection */}
              <div className="space-y-3 mb-8">
                {demoUsers.map((user) => {
                  const isSelected = selectedUser === user.id;
                  return (
                    <button
                      key={user.id}
                      onClick={() => setSelectedUser(user.id)}
                      className="w-full text-left p-4 rounded-xl transition-all duration-200"
                      style={{ 
                        background: isSelected ? 'var(--orange-50)' : 'var(--neutral-100)',
                        border: `2px solid ${isSelected ? 'var(--orange-500)' : 'transparent'}`,
                      }}
                    >
                      <div className="flex items-center gap-4">
                        <div 
                          className="w-12 h-12 rounded-full flex items-center justify-center font-display font-600 text-sm"
                          style={{ 
                            background: isSelected ? 'var(--orange-500)' : 'var(--navy-600)',
                            color: 'white'
                          }}
                        >
                          {user.initial}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 
                              className="font-600"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {user.name}
                            </h3>
                            {isSelected && (
                              <svg 
                                className="w-4 h-4 flex-shrink-0"
                                style={{ color: 'var(--orange-500)' }}
                                fill="currentColor" 
                                viewBox="0 0 20 20"
                              >
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                          <p 
                            className="text-sm font-500 mb-0.5"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {user.title}
                          </p>
                          <p 
                            className="text-xs"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {user.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Sign in button */}
              <button
                onClick={handleSelect}
                disabled={!selectedUser}
                className="w-full py-3 rounded-xl font-display font-600 text-white transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ 
                  background: selectedUser ? 'var(--orange-500)' : 'var(--neutral-400)',
                }}
              >
                Continue as {selectedUser ? demoUsers.find(u => u.id === selectedUser)?.name.split(' ')[0] : '...'}
              </button>

              <p 
                className="text-xs text-center mt-6"
                style={{ color: 'var(--text-muted)' }}
              >
                Different roles have different feature access
              </p>
            </div>
          </div>
        </div>

        {/* Physical buttons */}
        <div 
          className="absolute -right-0.5 top-28 w-1 h-14 rounded-l"
          style={{ background: 'oklch(20% 0.02 250)' }}
        />
        <div 
          className="absolute -left-0.5 top-24 w-1 h-8 rounded-r"
          style={{ background: 'oklch(20% 0.02 250)' }}
        />
        <div 
          className="absolute -left-0.5 top-36 w-1 h-12 rounded-r"
          style={{ background: 'oklch(20% 0.02 250)' }}
        />
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
