'use client';

import { useState } from 'react';
import { mockJobs, mockTimeEntries, mockExpenses, mockTMTickets, getEmployeeName, getJobNumber, getBillingStatusLabel, BillingStatus, BILLING_STAGES, getBillingStageIndex, mockEmployees, TimeEntry, Expense, TMTicket, getJobTypeLabel, TM_BILLING_STAGES, checkBudgetStatus, calculateJobCosts } from '@/lib/mockData';
import Link from 'next/link';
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

type ModalType = 'time' | 'expense' | 'tm' | null;

export default function Dashboard() {
  const [jobs, setJobs] = useState(mockJobs);
  const [showArchived, setShowArchived] = useState(false);
  const [selectedJob, setSelectedJob] = useState(jobs.filter(j => j.billingStatus !== 'archived')[0]?.id || '');
  
  // Entry state
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>(mockTimeEntries);
  const [expenses, setExpenses] = useState<Expense[]>(mockExpenses);
  const [tmTickets, setTMTickets] = useState<TMTicket[]>(mockTMTickets);
  
  // Modal state
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  
  // Form state
  const [timeForm, setTimeForm] = useState({ employeeId: '', hours: '', date: new Date().toISOString().split('T')[0] });
  const [expenseForm, setExpenseForm] = useState({ employeeId: '', amount: '', category: 'Materials', description: '', date: new Date().toISOString().split('T')[0] });
  const [tmForm, setTMForm] = useState({ laborHours: '', materialItem: '', materialQty: '', materialCost: '', notes: '', date: new Date().toISOString().split('T')[0] });
  
  const job = jobs.find(j => j.id === selectedJob);
  
  // Calculate costs dynamically from state
  const calculateCosts = (jobId: string) => {
    const jobTimeEntries = timeEntries.filter(t => t.jobId === jobId);
    const jobExpensesList = expenses.filter(e => e.jobId === jobId);
    const jobTMList = tmTickets.filter(t => t.jobId === jobId);
    
    const laborCost = jobTimeEntries.reduce((sum, entry) => {
      const employee = mockEmployees.find(e => e.id === entry.employeeId);
      return sum + (entry.hours * (employee?.hourlyRate || 0));
    }, 0);
    
    const expenseCost = jobExpensesList.reduce((sum, exp) => sum + exp.amount, 0);
    
    const materialCost = jobTMList.reduce((sum, ticket) => {
      return sum + ticket.materials.reduce((matSum, mat) => matSum + (mat.quantity * mat.cost), 0);
    }, 0);
    
    return {
      labor: laborCost,
      expenses: expenseCost,
      materials: materialCost,
      total: laborCost + expenseCost + materialCost,
    };
  };
  
  const costs = calculateCosts(selectedJob);
  const jobTimeEntries = timeEntries.filter(t => t.jobId === selectedJob);
  const jobExpenses = expenses.filter(e => e.jobId === selectedJob);
  const jobTMTickets = tmTickets.filter(t => t.jobId === selectedJob);

  const budgetUtilization = job ? (costs.total / job.budget) * 100 : 0;
  const activeJobs = jobs.filter(j => j.billingStatus !== 'archived');
  
  // Add time entry
  const handleAddTime = () => {
    if (!timeForm.employeeId || !timeForm.hours) return;
    
    const newEntry: TimeEntry = {
      id: `t${Date.now()}`,
      employeeId: timeForm.employeeId,
      jobId: selectedJob,
      date: timeForm.date,
      hours: parseFloat(timeForm.hours),
      approved: false,
      submittedBy: timeForm.employeeId,
    };
    
    setTimeEntries([...timeEntries, newEntry]);
    setTimeForm({ employeeId: '', hours: '', date: new Date().toISOString().split('T')[0] });
    setActiveModal(null);
    toast.success('Time entry added', { description: `${timeForm.hours} hours logged` });
  };
  
  // Add expense
  const handleAddExpense = () => {
    if (!expenseForm.employeeId || !expenseForm.amount || !expenseForm.description) return;
    
    const newExpense: Expense = {
      id: `ex${Date.now()}`,
      employeeId: expenseForm.employeeId,
      jobId: selectedJob,
      date: expenseForm.date,
      amount: parseFloat(expenseForm.amount),
      category: expenseForm.category,
      description: expenseForm.description,
      approved: false,
    };
    
    setExpenses([...expenses, newExpense]);
    setExpenseForm({ employeeId: '', amount: '', category: 'Materials', description: '', date: new Date().toISOString().split('T')[0] });
    setActiveModal(null);
    toast.success('Expense added', { description: `$${expenseForm.amount} for ${expenseForm.description}` });
  };
  
  // Add T&M ticket
  const handleAddTM = () => {
    if (!tmForm.laborHours && !tmForm.materialItem) return;
    
    const materials = tmForm.materialItem ? [{
      item: tmForm.materialItem,
      quantity: parseInt(tmForm.materialQty) || 1,
      cost: parseFloat(tmForm.materialCost) || 0,
    }] : [];
    
    const newTicket: TMTicket = {
      id: `tm${Date.now()}`,
      jobId: selectedJob,
      date: tmForm.date,
      submittedBy: 'e1', // Default to owner
      laborHours: parseFloat(tmForm.laborHours) || 0,
      materials,
      notes: tmForm.notes,
      approved: false,
    };
    
    setTMTickets([...tmTickets, newTicket]);
    setTMForm({ laborHours: '', materialItem: '', materialQty: '', materialCost: '', notes: '', date: new Date().toISOString().split('T')[0] });
    setActiveModal(null);
    toast.success('T&M ticket added', { description: tmForm.notes || 'New ticket created' });
  };

  const handleMarkReady50 = (jobId: string) => {
    const jobName = jobs.find(j => j.id === jobId)?.name;
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'ready_for_50' as BillingStatus } : j
    ));
    toast.success('Ready for 50% billing', {
      description: `Lesley Shaw notified for "${jobName}"`,
    });
  };

  const handleMarkReadyFinal = (jobId: string) => {
    const jobName = jobs.find(j => j.id === jobId)?.name;
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'ready_for_final' as BillingStatus } : j
    ));
    toast.success('Ready for final billing', {
      description: `Lesley Shaw notified for "${jobName}"`,
    });
  };

  // For T&M / Budgetary jobs - single step "ready to bill"
  const handleMarkReadyToBill = (jobId: string) => {
    const jobName = jobs.find(j => j.id === jobId)?.name;
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'ready_for_50' as BillingStatus } : j
    ));
    toast.success('Ready for billing', {
      description: `Lesley Shaw notified for "${jobName}"`,
    });
  };

  const handleMarkBilled50 = (jobId: string) => {
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'billed_50' as BillingStatus } : j
    ));
    toast.success('50% invoice sent');
  };

  const handleMarkPaid50 = (jobId: string) => {
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'paid_50' as BillingStatus } : j
    ));
    toast.success('50% payment received');
  };

  const handleMarkBilledFinal = (jobId: string) => {
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'billed_final' as BillingStatus } : j
    ));
    toast.success('Final invoice sent');
  };

  const handleMarkPaidFinal = (jobId: string) => {
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'paid_final' as BillingStatus } : j
    ));
    toast.success('Payment received in full', {
      description: 'You can now archive this job.',
    });
  };

  const handleArchiveJob = (jobId: string) => {
    const jobName = jobs.find(j => j.id === jobId)?.name;
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'archived' as BillingStatus, status: 'completed' as const } : j
    ));
    const remainingJobs = jobs.filter(j => j.id !== jobId && j.billingStatus !== 'archived');
    if (remainingJobs.length > 0) {
      setSelectedJob(remainingJobs[0].id);
    }
    toast.success('Job archived', {
      description: `"${jobName}" removed from active list.`,
    });
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface-base)' }}>
      {/* Header */}
      <header 
        className="sticky top-0 z-40 px-8 py-4"
        style={{ 
          background: 'var(--surface-raised)',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/dashboard">
            <img 
              src="/akerley-logo.png" 
              alt="Akerley Technologies" 
              className="h-14"
            />
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/dashboard/settings/integrations"
              className="text-sm font-500 transition-colors"
              style={{ color: 'var(--text-secondary)' }}
            >
              Integrations
            </Link>
          </nav>
        </div>
      </header>

      <div className="max-w-7xl mx-auto py-8 px-6">
        {/* Page Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 
              className="font-display text-fluid-lg font-700 mb-1"
              style={{ color: 'var(--text-primary)' }}
            >
              Jobs overview
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              {activeJobs.length} active job{activeJobs.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Link
            href="/dashboard/new-job"
            className="inline-flex items-center px-4 py-2 rounded-lg font-600 text-white transition-all"
            style={{ background: 'var(--orange-500)' }}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New job
          </Link>
        </div>

        {/* Navigation Tabs */}
        <nav 
          className="flex gap-8 mb-8 pb-3"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <Link
            href="/dashboard"
            className="text-sm font-600 pb-3 -mb-3.5 transition-colors"
            style={{ 
              color: 'var(--orange-500)',
              borderBottom: '2px solid var(--orange-500)'
            }}
          >
            Overview
          </Link>
          <Link
            href="/dashboard/helpdesk"
            className="text-sm font-500 pb-3 -mb-3.5 transition-colors"
            style={{ color: 'var(--text-secondary)' }}
          >
            Help desk
          </Link>
          <Link
            href="/dashboard/approvals"
            className="text-sm font-500 pb-3 -mb-3.5 transition-colors"
            style={{ color: 'var(--text-secondary)' }}
          >
            Approvals
          </Link>
          <Link
            href="/dashboard/time-tracking"
            className="text-sm font-500 pb-3 -mb-3.5 transition-colors"
            style={{ color: 'var(--text-secondary)' }}
          >
            Labor
          </Link>
          <Link
            href="/dashboard/calendar"
            className="text-sm font-500 pb-3 -mb-3.5 transition-colors"
            style={{ color: 'var(--text-secondary)' }}
          >
            Calendar
          </Link>
        </nav>

        {/* Job Selector */}
        <div className="mb-6">
          <div className="flex items-center justify-between max-w-md mb-2">
            <label 
              className="text-sm font-500"
              style={{ color: 'var(--text-secondary)' }}
            >
              Select job
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showArchived}
                onChange={(e) => setShowArchived(e.target.checked)}
                className="w-4 h-4 rounded"
              />
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Show archived ({jobs.filter(j => j.billingStatus === 'archived').length})
              </span>
            </label>
          </div>
          <select
            value={selectedJob}
            onChange={(e) => setSelectedJob(e.target.value)}
            className="w-full max-w-md px-4 py-3 rounded-lg font-500 transition-colors"
            style={{ 
              background: 'var(--surface-raised)',
              border: '1px solid var(--border-default)',
              color: 'var(--text-primary)'
            }}
          >
            {(showArchived ? jobs : activeJobs).map(j => (
              <option key={j.id} value={j.id}>
                {getJobNumber(j.id)} — {j.name} {j.billingStatus === 'archived' ? '(Archived)' : ''}
              </option>
            ))}
          </select>
        </div>

        {job && (
          <>
            {/* Billing Progress */}
            <div 
              className="rounded-xl overflow-hidden mb-8"
              style={{ 
                background: 'var(--surface-raised)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              {/* Header with current status */}
              <div 
                className="px-6 py-4 flex items-center justify-between"
                style={{ borderBottom: '1px solid var(--border-subtle)' }}
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-500" style={{ color: 'var(--text-muted)' }}>
                      Billing progress
                    </p>
                    <span 
                      className="text-xs font-600 px-2 py-0.5 rounded"
                      style={{ 
                        background: job.jobType === 'quoted' ? 'var(--navy-100)' : job.jobType === 'budgetary' ? 'var(--orange-100)' : 'var(--neutral-100)',
                        color: job.jobType === 'quoted' ? 'var(--navy-600)' : job.jobType === 'budgetary' ? 'var(--orange-600)' : 'var(--neutral-600)'
                      }}
                    >
                      {getJobTypeLabel(job.jobType)}
                    </span>
                  </div>
                  <p className="font-display text-lg font-600" style={{ color: 'var(--text-primary)' }}>
                    {job.jobType === 'quoted' 
                      ? getBillingStatusLabel(job.billingStatus)
                      : job.billingStatus === 'not_started' ? 'Active'
                        : job.billingStatus === 'ready_for_50' ? 'Ready to bill'
                        : job.billingStatus === 'billed_50' ? 'Billed'
                        : job.billingStatus === 'paid_50' || job.billingStatus === 'paid_final' ? 'Paid'
                        : 'Archived'}
                  </p>
                </div>
                <div 
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                  style={{ background: 'var(--neutral-100)' }}
                >
                  <span className="text-sm font-600" style={{ color: 'var(--text-primary)' }}>
                    {job.jobType === 'quoted' 
                      ? getBillingStageIndex(job.billingStatus) + 1
                      : Math.min(getBillingStageIndex(job.billingStatus) + 1, TM_BILLING_STAGES.length)}
                  </span>
                  <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    of {job.jobType === 'quoted' ? BILLING_STAGES.length : TM_BILLING_STAGES.length}
                  </span>
                </div>
              </div>

              {/* Visual timeline */}
              <div className="px-6 py-5">
                <div className="flex items-center gap-1">
                  {BILLING_STAGES.map((stage, index) => {
                    const currentIndex = getBillingStageIndex(job.billingStatus);
                    const isComplete = index < currentIndex;
                    const isCurrent = index === currentIndex;
                    const isPending = index > currentIndex;
                    
                    // Determine color
                    let bgColor = 'var(--neutral-200)';
                    if (isComplete) bgColor = 'var(--success)';
                    if (isCurrent) {
                      if (job.billingStatus.includes('ready')) bgColor = 'var(--orange-500)';
                      else if (job.billingStatus.includes('paid')) bgColor = 'var(--success)';
                      else if (job.billingStatus === 'archived') bgColor = 'var(--neutral-400)';
                      else bgColor = 'var(--navy-500)';
                    }
                    
                    return (
                      <div key={stage.key} className="flex-1 flex flex-col items-center gap-2">
                        {/* Progress segment */}
                        <div 
                          className="w-full h-2 rounded-full transition-all duration-300"
                          style={{ background: bgColor }}
                        />
                        {/* Label - only show for key milestones */}
                        {(index === 0 || index === 3 || index === 6 || index === 7) && (
                          <p 
                            className="text-xs whitespace-nowrap"
                            style={{ 
                              color: isPending ? 'var(--text-muted)' : 'var(--text-secondary)',
                              fontWeight: isCurrent ? 600 : 400
                            }}
                          >
                            {index === 0 && 'Start'}
                            {index === 3 && '50% paid'}
                            {index === 6 && 'Paid'}
                            {index === 7 && 'Done'}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Next action card */}
              <div 
                className="mx-6 mb-6 p-4 rounded-xl flex items-center justify-between gap-4"
                style={{ 
                  background: job.billingStatus === 'paid_final' 
                    ? 'var(--success-light)' 
                    : job.billingStatus.includes('ready') 
                      ? 'var(--orange-50)'
                      : 'var(--neutral-100)'
                }}
              >
                <div className="flex items-center gap-3">
                  {/* Status icon */}
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ 
                      background: job.billingStatus === 'paid_final'
                        ? 'var(--success)'
                        : job.billingStatus.includes('ready')
                          ? 'var(--orange-500)'
                          : job.billingStatus.includes('paid')
                            ? 'var(--success)'
                            : 'var(--navy-500)'
                    }}
                  >
                    {job.billingStatus === 'paid_final' ? (
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : job.billingStatus.includes('ready') ? (
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ) : job.billingStatus.includes('billed') ? (
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    )}
                  </div>
                  
                  <div>
                    <p className="font-600 text-sm" style={{ color: 'var(--text-primary)' }}>
                      {/* Quoted jobs */}
                      {job.jobType === 'quoted' && job.billingStatus === 'not_started' && 'Ready to start'}
                      {job.jobType === 'quoted' && job.billingStatus === 'ready_for_50' && 'Waiting for 50% invoice'}
                      {job.jobType === 'quoted' && job.billingStatus === 'billed_50' && 'Waiting for 50% payment'}
                      {job.jobType === 'quoted' && job.billingStatus === 'paid_50' && '50% milestone complete'}
                      {job.jobType === 'quoted' && job.billingStatus === 'ready_for_final' && 'Waiting for final invoice'}
                      {job.jobType === 'quoted' && job.billingStatus === 'billed_final' && 'Waiting for final payment'}
                      {job.jobType === 'quoted' && job.billingStatus === 'paid_final' && 'All payments received'}
                      {/* T&M / Budgetary jobs */}
                      {job.jobType !== 'quoted' && job.billingStatus === 'not_started' && 'Job in progress'}
                      {job.jobType !== 'quoted' && job.billingStatus === 'ready_for_50' && 'Waiting for invoice'}
                      {job.jobType !== 'quoted' && job.billingStatus === 'billed_50' && 'Waiting for payment'}
                      {job.jobType !== 'quoted' && (job.billingStatus === 'paid_50' || job.billingStatus === 'paid_final') && 'Payment received'}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {/* Quoted jobs */}
                      {job.jobType === 'quoted' && job.billingStatus === 'not_started' && 'Mark ready when rough-in is complete'}
                      {job.jobType === 'quoted' && job.billingStatus === 'ready_for_50' && 'Send invoice then mark as billed'}
                      {job.jobType === 'quoted' && job.billingStatus === 'billed_50' && 'Mark paid when payment is received'}
                      {job.jobType === 'quoted' && job.billingStatus === 'paid_50' && 'Ready to proceed to final billing'}
                      {job.jobType === 'quoted' && job.billingStatus === 'ready_for_final' && 'Send final invoice then mark as billed'}
                      {job.jobType === 'quoted' && job.billingStatus === 'billed_final' && 'Mark paid when final payment is received'}
                      {job.jobType === 'quoted' && job.billingStatus === 'paid_final' && 'This job can now be archived'}
                      {/* T&M / Budgetary jobs */}
                      {job.jobType !== 'quoted' && job.billingStatus === 'not_started' && 'Mark ready when work is complete'}
                      {job.jobType !== 'quoted' && job.billingStatus === 'ready_for_50' && 'Send invoice then mark as billed'}
                      {job.jobType !== 'quoted' && job.billingStatus === 'billed_50' && 'Mark paid when payment is received'}
                      {job.jobType !== 'quoted' && (job.billingStatus === 'paid_50' || job.billingStatus === 'paid_final') && 'This job can now be archived'}
                    </p>
                  </div>
                </div>

                {/* Action buttons - different based on job type */}
                {/* Quoted jobs: 50% / Final flow */}
                {job.jobType === 'quoted' && (
                  <>
                    {job.billingStatus === 'not_started' && (
                      <button onClick={() => handleMarkReady50(job.id)} className="px-4 py-2 rounded-lg font-600 text-sm text-white transition-colors flex-shrink-0" style={{ background: 'var(--orange-500)' }}>
                        Mark ready for 50%
                      </button>
                    )}
                    {job.billingStatus === 'ready_for_50' && (
                      <button onClick={() => handleMarkBilled50(job.id)} className="px-4 py-2 rounded-lg font-600 text-sm text-white transition-colors flex-shrink-0" style={{ background: 'var(--navy-600)' }}>
                        Mark 50% billed
                      </button>
                    )}
                    {job.billingStatus === 'billed_50' && (
                      <button onClick={() => handleMarkPaid50(job.id)} className="px-4 py-2 rounded-lg font-600 text-sm text-white transition-colors flex-shrink-0" style={{ background: 'var(--success)' }}>
                        Mark 50% paid
                      </button>
                    )}
                    {job.billingStatus === 'paid_50' && (
                      <button onClick={() => handleMarkReadyFinal(job.id)} className="px-4 py-2 rounded-lg font-600 text-sm text-white transition-colors flex-shrink-0" style={{ background: 'var(--orange-500)' }}>
                        Mark ready for final
                      </button>
                    )}
                    {job.billingStatus === 'ready_for_final' && (
                      <button onClick={() => handleMarkBilledFinal(job.id)} className="px-4 py-2 rounded-lg font-600 text-sm text-white transition-colors flex-shrink-0" style={{ background: 'var(--navy-600)' }}>
                        Mark final billed
                      </button>
                    )}
                    {job.billingStatus === 'billed_final' && (
                      <button onClick={() => handleMarkPaidFinal(job.id)} className="px-4 py-2 rounded-lg font-600 text-sm text-white transition-colors flex-shrink-0" style={{ background: 'var(--success)' }}>
                        Mark paid in full
                      </button>
                    )}
                    {job.billingStatus === 'paid_final' && (
                      <button onClick={() => handleArchiveJob(job.id)} className="px-4 py-2 rounded-lg font-600 text-sm transition-colors flex-shrink-0" style={{ background: 'white', color: 'var(--text-primary)', border: '1px solid var(--border-default)' }}>
                        Archive job
                      </button>
                    )}
                  </>
                )}

                {/* T&M / Budgetary jobs: Simple flow */}
                {job.jobType !== 'quoted' && (
                  <>
                    {job.billingStatus === 'not_started' && (
                      <button onClick={() => handleMarkReadyToBill(job.id)} className="px-4 py-2 rounded-lg font-600 text-sm text-white transition-colors flex-shrink-0" style={{ background: 'var(--orange-500)' }}>
                        Mark ready to bill
                      </button>
                    )}
                    {job.billingStatus === 'ready_for_50' && (
                      <button onClick={() => handleMarkBilled50(job.id)} className="px-4 py-2 rounded-lg font-600 text-sm text-white transition-colors flex-shrink-0" style={{ background: 'var(--navy-600)' }}>
                        Mark billed
                      </button>
                    )}
                    {job.billingStatus === 'billed_50' && (
                      <button onClick={() => handleMarkPaidFinal(job.id)} className="px-4 py-2 rounded-lg font-600 text-sm text-white transition-colors flex-shrink-0" style={{ background: 'var(--success)' }}>
                        Mark paid
                      </button>
                    )}
                    {(job.billingStatus === 'paid_50' || job.billingStatus === 'paid_final') && (
                      <button onClick={() => handleArchiveJob(job.id)} className="px-4 py-2 rounded-lg font-600 text-sm transition-colors flex-shrink-0" style={{ background: 'white', color: 'var(--text-primary)', border: '1px solid var(--border-default)' }}>
                        Archive job
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div 
                className="p-6 rounded-xl"
                style={{ 
                  background: 'var(--surface-raised)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <p 
                  className="text-sm font-500 mb-1"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Budget
                </p>
                <p 
                  className="font-display text-3xl font-700"
                  style={{ color: 'var(--text-primary)' }}
                >
                  ${job.budget.toLocaleString()}
                </p>
                <p 
                  className="text-sm mt-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {job.client}
                </p>
              </div>

              <div 
                className="p-6 rounded-xl"
                style={{ 
                  background: 'var(--surface-raised)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <p 
                  className="text-sm font-500 mb-1"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Total costs
                </p>
                <p 
                  className="font-display text-3xl font-700"
                  style={{ color: 'var(--text-primary)' }}
                >
                  ${costs.total.toLocaleString()}
                </p>
                <p 
                  className="text-sm mt-1"
                  style={{ 
                    color: budgetUtilization > 90 ? 'var(--error)' : budgetUtilization > 75 ? 'var(--warning)' : 'var(--success)'
                  }}
                >
                  {budgetUtilization.toFixed(0)}% of budget
                </p>
              </div>

              <div 
                className="p-6 rounded-xl"
                style={{ 
                  background: 'var(--surface-raised)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <p 
                  className="text-sm font-500 mb-1"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Remaining
                </p>
                <p 
                  className="font-display text-3xl font-700"
                  style={{ color: 'var(--text-primary)' }}
                >
                  ${(job.budget - costs.total).toLocaleString()}
                </p>
                <div 
                  className="mt-3 h-2 rounded-full overflow-hidden"
                  style={{ background: 'var(--neutral-200)' }}
                >
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ 
                      width: `${Math.min(budgetUtilization, 100)}%`,
                      background: budgetUtilization > 90 ? 'var(--error)' : budgetUtilization > 75 ? 'var(--warning)' : 'var(--success)'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Quick actions */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={() => setActiveModal('time')}
                className="flex-1 flex items-center gap-3 p-4 rounded-xl transition-colors"
                style={{ 
                  background: 'var(--surface-raised)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--navy-100)' }}
                >
                  <svg className="w-5 h-5" style={{ color: 'var(--navy-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-left">
                  <p className="font-600 text-sm" style={{ color: 'var(--text-primary)' }}>Add time</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{jobTimeEntries.length} entries</p>
                </div>
              </button>
              
              <button
                onClick={() => setActiveModal('expense')}
                className="flex-1 flex items-center gap-3 p-4 rounded-xl transition-colors"
                style={{ 
                  background: 'var(--surface-raised)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--orange-100)' }}
                >
                  <svg className="w-5 h-5" style={{ color: 'var(--orange-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div className="text-left">
                  <p className="font-600 text-sm" style={{ color: 'var(--text-primary)' }}>Add expense</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{jobExpenses.length} items</p>
                </div>
              </button>
              
              <button
                onClick={() => setActiveModal('tm')}
                className="flex-1 flex items-center gap-3 p-4 rounded-xl transition-colors"
                style={{ 
                  background: 'var(--surface-raised)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--success-light)' }}
                >
                  <svg className="w-5 h-5" style={{ color: 'var(--success)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="text-left">
                  <p className="font-600 text-sm" style={{ color: 'var(--text-primary)' }}>Add T&M</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{jobTMTickets.length} tickets</p>
                </div>
              </button>
            </div>

            {/* Cost Breakdown */}
            <div 
              className="rounded-xl p-6 mb-8"
              style={{ 
                background: 'var(--surface-raised)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 
                  className="font-display text-lg font-600"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Cost breakdown
                </h2>
                <button
                  onClick={() => {
                    toast.success('Export started', {
                      description: `Downloading ${job?.name} report to Excel...`,
                    });
                  }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg font-500 text-sm transition-colors"
                  style={{ 
                    background: 'var(--neutral-100)',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Export to Excel
                </button>
              </div>
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Labor</p>
                  <p className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
                    ${costs.labor.toLocaleString()}
                  </p>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                    {jobTimeEntries.length} entries
                  </p>
                </div>
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Materials</p>
                  <p className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
                    ${costs.materials.toLocaleString()}
                  </p>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                    {jobTMTickets.length} tickets
                  </p>
                </div>
                <div>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Expenses</p>
                  <p className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
                    ${costs.expenses.toLocaleString()}
                  </p>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                    {jobExpenses.length} items
                  </p>
                </div>
              </div>
            </div>

            {/* Fieldwire Link */}
            {job.fieldwireUrl && (
              <button
                onClick={() => toast.success('Opening Fieldwire', { description: job.name })}
                className="w-full mb-8 flex items-center justify-between p-4 rounded-xl transition-colors"
                style={{ 
                  background: 'var(--navy-50)',
                  border: '1px solid var(--navy-200)'
                }}
              >
                <div className="flex items-center gap-4">
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ background: 'var(--navy-100)' }}
                  >
                    <svg 
                      className="w-6 h-6"
                      style={{ color: 'var(--navy-600)' }}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="font-600" style={{ color: 'var(--navy-800)' }}>
                      Fieldwire documents
                    </p>
                    <p className="text-sm" style={{ color: 'var(--navy-500)' }}>
                      Plans, photos & tasks
                    </p>
                  </div>
                </div>
                <svg 
                  className="w-5 h-5"
                  style={{ color: 'var(--navy-400)' }}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </button>
            )}

            {/* Time Entries Table */}
            <div 
              className="rounded-xl overflow-hidden mb-8"
              style={{ 
                background: 'var(--surface-raised)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <div className="px-6 py-4" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <h2 className="font-display font-600" style={{ color: 'var(--text-primary)' }}>
                  Recent time entries
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr style={{ background: 'var(--neutral-100)' }}>
                      <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Employee</th>
                      <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Date</th>
                      <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Hours</th>
                      <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobTimeEntries.length > 0 ? jobTimeEntries.map(entry => (
                      <tr key={entry.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                        <td className="py-4 px-6 font-500" style={{ color: 'var(--text-primary)' }}>{getEmployeeName(entry.employeeId)}</td>
                        <td className="py-4 px-6" style={{ color: 'var(--text-secondary)' }}>{new Date(entry.date).toLocaleDateString()}</td>
                        <td className="py-4 px-6 font-600" style={{ color: 'var(--text-primary)' }}>{entry.hours} hrs</td>
                        <td className="py-4 px-6">
                          <span 
                            className="px-2 py-1 rounded-md text-xs font-600"
                            style={entry.approved 
                              ? { background: 'var(--success-light)', color: 'var(--success)' }
                              : { background: 'var(--warning-light)', color: 'var(--warning)' }
                            }
                          >
                            {entry.approved ? 'Approved' : 'Pending'}
                          </span>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={4} className="py-12 text-center" style={{ color: 'var(--text-muted)' }}>
                          No time entries for this job
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeJobs.length === 0 && (
          <div 
            className="rounded-xl p-16 text-center"
            style={{ 
              background: 'var(--surface-raised)',
              border: '1px solid var(--border-subtle)'
            }}
          >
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 
              className="font-display text-lg font-600 mb-2"
              style={{ color: 'var(--text-primary)' }}
            >
              All jobs archived
            </h3>
            <p className="mb-6" style={{ color: 'var(--text-muted)' }}>
              Create a new job to get started
            </p>
            <Link
              href="/dashboard/new-job"
              className="inline-flex items-center px-6 py-3 rounded-lg font-600 text-white"
              style={{ background: 'var(--orange-500)' }}
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New job
            </Link>
          </div>
        )}
      </div>

      {/* Entry Modals */}
      {activeModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'oklch(15% 0.03 250 / 0.6)', backdropFilter: 'blur(4px)' }}
          onClick={() => setActiveModal(null)}
        >
          <div 
            className="w-full max-w-md rounded-xl overflow-hidden"
            style={{ background: 'var(--surface-raised)' }}
            onClick={e => e.stopPropagation()}
          >
            {/* Time Entry Modal */}
            {activeModal === 'time' && (
              <>
                <div 
                  className="px-6 py-4 flex items-center justify-between"
                  style={{ borderBottom: '1px solid var(--border-subtle)' }}
                >
                  <h3 className="font-display text-lg font-600" style={{ color: 'var(--text-primary)' }}>
                    Add time entry
                  </h3>
                  <button onClick={() => setActiveModal(null)} style={{ color: 'var(--text-muted)' }}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Employee
                    </label>
                    <select
                      value={timeForm.employeeId}
                      onChange={e => setTimeForm({ ...timeForm, employeeId: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                    >
                      <option value="">Select employee</option>
                      {mockEmployees.map(emp => (
                        <option key={emp.id} value={emp.id}>{emp.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                        Hours
                      </label>
                      <input
                        type="number"
                        step="0.5"
                        value={timeForm.hours}
                        onChange={e => setTimeForm({ ...timeForm, hours: e.target.value })}
                        placeholder="8"
                        className="w-full px-4 py-3 rounded-lg"
                        style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                        Date
                      </label>
                      <input
                        type="date"
                        value={timeForm.date}
                        onChange={e => setTimeForm({ ...timeForm, date: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg"
                        style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                      />
                    </div>
                  </div>
                  <button
                    onClick={handleAddTime}
                    disabled={!timeForm.employeeId || !timeForm.hours}
                    className="w-full py-3 rounded-lg font-600 text-white transition-colors disabled:opacity-50"
                    style={{ background: 'var(--navy-600)' }}
                  >
                    Add time entry
                  </button>
                </div>
              </>
            )}

            {/* Expense Modal */}
            {activeModal === 'expense' && (
              <>
                <div 
                  className="px-6 py-4 flex items-center justify-between"
                  style={{ borderBottom: '1px solid var(--border-subtle)' }}
                >
                  <h3 className="font-display text-lg font-600" style={{ color: 'var(--text-primary)' }}>
                    Add expense
                  </h3>
                  <button onClick={() => setActiveModal(null)} style={{ color: 'var(--text-muted)' }}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Employee
                    </label>
                    <select
                      value={expenseForm.employeeId}
                      onChange={e => setExpenseForm({ ...expenseForm, employeeId: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                    >
                      <option value="">Select employee</option>
                      {mockEmployees.map(emp => (
                        <option key={emp.id} value={emp.id}>{emp.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                        Amount
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={expenseForm.amount}
                        onChange={e => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                        placeholder="0.00"
                        className="w-full px-4 py-3 rounded-lg"
                        style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                        Category
                      </label>
                      <select
                        value={expenseForm.category}
                        onChange={e => setExpenseForm({ ...expenseForm, category: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg"
                        style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                      >
                        <option>Materials</option>
                        <option>Fuel</option>
                        <option>Tools</option>
                        <option>Supplies</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Description
                    </label>
                    <input
                      type="text"
                      value={expenseForm.description}
                      onChange={e => setExpenseForm({ ...expenseForm, description: e.target.value })}
                      placeholder="What was purchased?"
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Date
                    </label>
                    <input
                      type="date"
                      value={expenseForm.date}
                      onChange={e => setExpenseForm({ ...expenseForm, date: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                    />
                  </div>
                  <button
                    onClick={handleAddExpense}
                    disabled={!expenseForm.employeeId || !expenseForm.amount || !expenseForm.description}
                    className="w-full py-3 rounded-lg font-600 text-white transition-colors disabled:opacity-50"
                    style={{ background: 'var(--orange-500)' }}
                  >
                    Add expense
                  </button>
                </div>
              </>
            )}

            {/* T&M Modal */}
            {activeModal === 'tm' && (
              <>
                <div 
                  className="px-6 py-4 flex items-center justify-between"
                  style={{ borderBottom: '1px solid var(--border-subtle)' }}
                >
                  <h3 className="font-display text-lg font-600" style={{ color: 'var(--text-primary)' }}>
                    Add T&M ticket
                  </h3>
                  <button onClick={() => setActiveModal(null)} style={{ color: 'var(--text-muted)' }}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                        Labor hours
                      </label>
                      <input
                        type="number"
                        step="0.5"
                        value={tmForm.laborHours}
                        onChange={e => setTMForm({ ...tmForm, laborHours: e.target.value })}
                        placeholder="0"
                        className="w-full px-4 py-3 rounded-lg"
                        style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                        Date
                      </label>
                      <input
                        type="date"
                        value={tmForm.date}
                        onChange={e => setTMForm({ ...tmForm, date: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg"
                        style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                      />
                    </div>
                  </div>
                  <div 
                    className="p-4 rounded-lg"
                    style={{ background: 'var(--neutral-100)' }}
                  >
                    <p className="text-sm font-500 mb-3" style={{ color: 'var(--text-secondary)' }}>
                      Material (optional)
                    </p>
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={tmForm.materialItem}
                        onChange={e => setTMForm({ ...tmForm, materialItem: e.target.value })}
                        placeholder="Item name"
                        className="w-full px-4 py-2 rounded-lg"
                        style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="number"
                          value={tmForm.materialQty}
                          onChange={e => setTMForm({ ...tmForm, materialQty: e.target.value })}
                          placeholder="Qty"
                          className="w-full px-4 py-2 rounded-lg"
                          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                        />
                        <input
                          type="number"
                          step="0.01"
                          value={tmForm.materialCost}
                          onChange={e => setTMForm({ ...tmForm, materialCost: e.target.value })}
                          placeholder="Unit cost"
                          className="w-full px-4 py-2 rounded-lg"
                          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Notes
                    </label>
                    <textarea
                      value={tmForm.notes}
                      onChange={e => setTMForm({ ...tmForm, notes: e.target.value })}
                      placeholder="Describe the work performed"
                      rows={2}
                      className="w-full px-4 py-3 rounded-lg resize-none"
                      style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                    />
                  </div>
                  <button
                    onClick={handleAddTM}
                    disabled={!tmForm.laborHours && !tmForm.materialItem}
                    className="w-full py-3 rounded-lg font-600 text-white transition-colors disabled:opacity-50"
                    style={{ background: 'var(--success)' }}
                  >
                    Add T&M ticket
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
