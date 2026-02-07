'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import DashboardHeader from '@/components/DashboardHeader';
import { 
  mockJobs, 
  mockTimeEntries, 
  mockExpenses, 
  mockTMTickets,
  Job, 
  BillingStatus,
  getJobTypeLabel,
  getBillingStagesForJob,
  checkBudgetStatus,
} from '@/lib/mockData';

type BillingFilter = 'all' | 'ready' | 'outstanding' | 'paid';

// Calculate actual cost for a job
const calculateJobCost = (jobId: string): number => {
  const laborCost = mockTimeEntries
    .filter(t => t.jobId === jobId)
    .reduce((sum, t) => sum + (t.hours * 75), 0); // $75/hr assumed rate
  
  const expenseCost = mockExpenses
    .filter(e => e.jobId === jobId)
    .reduce((sum, e) => sum + e.amount, 0);
  
  const materialsCost = mockTMTickets
    .filter(t => t.jobId === jobId)
    .reduce((sum, t) => {
      const matCost = t.materials?.reduce((m, mat) => m + (mat.quantity * (mat.unitCost || 0)), 0) || 0;
      return sum + matCost;
    }, 0);
  
  return laborCost + expenseCost + materialsCost;
};

// Get billing action label based on job type and current status
const getBillingAction = (job: Job): { label: string; nextStatus: BillingStatus } | null => {
  if (job.jobType === 'quoted') {
    switch (job.billingStatus) {
      case 'ready_for_50':
        return { label: 'Send 50% invoice', nextStatus: 'billed_50' };
      case 'billed_50':
        return { label: 'Mark 50% paid', nextStatus: 'paid_50' };
      case 'paid_50':
        return { label: 'Ready for final', nextStatus: 'ready_for_final' };
      case 'ready_for_final':
        return { label: 'Send final invoice', nextStatus: 'billed_final' };
      case 'billed_final':
        return { label: 'Mark paid in full', nextStatus: 'paid_final' };
      case 'paid_final':
        return { label: 'Close job', nextStatus: 'archived' };
      default:
        return null;
    }
  } else {
    // T&M and Budgetary
    switch (job.billingStatus) {
      case 'ready_to_bill':
        return { label: 'Send invoice', nextStatus: 'billed' as BillingStatus };
      case 'billed':
        return { label: 'Mark paid', nextStatus: 'paid' as BillingStatus };
      case 'paid':
        return { label: 'Close job', nextStatus: 'archived' };
      default:
        return null;
    }
  }
};

// Check if job is ready to bill
const isReadyToBill = (job: Job): boolean => {
  if (job.jobType === 'quoted') {
    return job.billingStatus === 'ready_for_50' || job.billingStatus === 'ready_for_final';
  }
  return job.billingStatus === 'ready_to_bill';
};

// Check if job has outstanding invoice
const isOutstanding = (job: Job): boolean => {
  if (job.jobType === 'quoted') {
    return job.billingStatus === 'billed_50' || job.billingStatus === 'billed_final';
  }
  return job.billingStatus === 'billed';
};

// Check if job is paid (or partially paid for quoted)
const isPaid = (job: Job): boolean => {
  if (job.jobType === 'quoted') {
    return job.billingStatus === 'paid_50' || job.billingStatus === 'paid_final' || job.billingStatus === 'archived';
  }
  return job.billingStatus === 'paid' || job.billingStatus === 'archived';
};

// Get billing status display
const getBillingStatusDisplay = (job: Job): { label: string; color: string; bg: string } => {
  if (job.jobType === 'quoted') {
    switch (job.billingStatus) {
      case 'ready_for_50':
        return { label: 'Ready for 50%', color: 'var(--orange-700)', bg: 'var(--orange-100)' };
      case 'billed_50':
        return { label: '50% invoiced', color: 'var(--navy-700)', bg: 'var(--navy-100)' };
      case 'paid_50':
        return { label: '50% paid', color: 'var(--success)', bg: 'var(--success-light)' };
      case 'ready_for_final':
        return { label: 'Ready for final', color: 'var(--orange-700)', bg: 'var(--orange-100)' };
      case 'billed_final':
        return { label: 'Final invoiced', color: 'var(--navy-700)', bg: 'var(--navy-100)' };
      case 'paid_final':
        return { label: 'Paid in full', color: 'var(--success)', bg: 'var(--success-light)' };
      case 'archived':
        return { label: 'Closed', color: 'var(--text-muted)', bg: 'var(--neutral-100)' };
      default:
        return { label: 'Active', color: 'var(--text-secondary)', bg: 'var(--neutral-100)' };
    }
  } else {
    switch (job.billingStatus) {
      case 'ready_to_bill':
        return { label: 'Ready to bill', color: 'var(--orange-700)', bg: 'var(--orange-100)' };
      case 'billed':
        return { label: 'Invoiced', color: 'var(--navy-700)', bg: 'var(--navy-100)' };
      case 'paid':
        return { label: 'Paid', color: 'var(--success)', bg: 'var(--success-light)' };
      case 'archived':
        return { label: 'Closed', color: 'var(--text-muted)', bg: 'var(--neutral-100)' };
      default:
        return { label: 'Active', color: 'var(--text-secondary)', bg: 'var(--neutral-100)' };
    }
  }
};

export default function Billing() {
  const [filter, setFilter] = useState<BillingFilter>('all');
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  
  // Get billable jobs (exclude those not started and archived)
  const billableJobs = jobs.filter(j => 
    j.billingStatus !== 'not_started' && 
    j.billingStatus !== 'archived' &&
    j.status === 'active'
  );
  
  const readyToBillJobs = billableJobs.filter(isReadyToBill);
  const outstandingJobs = billableJobs.filter(isOutstanding);
  const paidJobs = jobs.filter(isPaid);
  
  // Calculate totals
  const readyToBillTotal = readyToBillJobs.reduce((sum, job) => {
    if (job.jobType === 'quoted') {
      if (job.billingStatus === 'ready_for_50') {
        return sum + (job.quotedAmount || 0) * 0.5;
      }
      if (job.billingStatus === 'ready_for_final') {
        return sum + (job.quotedAmount || 0) * 0.5;
      }
    }
    return sum + calculateJobCost(job.id);
  }, 0);
  
  const outstandingTotal = outstandingJobs.reduce((sum, job) => {
    if (job.jobType === 'quoted') {
      if (job.billingStatus === 'billed_50') {
        return sum + (job.quotedAmount || 0) * 0.5;
      }
      if (job.billingStatus === 'billed_final') {
        return sum + (job.quotedAmount || 0) * 0.5;
      }
    }
    return sum + calculateJobCost(job.id);
  }, 0);
  
  // Filter jobs based on current tab
  const filteredJobs = filter === 'all' 
    ? billableJobs
    : filter === 'ready'
    ? readyToBillJobs
    : filter === 'outstanding'
    ? outstandingJobs
    : paidJobs;
  
  const handleBillingAction = (jobId: string, nextStatus: BillingStatus) => {
    setJobs(prev => prev.map(job => 
      job.id === jobId ? { ...job, billingStatus: nextStatus } : job
    ));
    
    const statusMessages: Record<string, { title: string; description: string }> = {
      'billed_50': { title: '50% invoice sent', description: 'Invoice has been generated and sent to the client.' },
      'paid_50': { title: '50% payment received', description: 'Payment recorded. Job ready for final billing when complete.' },
      'ready_for_final': { title: 'Ready for final billing', description: 'Job marked as ready for final invoice.' },
      'billed_final': { title: 'Final invoice sent', description: 'Final invoice has been generated and sent to the client.' },
      'paid_final': { title: 'Payment complete', description: 'Job fully paid. Ready to close.' },
      'billed': { title: 'Invoice sent', description: 'Invoice has been generated and sent to the client.' },
      'paid': { title: 'Payment received', description: 'Payment recorded. Job ready to close.' },
      'archived': { title: 'Job closed', description: 'Job has been archived and removed from active billing.' },
    };
    
    const message = statusMessages[nextStatus] || { title: 'Status updated', description: '' };
    toast.success(message.title, { description: message.description });
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface-base)' }}>
      <DashboardHeader />

      <div className="max-w-7xl mx-auto py-8 px-6">
        {/* Page header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 
              className="font-display text-fluid-lg font-700 mb-1"
              style={{ color: 'var(--text-primary)' }}
            >
              Billing
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Manage invoicing and payments
            </p>
          </div>
          <button
            className="inline-flex items-center px-4 py-2 rounded-lg font-600 text-white transition-all"
            style={{ background: 'var(--orange-500)' }}
            onClick={() => toast.info('Export started', { description: 'Generating billing report...' })}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export report
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div 
            className="p-6 rounded-xl"
            style={{ background: 'var(--orange-50)', border: '1px solid var(--orange-200)' }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--orange-100)' }}
              >
                <svg className="w-5 h-5" style={{ color: 'var(--orange-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <p className="text-sm font-500" style={{ color: 'var(--orange-700)' }}>
                Ready to bill
              </p>
            </div>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--orange-700)' }}>
              ${readyToBillTotal.toLocaleString()}
            </p>
            <p className="text-sm mt-1" style={{ color: 'var(--orange-600)' }}>
              {readyToBillJobs.length} job{readyToBillJobs.length !== 1 ? 's' : ''}
            </p>
          </div>
          
          <div 
            className="p-6 rounded-xl"
            style={{ background: 'var(--navy-50)', border: '1px solid var(--navy-200)' }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--navy-100)' }}
              >
                <svg className="w-5 h-5" style={{ color: 'var(--navy-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-sm font-500" style={{ color: 'var(--navy-700)' }}>
                Outstanding
              </p>
            </div>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--navy-700)' }}>
              ${outstandingTotal.toLocaleString()}
            </p>
            <p className="text-sm mt-1" style={{ color: 'var(--navy-600)' }}>
              {outstandingJobs.length} invoice{outstandingJobs.length !== 1 ? 's' : ''}
            </p>
          </div>
          
          <div 
            className="p-6 rounded-xl"
            style={{ background: 'var(--success-light)', border: '1px solid var(--success)' }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(34, 197, 94, 0.2)' }}
              >
                <svg className="w-5 h-5" style={{ color: 'var(--success)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-sm font-500" style={{ color: 'var(--success-dark)' }}>
                Paid this month
              </p>
            </div>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--success-dark)' }}>
              $24,500
            </p>
            <p className="text-sm mt-1" style={{ color: 'var(--success)' }}>
              3 jobs completed
            </p>
          </div>
          
          <div 
            className="p-6 rounded-xl"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--neutral-100)' }}
              >
                <svg className="w-5 h-5" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <p className="text-sm font-500" style={{ color: 'var(--text-secondary)' }}>
                Active jobs
              </p>
            </div>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
              {billableJobs.length}
            </p>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              In billing workflow
            </p>
          </div>
        </div>

        {/* Filter tabs */}
        <div 
          className="rounded-xl p-6 mb-6"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
        >
          <nav className="flex gap-6 pb-3" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
            {[
              { key: 'all', label: 'All', count: billableJobs.length },
              { key: 'ready', label: 'Ready to bill', count: readyToBillJobs.length },
              { key: 'outstanding', label: 'Outstanding', count: outstandingJobs.length },
              { key: 'paid', label: 'Paid', count: paidJobs.length },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key as BillingFilter)}
                className="text-sm whitespace-nowrap pb-3 -mb-3 transition-colors"
                style={{
                  fontWeight: filter === tab.key ? 600 : 500,
                  color: filter === tab.key ? 'var(--orange-500)' : 'var(--text-secondary)',
                  borderBottom: filter === tab.key ? '2px solid var(--orange-500)' : 'none'
                }}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </nav>
        </div>

        {/* Job list */}
        <div className="space-y-4">
          {filteredJobs.length === 0 ? (
            <div 
              className="rounded-xl p-16 text-center"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: 'var(--neutral-100)' }}
              >
                <svg className="w-8 h-8" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="font-600 mb-2" style={{ color: 'var(--text-primary)' }}>
                No jobs in this category
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Jobs will appear here when they're ready for billing
              </p>
            </div>
          ) : (
            filteredJobs.map(job => {
              const status = getBillingStatusDisplay(job);
              const action = getBillingAction(job);
              const actualCost = calculateJobCost(job.id);
              const budgetStatus = checkBudgetStatus(job, actualCost);
              
              return (
                <div
                  key={job.id}
                  className="rounded-xl p-6 transition-all"
                  style={{ 
                    background: 'var(--surface-raised)', 
                    border: '1px solid var(--border-subtle)' 
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        {/* Job number */}
                        <span 
                          className="px-2 py-1 rounded-md text-xs font-700 font-mono tracking-wide"
                          style={{ background: 'var(--navy-100)', color: 'var(--navy-700)', border: '1px solid var(--navy-200)' }}
                        >
                          {job.number}
                        </span>
                        {/* Job type */}
                        <span 
                          className="px-2 py-1 text-xs font-600 rounded-md"
                          style={{ 
                            background: job.jobType === 'quoted' ? 'var(--purple-100)' : job.jobType === 'budgetary' ? 'var(--warning-light)' : 'var(--neutral-100)',
                            color: job.jobType === 'quoted' ? 'var(--purple-700)' : job.jobType === 'budgetary' ? 'var(--warning-dark)' : 'var(--text-secondary)'
                          }}
                        >
                          {getJobTypeLabel(job.jobType)}
                        </span>
                        {/* Billing status */}
                        <span 
                          className="px-2 py-1 text-xs font-600 rounded-md"
                          style={{ background: status.bg, color: status.color }}
                        >
                          {status.label}
                        </span>
                        {/* Budget warning for budgetary jobs */}
                        {job.jobType === 'budgetary' && budgetStatus !== 'under' && (
                          <span 
                            className="px-2 py-1 text-xs font-600 rounded-md flex items-center gap-1"
                            style={{ 
                              background: budgetStatus === 'over' ? 'var(--error-light)' : 'var(--warning-light)',
                              color: budgetStatus === 'over' ? 'var(--error)' : 'var(--warning-dark)'
                            }}
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                            {budgetStatus === 'over' ? 'Over budget' : 'Near limit'}
                          </span>
                        )}
                      </div>
                      
                      <h3 className="font-display text-lg font-600 mb-1 truncate" style={{ color: 'var(--text-primary)' }}>
                        <Link 
                          href={`/dashboard/job/${job.id}`}
                          className="hover:underline"
                        >
                          {job.name}
                        </Link>
                      </h3>
                      
                      <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>
                        {job.client}
                      </p>
                      
                      {/* Billing amounts */}
                      <div className="flex items-center gap-6 text-sm">
                        {job.jobType === 'quoted' && job.quotedAmount && (
                          <>
                            <div>
                              <span style={{ color: 'var(--text-muted)' }}>Quoted: </span>
                              <span className="font-600" style={{ color: 'var(--text-primary)' }}>
                                ${job.quotedAmount.toLocaleString()}
                              </span>
                            </div>
                            {job.purchaseOrderNumber && (
                              <div>
                                <span style={{ color: 'var(--text-muted)' }}>PO: </span>
                                <span className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                                  {job.purchaseOrderNumber}
                                </span>
                              </div>
                            )}
                          </>
                        )}
                        {job.jobType === 'budgetary' && job.budgetaryAmount && (
                          <>
                            <div>
                              <span style={{ color: 'var(--text-muted)' }}>Not to exceed: </span>
                              <span className="font-600" style={{ color: 'var(--text-primary)' }}>
                                ${job.budgetaryAmount.toLocaleString()}
                              </span>
                            </div>
                            <div>
                              <span style={{ color: 'var(--text-muted)' }}>Actual: </span>
                              <span 
                                className="font-600"
                                style={{ color: budgetStatus === 'over' ? 'var(--error)' : budgetStatus === 'approaching' ? 'var(--warning-dark)' : 'var(--text-primary)' }}
                              >
                                ${actualCost.toLocaleString()}
                              </span>
                            </div>
                          </>
                        )}
                        {job.jobType === 'tm' && (
                          <div>
                            <span style={{ color: 'var(--text-muted)' }}>Total: </span>
                            <span className="font-600" style={{ color: 'var(--text-primary)' }}>
                              ${actualCost.toLocaleString()}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex items-center gap-3">
                      {action && (
                        <button
                          onClick={() => handleBillingAction(job.id, action.nextStatus)}
                          className="px-4 py-2 rounded-lg font-600 text-sm transition-colors flex items-center gap-2"
                          style={{ 
                            background: action.nextStatus === 'archived' ? 'var(--neutral-100)' : 'var(--orange-500)',
                            color: action.nextStatus === 'archived' ? 'var(--text-primary)' : 'white'
                          }}
                        >
                          {action.nextStatus.includes('billed') ? (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                          ) : action.nextStatus.includes('paid') ? (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : action.nextStatus === 'archived' ? (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                            </svg>
                          ) : (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                          )}
                          {action.label}
                        </button>
                      )}
                      
                      <Link
                        href={`/dashboard/job/${job.id}`}
                        className="px-3 py-2 rounded-lg text-sm font-500 transition-colors"
                        style={{ border: '1px solid var(--border-default)', color: 'var(--text-secondary)' }}
                      >
                        View job
                      </Link>
                    </div>
                  </div>
                  
                  {/* Progress bar for quoted jobs */}
                  {job.jobType === 'quoted' && (
                    <div className="mt-4 pt-4" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                      <div className="flex items-center gap-2">
                        {getBillingStagesForJob('quoted').slice(0, -1).map((stage, idx) => {
                          const currentIdx = getBillingStagesForJob('quoted').findIndex(s => s.key === job.billingStatus);
                          const isComplete = idx < currentIdx;
                          const isCurrent = idx === currentIdx;
                          
                          return (
                            <div key={stage.key} className="flex-1">
                              <div className="flex items-center gap-2">
                                <div 
                                  className="flex-1 h-2 rounded-full"
                                  style={{ 
                                    background: isComplete || isCurrent 
                                      ? 'var(--orange-500)' 
                                      : 'var(--neutral-200)'
                                  }}
                                />
                                {idx < getBillingStagesForJob('quoted').length - 2 && (
                                  <div 
                                    className="w-2 h-2 rounded-full"
                                    style={{ 
                                      background: isComplete 
                                        ? 'var(--success)' 
                                        : 'var(--neutral-200)'
                                    }}
                                  />
                                )}
                              </div>
                              <p 
                                className="text-xs mt-1 text-center"
                                style={{ 
                                  color: isCurrent ? 'var(--orange-600)' : 'var(--text-muted)',
                                  fontWeight: isCurrent ? 600 : 400
                                }}
                              >
                                {stage.shortLabel}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
