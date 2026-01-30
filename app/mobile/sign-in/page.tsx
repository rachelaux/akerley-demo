'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import PhoneMockup from '@/components/PhoneMockup';

export type UserRole = 'owner' | 'pm' | 'foreman' | 'crew' | 'contractor';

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

export default function MobileSignIn() {
  const router = useRouter();
  const [selectedUser, setSelectedUser] = useState<string>('');

  const handleSignIn = () => {
    if (!selectedUser) return;

    const user = demoUsers.find(u => u.id === selectedUser);
    if (user) {
      // Store user role in localStorage for demo purposes
      localStorage.setItem('demoUserRole', user.role);
      localStorage.setItem('demoUserName', user.name);
      localStorage.setItem('demoUserId', user.id);

      // Redirect to appropriate first page based on role
      if (user.role === 'owner' || user.role === 'pm') {
        router.push('/mobile/approvals');
      } else {
        router.push('/mobile/time-entry');
      }
    }
  };

  return (
    <PhoneMockup>
      <div className="relative h-full bg-gradient-to-b from-blue-600 to-blue-800 flex flex-col">
        {/* Header */}
        <div className="px-6 pt-12 pb-8 text-white">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-center mb-2">Spectra Mobile</h1>
          <p className="text-blue-100 text-center text-sm">Demo Mode - Select a Role</p>
        </div>

        {/* Content */}
        <div className="flex-1 bg-gray-50 rounded-t-3xl px-6 pt-8 overflow-y-auto phone-content">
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
            onClick={handleSignIn}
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
    </PhoneMockup>
  );
}
