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
        router.push('/mobile/jobs');
      } else {
        setHasAccess(true);
      }
    } else {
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
    return job ? `${getJobNumber(jobId)} - ${job.name}` : 'Unknown job';
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'time':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'expense':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        );
      case 'tm':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

  const getTypeBadgeStyle = (type: string) => {
    switch (type) {
      case 'time': return { bg: 'var(--navy-100)', color: 'var(--navy-700)' };
      case 'expense': return { bg: 'var(--success-light)', color: 'var(--success)' };
      case 'tm': return { bg: 'var(--orange-100)', color: 'var(--orange-700)' };
      default: return { bg: 'var(--neutral-200)', color: 'var(--neutral-700)' };
    }
  };

  if (!hasAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--surface-raised)' }}>
        <div className="text-center">
          <div 
            className="w-16 h-16 border-4 rounded-full animate-spin mx-auto mb-4"
            style={{ borderColor: 'var(--orange-500)', borderTopColor: 'transparent' }}
          />
          <p style={{ color: 'var(--text-secondary)' }}>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <PhoneMockup>
      <div className="relative h-full flex flex-col" style={{ background: 'var(--surface-base)' }}>
        <MobileHeader title="Approvals" />

        <div className="flex-1 overflow-y-auto pb-20 phone-content">
          <div className="p-4">
            {/* Filter tabs */}
            <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
              {[
                { key: 'all', label: 'All', count: items.filter(i => i.status === 'pending').length },
                { key: 'time', label: 'Time', count: items.filter(i => i.type === 'time' && i.status === 'pending').length },
                { key: 'expense', label: 'Expenses', count: items.filter(i => i.type === 'expense' && i.status === 'pending').length },
                { key: 'tm', label: 'T&M', count: items.filter(i => i.type === 'tm' && i.status === 'pending').length },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key as typeof filter)}
                  className="px-4 py-2 rounded-lg font-500 text-sm whitespace-nowrap transition-colors"
                  style={{
                    background: filter === tab.key ? 'var(--navy-700)' : 'var(--surface-raised)',
                    color: filter === tab.key ? 'white' : 'var(--text-secondary)',
                    border: filter === tab.key ? 'none' : '1px solid var(--border-default)'
                  }}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </div>

            {/* Pending items */}
            {filteredItems.length === 0 ? (
              <div className="text-center py-16">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'var(--neutral-100)' }}
                >
                  <svg 
                    className="w-8 h-8" 
                    style={{ color: 'var(--text-muted)' }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-display text-lg font-600 mb-2" style={{ color: 'var(--text-primary)' }}>
                  All caught up!
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  No pending {filter === 'all' ? 'items' : getTypeLabel(filter).toLowerCase()} to review
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredItems.map((item) => {
                  const badgeStyle = getTypeBadgeStyle(item.type);
                  return (
                    <div 
                      key={item.id} 
                      className="rounded-xl p-4"
                      style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
                    >
                      {/* Header */}
                      <div className="flex items-start gap-3 mb-3">
                        <div 
                          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: 'var(--neutral-100)', color: 'var(--text-muted)' }}
                        >
                          {getTypeIcon(item.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span 
                              className="px-2 py-1 rounded text-xs font-600"
                              style={{ background: badgeStyle.bg, color: badgeStyle.color }}
                            >
                              {getTypeLabel(item.type)}
                            </span>
                          </div>
                          <p className="text-sm font-500" style={{ color: 'var(--text-primary)' }}>
                            {item.description}
                          </p>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span style={{ color: 'var(--text-muted)' }}>Job:</span>
                          <span 
                            className="font-500 text-right truncate max-w-[60%]"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {getJobName(item.job)}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span style={{ color: 'var(--text-muted)' }}>Submitted by:</span>
                          <span className="font-500" style={{ color: 'var(--text-primary)' }}>
                            {item.submittedBy}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span style={{ color: 'var(--text-muted)' }}>Date:</span>
                          <span className="font-500" style={{ color: 'var(--text-primary)' }}>
                            {new Date(item.date).toLocaleDateString()}
                          </span>
                        </div>
                        {item.hours && (
                          <div className="flex justify-between text-sm">
                            <span style={{ color: 'var(--text-muted)' }}>Hours:</span>
                            <span className="font-500" style={{ color: 'var(--text-primary)' }}>
                              {item.hours}
                            </span>
                          </div>
                        )}
                        {item.amount && (
                          <div className="flex justify-between text-sm">
                            <span style={{ color: 'var(--text-muted)' }}>Amount:</span>
                            <span className="font-500" style={{ color: 'var(--text-primary)' }}>
                              ${item.amount.toFixed(2)}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleReject(item.id)}
                          className="flex-1 px-4 py-2 rounded-lg font-600 text-sm transition-colors"
                          style={{ 
                            background: 'var(--surface-raised)', 
                            border: '1px solid var(--border-default)',
                            color: 'var(--text-secondary)' 
                          }}
                        >
                          Reject
                        </button>
                        <button
                          onClick={() => handleApprove(item.id)}
                          className="flex-1 px-4 py-2 rounded-lg font-600 text-sm text-white transition-colors"
                          style={{ background: 'var(--orange-500)' }}
                        >
                          Approve
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <MobileNav />
      </div>
    </PhoneMockup>
  );
}
