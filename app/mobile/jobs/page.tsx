'use client';

import { useState, useEffect } from 'react';
import { mockJobs, getJobNumber, getBillingStatusLabel, BillingStatus, BILLING_STAGES, getBillingStageIndex } from '@/lib/mockData';
import { getCurrentUserRole, getRolePermissions } from '@/lib/rolePermissions';
import MobileHeader from '@/components/MobileHeader';
import MobileNav from '@/components/MobileNav';
import PhoneMockup from '@/components/PhoneMockup';
import { toast } from 'sonner';

const getBillingStatusStyle = (status: BillingStatus) => {
  switch (status) {
    case 'not_started':
      return { bg: 'var(--neutral-200)', color: 'var(--neutral-700)' };
    case 'ready_for_50':
      return { bg: 'var(--orange-100)', color: 'var(--orange-600)' };
    case 'billed_50':
      return { bg: 'var(--navy-100)', color: 'var(--navy-600)' };
    case 'paid_50':
      return { bg: 'var(--success-light)', color: 'var(--success)' };
    case 'ready_for_final':
      return { bg: 'var(--orange-100)', color: 'var(--orange-600)' };
    case 'billed_final':
      return { bg: 'var(--navy-100)', color: 'var(--navy-600)' };
    case 'paid_final':
      return { bg: 'var(--success-light)', color: 'var(--success)' };
    case 'archived':
      return { bg: 'var(--neutral-100)', color: 'var(--neutral-500)' };
    default:
      return { bg: 'var(--neutral-200)', color: 'var(--neutral-600)' };
  }
};

const getProgressColor = (status: BillingStatus) => {
  if (status === 'archived') return 'var(--neutral-400)';
  if (status.includes('paid') || status === 'billed_final') return 'var(--success)';
  if (status.includes('ready')) return 'var(--orange-500)';
  return 'var(--navy-500)';
};

export default function MobileJobs() {
  const [permissions, setPermissions] = useState({
    canMarkBillingReady: false,
    canViewJobs: true,
  });
  const [jobs, setJobs] = useState(mockJobs);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);

  useEffect(() => {
    const role = getCurrentUserRole();
    if (role) {
      const perms = getRolePermissions(role);
      setPermissions({
        canMarkBillingReady: perms.canMarkBillingReady,
        canViewJobs: perms.canViewJobs,
      });
    }
  }, []);

  const handleFieldwireClick = (jobName: string) => {
    toast.success('Link to Fieldwire for job documents', {
      description: `Opening ${jobName} in Fieldwire...`,
    });
  };

  const handleMarkReady50 = (jobId: string, jobName: string) => {
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'ready_for_50' as BillingStatus } : j
    ));
    toast.success('Ready for 50% billing', {
      description: `Lesley Shaw notified for ${jobName}`,
    });
  };

  const handleMarkReadyFinal = (jobId: string, jobName: string) => {
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'ready_for_final' as BillingStatus } : j
    ));
    toast.success('Ready for final billing', {
      description: `Lesley Shaw notified for ${jobName}`,
    });
  };

  const getProgressPercent = (status: BillingStatus) => {
    const index = getBillingStageIndex(status);
    return ((index + 1) / BILLING_STAGES.length) * 100;
  };

  const activeJobs = jobs.filter(j => j.billingStatus !== 'archived');

  return (
    <PhoneMockup>
      <div className="relative h-full flex flex-col" style={{ background: 'var(--surface-base)' }}>
        <MobileHeader title="Jobs" />

        <div className="flex-1 overflow-y-auto pb-20 phone-content">
          <div className="px-4 py-4">
            {/* Stats row */}
            <div className="flex gap-4 mb-6">
              <div 
                className="flex-1 p-3 rounded-xl"
                style={{ background: 'var(--neutral-100)' }}
              >
                <p className="font-display text-2xl font-700" style={{ color: 'var(--navy-800)' }}>
                  {activeJobs.length}
                </p>
                <p className="text-xs font-500" style={{ color: 'var(--text-muted)' }}>Active</p>
              </div>
              <div 
                className="flex-1 p-3 rounded-xl"
                style={{ background: 'var(--orange-50)' }}
              >
                <p className="font-display text-2xl font-700" style={{ color: 'var(--orange-600)' }}>
                  {activeJobs.filter(j => j.billingStatus === 'ready_for_50' || j.billingStatus === 'ready_for_final').length}
                </p>
                <p className="text-xs font-500" style={{ color: 'var(--orange-600)' }}>Billing pending</p>
              </div>
            </div>

            {/* Jobs list */}
            <div className="space-y-3">
              {activeJobs.map((job) => {
                const statusStyle = getBillingStatusStyle(job.billingStatus);
                const isExpanded = expandedJob === job.id;
                
                return (
                  <div 
                    key={job.id} 
                    className="rounded-xl overflow-hidden transition-all duration-200"
                    style={{ 
                      background: 'var(--surface-raised)',
                      border: `1px solid ${isExpanded ? 'var(--border-default)' : 'var(--border-subtle)'}`
                    }}
                  >
                    <button
                      onClick={() => setExpandedJob(isExpanded ? null : job.id)}
                      className="w-full text-left p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1.5">
                            <span 
                              className="text-xs font-600"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              {getJobNumber(job.id)}
                            </span>
                            <span 
                              className="px-2 py-0.5 rounded-md text-xs font-600"
                              style={{ background: statusStyle.bg, color: statusStyle.color }}
                            >
                              {getBillingStatusLabel(job.billingStatus)}
                            </span>
                          </div>
                          <h3 
                            className="font-600 text-sm leading-snug"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {job.name}
                          </h3>
                          <p 
                            className="text-xs mt-1"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {job.client}
                          </p>
                        </div>
                        <svg 
                          className="w-5 h-5 flex-shrink-0 transition-transform duration-200"
                          style={{ 
                            color: 'var(--text-muted)',
                            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0)'
                          }}
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </button>

                    {/* Expanded content */}
                    <div 
                      className="animate-height"
                      style={{ gridTemplateRows: isExpanded ? '1fr' : '0fr' }}
                    >
                      <div className="overflow-hidden">
                        <div 
                          className="px-4 pb-4 pt-1"
                          style={{ borderTop: '1px solid var(--border-subtle)' }}
                        >
                          {/* Progress bar */}
                          <div className="py-3">
                            <div className="flex items-center justify-between mb-2">
                              <p className="text-xs font-500" style={{ color: 'var(--text-muted)' }}>
                                Progress
                              </p>
                              <p className="text-xs font-600" style={{ color: 'var(--text-secondary)' }}>
                                {getBillingStageIndex(job.billingStatus) + 1} of {BILLING_STAGES.length}
                              </p>
                            </div>
                            <div 
                              className="h-1.5 rounded-full overflow-hidden"
                              style={{ background: 'var(--neutral-200)' }}
                            >
                              <div 
                                className="h-full rounded-full transition-all duration-300"
                                style={{ 
                                  width: `${getProgressPercent(job.billingStatus)}%`,
                                  background: getProgressColor(job.billingStatus)
                                }}
                              />
                            </div>
                          </div>

                          {/* Job details */}
                          <div className="flex gap-6 py-3">
                            <div>
                              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Budget</p>
                              <p className="font-600 text-sm" style={{ color: 'var(--text-primary)' }}>
                                ${job.budget.toLocaleString()}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Type</p>
                              <p className="font-600 text-sm" style={{ color: 'var(--text-primary)' }}>
                                {job.type}
                              </p>
                            </div>
                          </div>

                          {/* Fieldwire link */}
                          <button
                            onClick={() => handleFieldwireClick(job.name)}
                            className="w-full flex items-center justify-between p-3 rounded-lg mb-3 transition-colors"
                            style={{ 
                              background: 'var(--neutral-100)',
                              border: '1px solid var(--border-subtle)'
                            }}
                          >
                            <div className="flex items-center gap-3">
                              <div 
                                className="w-9 h-9 rounded-lg flex items-center justify-center"
                                style={{ background: 'var(--navy-100)' }}
                              >
                                <svg 
                                  className="w-4 h-4"
                                  style={{ color: 'var(--navy-600)' }}
                                  fill="none" 
                                  stroke="currentColor" 
                                  viewBox="0 0 24 24"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                              </div>
                              <div className="text-left">
                                <p className="text-sm font-600" style={{ color: 'var(--text-primary)' }}>
                                  Fieldwire
                                </p>
                                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                                  Plans & documents
                                </p>
                              </div>
                            </div>
                            <svg 
                              className="w-4 h-4"
                              style={{ color: 'var(--text-muted)' }}
                              fill="none" 
                              stroke="currentColor" 
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </button>

                          {/* Billing actions */}
                          {permissions.canMarkBillingReady && (
                            <div className="space-y-2">
                              {job.billingStatus === 'not_started' && (
                                <button
                                  onClick={() => handleMarkReady50(job.id, job.name)}
                                  className="w-full py-3 px-4 rounded-lg font-600 text-sm text-white transition-colors"
                                  style={{ background: 'var(--orange-500)' }}
                                >
                                  Mark ready for 50%
                                </button>
                              )}
                              {job.billingStatus === 'paid_50' && (
                                <button
                                  onClick={() => handleMarkReadyFinal(job.id, job.name)}
                                  className="w-full py-3 px-4 rounded-lg font-600 text-sm text-white transition-colors"
                                  style={{ background: 'var(--orange-500)' }}
                                >
                                  Mark ready for final
                                </button>
                              )}
                              {(job.billingStatus === 'ready_for_50' || job.billingStatus === 'billed_50') && (
                                <p 
                                  className="text-xs text-center py-2"
                                  style={{ color: 'var(--text-muted)' }}
                                >
                                  Awaiting 50% payment
                                </p>
                              )}
                              {(job.billingStatus === 'ready_for_final' || job.billingStatus === 'billed_final') && (
                                <p 
                                  className="text-xs text-center py-2"
                                  style={{ color: 'var(--text-muted)' }}
                                >
                                  Awaiting final payment
                                </p>
                              )}
                              {job.billingStatus === 'paid_final' && (
                                <p 
                                  className="text-xs text-center py-2 font-500"
                                  style={{ color: 'var(--success)' }}
                                >
                                  Job complete
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {activeJobs.length === 0 && (
              <div className="text-center py-16">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'var(--neutral-100)' }}
                >
                  <svg 
                    className="w-8 h-8"
                    style={{ color: 'var(--text-muted)' }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 
                  className="font-display text-lg font-600 mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  No active jobs
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  All jobs have been archived
                </p>
              </div>
            )}
          </div>
        </div>

        <MobileNav />
      </div>
    </PhoneMockup>
  );
}
