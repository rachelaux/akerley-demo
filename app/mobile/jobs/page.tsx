'use client';

import { useState, useEffect } from 'react';
import { mockJobs, mockEmployees, getJobNumber, getBillingStatusLabel, BillingStatus, BILLING_STAGES, getBillingStageIndex, Job, TimeEntry, Expense, TMTicket, mockTimeEntries, mockExpenses, mockTMTickets, mockMaterials, searchMaterials, Material, getJobTypeLabel, TM_BILLING_STAGES, checkBudgetStatus, calculateJobCosts } from '@/lib/mockData';
import { getCurrentUserRole, getCurrentUserName, getRolePermissions } from '@/lib/rolePermissions';
import MobileHeader from '@/components/MobileHeader';
import MobileNav from '@/components/MobileNav';
import PhoneMockup from '@/components/PhoneMockup';
import { toast } from 'sonner';

type EntryModal = 'time' | 'expense' | 'tm' | null;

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
    canSubmitTime: true,
    canSubmitExpenses: true,
    canSubmitTM: true,
  });
  const [jobs, setJobs] = useState(mockJobs);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<EntryModal>(null);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  
  // Form states
  const [timeForm, setTimeForm] = useState({ hours: '', date: new Date().toISOString().split('T')[0] });
  const [expenseForm, setExpenseForm] = useState({ 
    amount: '', 
    category: 'Materials', 
    description: '', 
    date: new Date().toISOString().split('T')[0],
    receiptScanned: false,
    scanning: false,
  });
  const [tmForm, setTMForm] = useState({ 
    laborHours: '', 
    materialId: '',
    materialItem: '', 
    materialQty: '', 
    materialCost: '', 
    materialNotes: '', // For "other" items not in dropdown
    notes: '', 
    date: new Date().toISOString().split('T')[0] 
  });
  const [materialSearch, setMaterialSearch] = useState('');
  const [showMaterialDropdown, setShowMaterialDropdown] = useState(false);
  const filteredMaterials = materialSearch ? searchMaterials(materialSearch) : mockMaterials.slice(0, 10);

  // Mock time entries state for tracking
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>(mockTimeEntries);
  const [expenses, setExpenses] = useState<Expense[]>(mockExpenses);
  const [tmTickets, setTMTickets] = useState<TMTicket[]>(mockTMTickets);

  useEffect(() => {
    const role = getCurrentUserRole();
    if (role) {
      const perms = getRolePermissions(role);
      setPermissions({
        canMarkBillingReady: perms.canMarkBillingReady,
        canViewJobs: perms.canViewJobs,
        canSubmitTime: perms.canSubmitTime,
        canSubmitExpenses: perms.canSubmitExpenses,
        canSubmitTM: perms.canSubmitTM,
      });
    }
  }, []);

  const handleFieldwireClick = (jobName: string) => {
    toast.success('Opening Fieldwire', {
      description: `Loading ${jobName} documents...`,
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

  // For T&M / Budgetary jobs - single step "ready to bill"
  const handleMarkReadyToBill = (jobId: string, jobName: string) => {
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'ready_for_50' as BillingStatus } : j // Reusing ready_for_50 as "ready_to_bill"
    ));
    toast.success('Ready for billing', {
      description: `Lesley Shaw notified for ${jobName}`,
    });
  };

  const getProgressPercent = (status: BillingStatus) => {
    const index = getBillingStageIndex(status);
    return ((index + 1) / BILLING_STAGES.length) * 100;
  };

  const openEntryModal = (type: EntryModal, jobId: string) => {
    setSelectedJobId(jobId);
    setActiveModal(type);
    // Reset forms
    setTimeForm({ hours: '', date: new Date().toISOString().split('T')[0] });
    setExpenseForm({ amount: '', category: 'Materials', description: '', date: new Date().toISOString().split('T')[0], receiptScanned: false, scanning: false });
    setTMForm({ laborHours: '', materialId: '', materialItem: '', materialQty: '', materialCost: '', materialNotes: '', notes: '', date: new Date().toISOString().split('T')[0] });
    setMaterialSearch('');
    setShowMaterialDropdown(false);
  };

  const selectMaterial = (material: Material) => {
    setTMForm({
      ...tmForm,
      materialId: material.id,
      materialItem: material.description,
      materialCost: material.defaultUnitCost?.toString() || '',
      materialQty: '1',
    });
    setMaterialSearch(material.description);
    setShowMaterialDropdown(false);
  };

  const handleScanReceipt = () => {
    setExpenseForm(prev => ({ ...prev, scanning: true }));
    // Simulate AI scanning
    setTimeout(() => {
      setExpenseForm(prev => ({
        ...prev,
        scanning: false,
        receiptScanned: true,
        amount: '127.45',
        description: 'CAT6 Cable Box (1000ft) - Home Depot',
        category: 'Materials',
        date: new Date().toISOString().split('T')[0],
      }));
      toast.success('Receipt scanned', {
        description: 'Details auto-populated. Review and submit.',
      });
    }, 1500);
  };

  const handleAddTime = () => {
    if (!selectedJobId || !timeForm.hours) return;
    const job = jobs.find(j => j.id === selectedJobId);
    const newEntry: TimeEntry = {
      id: `t${Date.now()}`,
      employeeId: 'e4', // Mock current user
      jobId: selectedJobId,
      date: timeForm.date,
      hours: parseFloat(timeForm.hours),
      approved: false,
      submittedBy: 'e4',
    };
    setTimeEntries([...timeEntries, newEntry]);
    toast.success('Time entry added', {
      description: `${timeForm.hours} hours logged for ${job?.name}`,
    });
    setActiveModal(null);
  };

  const handleAddExpense = () => {
    if (!selectedJobId || !expenseForm.amount) return;
    const job = jobs.find(j => j.id === selectedJobId);
    const newExpense: Expense = {
      id: `ex${Date.now()}`,
      employeeId: 'e4',
      jobId: selectedJobId,
      date: expenseForm.date,
      amount: parseFloat(expenseForm.amount),
      category: expenseForm.category,
      description: expenseForm.description,
      approved: false,
      receipt: expenseForm.receiptScanned ? 'receipt_attached.jpg' : undefined,
    };
    setExpenses([...expenses, newExpense]);
    toast.success('Expense added', {
      description: `$${expenseForm.amount} expense for ${job?.name}`,
    });
    setActiveModal(null);
  };

  const handleAddTM = () => {
    if (!selectedJobId || !tmForm.laborHours) return;
    const job = jobs.find(j => j.id === selectedJobId);
    const newTicket: TMTicket = {
      id: `tm${Date.now()}`,
      jobId: selectedJobId,
      date: tmForm.date,
      submittedBy: 'e4',
      laborHours: parseFloat(tmForm.laborHours),
      materials: tmForm.materialItem ? [{
        item: tmForm.materialItem,
        quantity: parseInt(tmForm.materialQty) || 1,
        cost: parseFloat(tmForm.materialCost) || 0,
      }] : [],
      notes: tmForm.notes,
      approved: false,
    };
    setTMTickets([...tmTickets, newTicket]);
    toast.success('T&M ticket created', {
      description: `Ticket submitted for ${job?.name}`,
    });
    setActiveModal(null);
  };

  const activeJobs = jobs.filter(j => j.billingStatus !== 'archived');
  const selectedJob = selectedJobId ? jobs.find(j => j.id === selectedJobId) : null;

  return (
    <PhoneMockup>
      <div className="relative h-full flex flex-col" style={{ background: 'var(--surface-base)' }}>
        <MobileHeader title="Jobs" />

        <div className="flex-1 overflow-y-auto pb-20 phone-content">
          <div className="px-4 py-4">
            {/* Time Entry Reminder Banner - Enhanced */}
            <div
              className="w-full p-4 rounded-xl mb-4"
              style={{ 
                background: 'var(--warning-light)',
                border: '1px solid var(--warning)'
              }}
            >
              <div className="flex items-start gap-3">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--warning)' }}
                >
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-600 text-sm mb-1" style={{ color: 'var(--warning-dark)' }}>
                    Daily time reminder - 5:00 PM
                  </p>
                  <p className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>
                    Make sure to log your hours for each job you worked on today.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span 
                      className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full font-500"
                      style={{ background: 'rgba(0,0,0,0.08)', color: 'var(--warning-dark)' }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--error)' }} />
                      2 jobs missing time
                    </span>
                    <span 
                      className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full font-500"
                      style={{ background: 'rgba(0,0,0,0.08)', color: 'var(--warning-dark)' }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--orange-500)' }} />
                      1 expense to submit
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  toast.success('Reminder snoozed', {
                    description: 'We\'ll remind you again at 7:00 PM.',
                  });
                }}
                className="mt-3 w-full py-2 rounded-lg text-xs font-600 transition-colors"
                style={{ 
                  background: 'rgba(255,255,255,0.7)',
                  color: 'var(--warning-dark)'
                }}
              >
                Snooze for 2 hours
              </button>
            </div>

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
                              className="px-2 py-1 rounded-md text-xs font-700 font-mono tracking-wide"
                              style={{ background: 'var(--navy-100)', color: 'var(--navy-700)', border: '1px solid var(--navy-200)' }}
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
                          {/* Quick actions - Add Time, Expense, T&M */}
                          <div className="grid grid-cols-3 gap-2 py-3">
                            {permissions.canSubmitTime && (
                              <button
                                onClick={() => openEntryModal('time', job.id)}
                                className="flex flex-col items-center gap-1.5 p-3 rounded-lg transition-colors"
                                style={{ background: 'var(--neutral-100)' }}
                              >
                                <div 
                                  className="w-8 h-8 rounded-full flex items-center justify-center"
                                  style={{ background: 'var(--navy-100)' }}
                                >
                                  <svg className="w-4 h-4" style={{ color: 'var(--navy-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                </div>
                                <span className="text-xs font-600" style={{ color: 'var(--text-primary)' }}>Time</span>
                              </button>
                            )}
                            {permissions.canSubmitExpenses && (
                              <button
                                onClick={() => openEntryModal('expense', job.id)}
                                className="flex flex-col items-center gap-1.5 p-3 rounded-lg transition-colors"
                                style={{ background: 'var(--neutral-100)' }}
                              >
                                <div 
                                  className="w-8 h-8 rounded-full flex items-center justify-center"
                                  style={{ background: 'var(--orange-100)' }}
                                >
                                  <svg className="w-4 h-4" style={{ color: 'var(--orange-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                                  </svg>
                                </div>
                                <span className="text-xs font-600" style={{ color: 'var(--text-primary)' }}>Expense</span>
                              </button>
                            )}
                            {permissions.canSubmitTM && (
                              <button
                                onClick={() => openEntryModal('tm', job.id)}
                                className="flex flex-col items-center gap-1.5 p-3 rounded-lg transition-colors"
                                style={{ background: 'var(--neutral-100)' }}
                              >
                                <div 
                                  className="w-8 h-8 rounded-full flex items-center justify-center"
                                  style={{ background: 'var(--success-light)' }}
                                >
                                  <svg className="w-4 h-4" style={{ color: 'var(--success)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                  </svg>
                                </div>
                                <span className="text-xs font-600" style={{ color: 'var(--text-primary)' }}>T&M</span>
                              </button>
                            )}
                          </div>

                          {/* Progress bar - different flow based on job type */}
                          <div className="py-3">
                            <div className="flex items-center justify-between mb-2">
                              <p className="text-xs font-500" style={{ color: 'var(--text-muted)' }}>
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
                            <p className="text-xs mt-1.5" style={{ color: 'var(--text-muted)' }}>
                              {job.jobType === 'quoted' 
                                ? `${getBillingStageIndex(job.billingStatus) + 1} of ${BILLING_STAGES.length} stages` 
                                : `${Math.min(getBillingStageIndex(job.billingStatus) + 1, TM_BILLING_STAGES.length)} of ${TM_BILLING_STAGES.length} stages`}
                            </p>
                          </div>

                          {/* Budgetary Alert for budgetary jobs */}
                          {job.jobType === 'budgetary' && job.budgetaryAmount && (
                            (() => {
                              const costs = calculateJobCosts(job.id);
                              const budgetStatus = checkBudgetStatus(job, costs.total);
                              const percentUsed = Math.round((costs.total / job.budgetaryAmount) * 100);
                              return (
                                <div 
                                  className="p-3 rounded-lg mb-3"
                                  style={{ 
                                    background: budgetStatus === 'over' ? 'var(--error-light)' 
                                      : budgetStatus === 'approaching' ? 'var(--orange-50)' 
                                      : 'var(--success-light)',
                                  }}
                                >
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                      {budgetStatus === 'over' && (
                                        <svg className="w-4 h-4" style={{ color: 'var(--error)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                        </svg>
                                      )}
                                      {budgetStatus === 'approaching' && (
                                        <svg className="w-4 h-4" style={{ color: 'var(--orange-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                      )}
                                      {budgetStatus === 'under' && (
                                        <svg className="w-4 h-4" style={{ color: 'var(--success)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                      )}
                                      <span 
                                        className="text-sm font-600"
                                        style={{ 
                                          color: budgetStatus === 'over' ? 'var(--error)' 
                                            : budgetStatus === 'approaching' ? 'var(--orange-700)' 
                                            : 'var(--success)' 
                                        }}
                                      >
                                        {budgetStatus === 'over' ? 'Over budget!' 
                                          : budgetStatus === 'approaching' ? 'Approaching budget' 
                                          : 'Under budget'}
                                      </span>
                                    </div>
                                    <span 
                                      className="text-sm font-700"
                                      style={{ 
                                        color: budgetStatus === 'over' ? 'var(--error)' 
                                          : budgetStatus === 'approaching' ? 'var(--orange-700)' 
                                          : 'var(--success)' 
                                      }}
                                    >
                                      {percentUsed}%
                                    </span>
                                  </div>
                                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                                    ${costs.total.toLocaleString()} of ${job.budgetaryAmount.toLocaleString()} budgetary
                                  </p>
                                </div>
                              );
                            })()
                          )}

                          {/* Job details */}
                          <div className="flex gap-6 py-3">
                            <div>
                              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                                {job.jobType === 'quoted' ? 'Quoted amount' : job.jobType === 'budgetary' ? 'Budgetary' : 'Estimate'}
                              </p>
                              <p className="font-600 text-sm" style={{ color: 'var(--text-primary)' }}>
                                ${(job.quotedAmount || job.budgetaryAmount || job.budget).toLocaleString()}
                              </p>
                            </div>
                            {job.purchaseOrderNumber && (
                              <div>
                                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>PO #</p>
                                <p className="font-600 text-sm" style={{ color: 'var(--text-primary)' }}>
                                  {job.purchaseOrderNumber}
                                </p>
                              </div>
                            )}
                            <div>
                              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Job type</p>
                              <p className="font-600 text-sm" style={{ color: 'var(--text-primary)' }}>
                                {getJobTypeLabel(job.jobType)}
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

                          {/* Mark Job Complete button */}
                          {job.status === 'active' && (
                            <button
                              onClick={() => {
                                setJobs(prev => prev.map(j => 
                                  j.id === job.id 
                                    ? { ...j, status: 'completed' as const, billingStatus: 'ready_for_final' as BillingStatus }
                                    : j
                                ));
                                toast.success('Job marked complete', {
                                  description: `${job.name} has been sent to Rich for final approval.`,
                                });
                              }}
                              className="w-full flex items-center justify-center gap-2 p-3 rounded-lg mb-3 font-600 text-sm text-white transition-colors"
                              style={{ background: 'var(--success)' }}
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              Mark job complete
                            </button>
                          )}
                          
                          {job.status === 'completed' && (
                            <div 
                              className="w-full flex items-center justify-center gap-2 p-3 rounded-lg mb-3"
                              style={{ background: 'var(--success-light)' }}
                            >
                              <svg className="w-4 h-4" style={{ color: 'var(--success)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span className="font-600 text-sm" style={{ color: 'var(--success)' }}>
                                Completed - Sent to Rich for approval
                              </span>
                            </div>
                          )}

                          {/* Billing actions - different flow based on job type */}
                          {permissions.canMarkBillingReady && (
                            <div className="space-y-2">
                              {/* Quoted jobs: 50% / Final flow */}
                              {job.jobType === 'quoted' && (
                                <>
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
                                    <p className="text-xs text-center py-2" style={{ color: 'var(--text-muted)' }}>
                                      Awaiting 50% payment
                                    </p>
                                  )}
                                  {(job.billingStatus === 'ready_for_final' || job.billingStatus === 'billed_final') && (
                                    <p className="text-xs text-center py-2" style={{ color: 'var(--text-muted)' }}>
                                      Awaiting final payment
                                    </p>
                                  )}
                                  {job.billingStatus === 'paid_final' && (
                                    <p className="text-xs text-center py-2 font-500" style={{ color: 'var(--success)' }}>
                                      Job complete - ready to archive
                                    </p>
                                  )}
                                </>
                              )}

                              {/* T&M / Budgetary jobs: Simple Ready to Bill flow */}
                              {(job.jobType === 'tm' || job.jobType === 'budgetary') && (
                                <>
                                  {job.billingStatus === 'not_started' && (
                                    <button
                                      onClick={() => handleMarkReadyToBill(job.id, job.name)}
                                      className="w-full py-3 px-4 rounded-lg font-600 text-sm text-white transition-colors"
                                      style={{ background: 'var(--orange-500)' }}
                                    >
                                      Mark ready to bill
                                    </button>
                                  )}
                                  {job.billingStatus === 'ready_for_50' && ( // Using ready_for_50 as "ready_to_bill" for T&M
                                    <p className="text-xs text-center py-2" style={{ color: 'var(--text-muted)' }}>
                                      Awaiting billing by office
                                    </p>
                                  )}
                                  {job.billingStatus === 'billed_50' && ( // Using billed_50 as "billed" for T&M
                                    <p className="text-xs text-center py-2" style={{ color: 'var(--text-muted)' }}>
                                      Awaiting payment
                                    </p>
                                  )}
                                  {(job.billingStatus === 'paid_50' || job.billingStatus === 'paid_final') && (
                                    <p className="text-xs text-center py-2 font-500" style={{ color: 'var(--success)' }}>
                                      Job complete - ready to archive
                                    </p>
                                  )}
                                </>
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

        {/* Entry Modal Overlay */}
        {activeModal && (
          <div 
            className="absolute inset-0 z-50 flex items-end"
            style={{ background: 'rgba(0,0,0,0.5)' }}
            onClick={() => setActiveModal(null)}
          >
            <div 
              className="w-full rounded-t-2xl p-6 max-h-[80%] overflow-y-auto"
              style={{ background: 'var(--surface-raised)' }}
              onClick={e => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display text-lg font-700" style={{ color: 'var(--text-primary)' }}>
                    {activeModal === 'time' && 'Add time'}
                    {activeModal === 'expense' && 'Add expense'}
                    {activeModal === 'tm' && 'Add T&M ticket'}
                  </h2>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    {selectedJob?.name}
                  </p>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: 'var(--neutral-100)' }}
                >
                  <svg className="w-5 h-5" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Time Entry Form */}
              {activeModal === 'time' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Hours worked
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      value={timeForm.hours}
                      onChange={e => setTimeForm({ ...timeForm, hours: e.target.value })}
                      placeholder="8.0"
                      className="w-full px-4 py-3 rounded-lg text-lg font-600"
                      style={{ 
                        background: 'var(--neutral-100)', 
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-primary)'
                      }}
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
                      style={{ 
                        background: 'var(--neutral-100)', 
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-primary)'
                      }}
                    />
                  </div>
                  <button
                    onClick={handleAddTime}
                    disabled={!timeForm.hours}
                    className="w-full py-4 rounded-xl font-600 text-white transition-colors"
                    style={{ 
                      background: timeForm.hours ? 'var(--orange-500)' : 'var(--neutral-300)',
                      cursor: timeForm.hours ? 'pointer' : 'not-allowed'
                    }}
                  >
                    Submit time
                  </button>
                </div>
              )}

              {/* Expense Entry Form with Receipt Scanning */}
              {activeModal === 'expense' && (
                <div className="space-y-4">
                  {/* Receipt Scanner */}
                  {!expenseForm.receiptScanned && (
                    <button
                      onClick={handleScanReceipt}
                      disabled={expenseForm.scanning}
                      className="w-full p-4 rounded-xl flex items-center justify-center gap-3 transition-colors"
                      style={{ 
                        background: 'var(--navy-50)',
                        border: '2px dashed var(--navy-200)'
                      }}
                    >
                      {expenseForm.scanning ? (
                        <>
                          <div className="w-5 h-5 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: 'var(--navy-500)', borderTopColor: 'transparent' }} />
                          <span className="font-600" style={{ color: 'var(--navy-600)' }}>Scanning receipt...</span>
                        </>
                      ) : (
                        <>
                          <svg className="w-6 h-6" style={{ color: 'var(--navy-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span className="font-600" style={{ color: 'var(--navy-600)' }}>Scan receipt to auto-fill</span>
                        </>
                      )}
                    </button>
                  )}

                  {expenseForm.receiptScanned && (
                    <div 
                      className="p-3 rounded-lg flex items-center gap-2"
                      style={{ background: 'var(--success-light)' }}
                    >
                      <svg className="w-5 h-5" style={{ color: 'var(--success)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm font-500" style={{ color: 'var(--success)' }}>
                        Receipt scanned - details auto-populated
                      </span>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Amount
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-600" style={{ color: 'var(--text-muted)' }}>$</span>
                      <input
                        type="number"
                        step="0.01"
                        value={expenseForm.amount}
                        onChange={e => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                        placeholder="0.00"
                        className="w-full pl-8 pr-4 py-3 rounded-lg text-lg font-600"
                        style={{ 
                          background: 'var(--neutral-100)', 
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--text-primary)'
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Category
                    </label>
                    <select
                      value={expenseForm.category}
                      onChange={e => setExpenseForm({ ...expenseForm, category: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ 
                        background: 'var(--neutral-100)', 
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-primary)'
                      }}
                    >
                      <option value="Materials">Materials</option>
                      <option value="Fuel">Fuel</option>
                      <option value="Hotel/Lodging">Hotel/Lodging</option>
                      <option value="Meals">Meals</option>
                      <option value="Tools">Tools</option>
                      <option value="Other">Other</option>
                    </select>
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
                      style={{ 
                        background: 'var(--neutral-100)', 
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-primary)'
                      }}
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
                      style={{ 
                        background: 'var(--neutral-100)', 
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-primary)'
                      }}
                    />
                  </div>

                  <button
                    onClick={handleAddExpense}
                    disabled={!expenseForm.amount}
                    className="w-full py-4 rounded-xl font-600 text-white transition-colors"
                    style={{ 
                      background: expenseForm.amount ? 'var(--orange-500)' : 'var(--neutral-300)',
                      cursor: expenseForm.amount ? 'pointer' : 'not-allowed'
                    }}
                  >
                    Submit expense
                  </button>
                </div>
              )}

              {/* T&M Entry Form */}
              {activeModal === 'tm' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Labor hours
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      value={tmForm.laborHours}
                      onChange={e => setTMForm({ ...tmForm, laborHours: e.target.value })}
                      placeholder="8.0"
                      className="w-full px-4 py-3 rounded-lg text-lg font-600"
                      style={{ 
                        background: 'var(--neutral-100)', 
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-primary)'
                      }}
                    />
                  </div>

                  <div 
                    className="p-4 rounded-xl"
                    style={{ background: 'var(--neutral-50)', border: '1px solid var(--border-subtle)' }}
                  >
                    <p className="text-sm font-600 mb-3" style={{ color: 'var(--text-secondary)' }}>
                      Materials (optional)
                    </p>
                    <div className="space-y-3">
                      {/* Searchable materials dropdown */}
                      <div className="relative">
                        <input
                          type="text"
                          value={materialSearch}
                          onChange={e => {
                            setMaterialSearch(e.target.value);
                            setShowMaterialDropdown(true);
                            if (!e.target.value) {
                              setTMForm({ ...tmForm, materialId: '', materialItem: '', materialCost: '' });
                            }
                          }}
                          onFocus={() => setShowMaterialDropdown(true)}
                          placeholder="Search materials by name or manufacturer..."
                          className="w-full px-4 py-2.5 rounded-lg text-sm"
                          style={{ 
                            background: 'var(--surface-raised)', 
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--text-primary)'
                          }}
                        />
                        {showMaterialDropdown && (
                          <div 
                            className="absolute z-10 left-0 right-0 mt-1 max-h-48 overflow-y-auto rounded-lg shadow-lg"
                            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-default)' }}
                          >
                            {filteredMaterials.length > 0 ? (
                              <>
                                {filteredMaterials.slice(0, 8).map(m => (
                                  <button
                                    key={m.id}
                                    onClick={() => selectMaterial(m)}
                                    className="w-full text-left px-3 py-2 text-sm hover:bg-[var(--neutral-100)] transition-colors"
                                  >
                                    <span className="font-500" style={{ color: 'var(--text-primary)' }}>{m.description}</span>
                                    <span className="text-xs ml-2" style={{ color: 'var(--text-muted)' }}>{m.manufacturer}</span>
                                    {m.defaultUnitCost && (
                                      <span className="float-right text-xs font-500" style={{ color: 'var(--success)' }}>${m.defaultUnitCost}</span>
                                    )}
                                  </button>
                                ))}
                                <button
                                  onClick={() => {
                                    setTMForm({ ...tmForm, materialId: 'other', materialItem: materialSearch });
                                    setShowMaterialDropdown(false);
                                  }}
                                  className="w-full text-left px-3 py-2 text-sm border-t"
                                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--navy-600)' }}
                                >
                                  <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                  </svg>
                                  Use custom: "{materialSearch || 'Other item'}"
                                </button>
                              </>
                            ) : (
                              <button
                                onClick={() => {
                                  setTMForm({ ...tmForm, materialId: 'other', materialItem: materialSearch });
                                  setShowMaterialDropdown(false);
                                }}
                                className="w-full text-left px-3 py-2 text-sm"
                                style={{ color: 'var(--navy-600)' }}
                              >
                                <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                                Add custom item: "{materialSearch}"
                              </button>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Selected material info or custom note */}
                      {tmForm.materialId === 'other' && (
                        <div 
                          className="p-2 rounded-lg text-xs"
                          style={{ background: 'var(--orange-50)', color: 'var(--orange-700)' }}
                        >
                          <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Custom item - add note below if not in standard list
                        </div>
                      )}

                      <div className="flex gap-2">
                        <input
                          type="number"
                          value={tmForm.materialQty}
                          onChange={e => setTMForm({ ...tmForm, materialQty: e.target.value })}
                          placeholder="Qty"
                          className="flex-1 px-4 py-2.5 rounded-lg text-sm"
                          style={{ 
                            background: 'var(--surface-raised)', 
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--text-primary)'
                          }}
                        />
                        <div className="relative flex-1">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm" style={{ color: 'var(--text-muted)' }}>$</span>
                          <input
                            type="number"
                            step="0.01"
                            value={tmForm.materialCost}
                            onChange={e => setTMForm({ ...tmForm, materialCost: e.target.value })}
                            placeholder="Unit cost"
                            className="w-full pl-7 pr-4 py-2.5 rounded-lg text-sm"
                            style={{ 
                              background: 'var(--surface-raised)', 
                              border: '1px solid var(--border-subtle)',
                              color: 'var(--text-primary)'
                            }}
                          />
                        </div>
                      </div>

                      {/* Notes for items not in dropdown */}
                      {tmForm.materialId === 'other' && (
                        <input
                          type="text"
                          value={tmForm.materialNotes}
                          onChange={e => setTMForm({ ...tmForm, materialNotes: e.target.value })}
                          placeholder="Unable to find item? Describe it here..."
                          className="w-full px-4 py-2.5 rounded-lg text-sm"
                          style={{ 
                            background: 'var(--surface-raised)', 
                            border: '1px solid var(--orange-200)',
                            color: 'var(--text-primary)'
                          }}
                        />
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Notes
                    </label>
                    <textarea
                      value={tmForm.notes}
                      onChange={e => setTMForm({ ...tmForm, notes: e.target.value })}
                      placeholder="Additional details..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg resize-none"
                      style={{ 
                        background: 'var(--neutral-100)', 
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-primary)'
                      }}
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
                      style={{ 
                        background: 'var(--neutral-100)', 
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-primary)'
                      }}
                    />
                  </div>

                  <button
                    onClick={handleAddTM}
                    disabled={!tmForm.laborHours}
                    className="w-full py-4 rounded-xl font-600 text-white transition-colors"
                    style={{ 
                      background: tmForm.laborHours ? 'var(--orange-500)' : 'var(--neutral-300)',
                      cursor: tmForm.laborHours ? 'pointer' : 'not-allowed'
                    }}
                  >
                    Submit T&M ticket
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </PhoneMockup>
  );
}
