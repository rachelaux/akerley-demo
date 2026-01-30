'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { mockJobs, getJobNumber } from '@/lib/mockData';
import { getCurrentUserRole, getRolePermissions } from '@/lib/rolePermissions';
import MobileHeader from '@/components/MobileHeader';
import MobileNav from '@/components/MobileNav';
import PhoneMockup from '@/components/PhoneMockup';

interface PendingItem {
  id: string;
  type: 'time' | 'expense' | 'tm';
  job: string;
  submittedBy: string;
  date: string;
  amount?: number;
  hours?: number;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
}

const mockPendingItems: PendingItem[] = [
  {
    id: '1',
    type: 'time',
    job: 'j1',
    submittedBy: 'Rich Frampton',
    date: '2024-01-15',
    hours: 16,
    description: 'Team time entry: 2 workers @ 8 hours',
    status: 'pending',
  },
  {
    id: '2',
    type: 'expense',
    job: 'j1',
    submittedBy: 'John Smith',
    date: '2024-01-15',
    amount: 85.50,
    description: 'CAT6 cables - Home Depot',
    status: 'pending',
  },
  {
    id: '3',
    type: 'tm',
    job: 'j2',
    submittedBy: 'Rich Frampton',
    date: '2024-01-14',
    amount: 1250.00,
    description: 'Additional nurse call stations - signed by facilities manager',
    status: 'pending',
  },
  {
    id: '4',
    type: 'time',
    job: 'j2',
    submittedBy: 'John Smith',
    date: '2024-01-14',
    hours: 8.5,
    description: 'Field staff time entry',
    status: 'pending',
  },
];

export default function MobileApprovals() {
  const router = useRouter();
  const [items, setItems] = useState<PendingItem[]>(mockPendingItems);
  const [filter, setFilter] = useState<'all' | 'time' | 'expense' | 'tm'>('all');
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    const role = getCurrentUserRole();
    if (role) {
      const perms = getRolePermissions(role);
      if (!perms.canViewApprovals) {
        // No access - redirect to projects
        router.push('/mobile/projects');
      } else {
        setHasAccess(true);
      }
    } else {
      // Not logged in - redirect to sign in
      router.push('/mobile/sign-in');
    }
  }, [router]);

  const handleApprove = (itemId: string) => {
    setItems(items.map(item =>
      item.id === itemId ? { ...item, status: 'approved' } : item
    ));
  };

  const handleReject = (itemId: string) => {
    setItems(items.map(item =>
      item.id === itemId ? { ...item, status: 'rejected' } : item
    ));
  };

  const filteredItems = items.filter(item => {
    if (filter === 'all') return item.status === 'pending';
    return item.type === filter && item.status === 'pending';
  });

  const getJobName = (jobId: string) => {
    const job = mockJobs.find(j => j.id === jobId);
    return job ? `${getJobNumber(jobId)} - ${job.name}` : 'Unknown Job';
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'time':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'expense':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        );
      case 'tm':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        );
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'time': return 'Time entry';
      case 'expense': return 'Expense';
      case 'tm': return 'T&M ticket';
      default: return type;
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'time': return 'bg-blue-100 text-blue-800';
      case 'expense': return 'bg-green-100 text-green-800';
      case 'tm': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#ea580c] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <PhoneMockup>
      <div className="relative h-full bg-gray-50 flex flex-col">
        <MobileHeader title="Approvals" />

        <div className="flex-1 overflow-y-auto pb-20 phone-content">
          <div className="p-6">
            {/* Filter Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap ${
                  filter === 'all'
                    ? 'bg-[#1e3a5f] text-white'
                    : 'bg-white text-gray-700 border border-gray-300'
                }`}
              >
                All ({items.filter(i => i.status === 'pending').length})
              </button>
              <button
                onClick={() => setFilter('time')}
                className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap ${
                  filter === 'time'
                    ? 'bg-[#1e3a5f] text-white'
                    : 'bg-white text-gray-700 border border-gray-300'
                }`}
              >
                Time ({items.filter(i => i.type === 'time' && i.status === 'pending').length})
              </button>
              <button
                onClick={() => setFilter('expense')}
                className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap ${
                  filter === 'expense'
                    ? 'bg-[#1e3a5f] text-white'
                    : 'bg-white text-gray-700 border border-gray-300'
                }`}
              >
                Expenses ({items.filter(i => i.type === 'expense' && i.status === 'pending').length})
              </button>
              <button
                onClick={() => setFilter('tm')}
                className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap ${
                  filter === 'tm'
                    ? 'bg-[#1e3a5f] text-white'
                    : 'bg-white text-gray-700 border border-gray-300'
                }`}
              >
                T&M ({items.filter(i => i.type === 'tm' && i.status === 'pending').length})
              </button>
            </div>

            {/* Pending Items */}
            {filteredItems.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">All caught up!</h3>
                <p className="text-sm text-gray-600">No pending {filter === 'all' ? 'items' : getTypeLabel(filter).toLowerCase()} to review</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredItems.map((item) => (
                  <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          {getTypeIcon(item.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`px-2 py-0.5 rounded text-xs font-medium ${getTypeBadgeColor(item.type)}`}>
                              {getTypeLabel(item.type)}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-gray-900">{item.description}</p>
                        </div>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Job:</span>
                        <span className="font-medium text-gray-900 text-right truncate max-w-[60%]">{getJobName(item.job)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Submitted by:</span>
                        <span className="font-medium text-gray-900">{item.submittedBy}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Date:</span>
                        <span className="font-medium text-gray-900">{new Date(item.date).toLocaleDateString()}</span>
                      </div>
                      {item.hours && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Hours:</span>
                          <span className="font-medium text-gray-900">{item.hours}</span>
                        </div>
                      )}
                      {item.amount && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Amount:</span>
                          <span className="font-medium text-gray-900">${item.amount.toFixed(2)}</span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleReject(item.id)}
                        className="flex-1 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleApprove(item.id)}
                        className="flex-1 px-4 py-2 bg-[#ea580c] text-white rounded-lg font-medium hover:bg-[#c2410c] transition-colors"
                      >
                        Approve
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <MobileNav />
      </div>
    </PhoneMockup>
  );
}
