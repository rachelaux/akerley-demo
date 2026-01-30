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
}

const demoUsers: DemoUser[] = [
  {
    id: 'owner-1',
    name: 'Vince Cedrone',
    role: 'owner',
    title: 'Business Owner',
    description: 'Full admin access • Approvals • T&M • Time & Expenses'
  },
  {
    id: 'pm-1',
    name: 'Sarah Johnson',
    role: 'pm',
    title: 'Project Manager',
    description: 'Approvals • T&M • Time & Expenses'
  },
  {
    id: 'foreman-1',
    name: 'Mike Rodriguez',
    role: 'foreman',
    title: 'Foreman',
    description: 'T&M • Crew Time Entry • Own Time & Expenses'
  },
  {
    id: 'crew-1',
    name: 'David Chen',
    role: 'crew',
    title: 'Crew Member',
    description: 'Own Time & Expenses'
  },
  {
    id: 'contractor-1',
    name: 'Lisa Martinez',
    role: 'contractor',
    title: 'Independent Contractor',
    description: 'Own Time & Expenses'
  }
];

export default function RoleSelectionModal() {
  const { showRoleModal, setShowRoleModal, setRole } = useDemoContext();
  const [selectedUser, setSelectedUser] = useState<string>('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  console.log('RoleSelectionModal render, showRoleModal:', showRoleModal);

  // Handle ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowRoleModal(false);
        setSelectedUser('');
      }
    };

    if (showRoleModal) {
      document.addEventListener('keydown', handleEsc);
      // Prevent body scroll when modal is open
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
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={handleBackdropClick}>
      <div
        className="relative origin-center"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '400px',
          height: '820px',
          transform: 'scale(min(1, (100vh - 80px) / 820px, (100vw - 80px) / 400px))',
        }}
      >
        {/* Phone Frame */}
        <div className="bg-black rounded-[3rem] p-3 shadow-2xl w-full h-full">
          {/* Phone screen bezel */}
          <div className="bg-gray-900 rounded-[2.5rem] p-2 h-full">
            {/* Screen */}
            <div className="relative bg-white rounded-[2rem] overflow-hidden h-full w-full">
              {/* Top notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-black rounded-b-3xl z-50 w-[180px] h-[30px]">
                <div className="flex items-center justify-center h-full gap-2">
                  <div className="w-14 h-1 bg-gray-800 rounded-full"></div>
                </div>
              </div>

              {/* Screen content */}
              <div className="relative h-full w-full overflow-hidden bg-gray-50">
                {/* Header - matches mobile app style */}
                <div className="bg-black text-white px-6 pt-10 pb-4 sticky top-0 z-40">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <h1 className="text-xl font-bold">Select Your Role</h1>
                      <p className="text-sm text-gray-300">Demo Mode</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="px-6 pt-6 pb-8 overflow-y-auto phone-content" style={{ height: 'calc(100% - 82px)' }}>
          <h2 className="text-xl font-semibold mb-2">Sign in as:</h2>
          <p className="text-sm text-gray-600 mb-6">
            Choose a role to see the customized mobile experience
          </p>

          {/* Role Selection */}
          <div className="space-y-3 mb-8">
            {demoUsers.map((user) => (
              <button
                key={user.id}
                onClick={() => setSelectedUser(user.id)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  selectedUser === user.id
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{user.name}</h3>
                      {selectedUser === user.id && (
                        <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <p className="text-sm font-medium text-gray-700 mb-1">{user.title}</p>
                    <p className="text-xs text-gray-500">{user.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Sign In Button */}
          <button
            onClick={handleSelect}
            disabled={!selectedUser}
            className="w-full bg-black text-white py-4 rounded-lg font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed mb-6"
          >
            Sign In
          </button>

          <p className="text-xs text-gray-500 text-center mb-8">
            This is a demo environment. Different roles have access to different features based on their permissions.
          </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Power button */}
        <div className="absolute -right-1 top-32 w-1 h-16 bg-gray-700 rounded-l"></div>

        {/* Volume buttons */}
        <div className="absolute -left-1 top-28 w-1 h-8 bg-gray-700 rounded-r"></div>
        <div className="absolute -left-1 top-40 w-1 h-12 bg-gray-700 rounded-r"></div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
