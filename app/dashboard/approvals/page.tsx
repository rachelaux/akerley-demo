'use client';

import { useState } from 'react';
import { mockTimeEntries, mockExpenses, mockTMTickets, getEmployeeName, getJobName, getJobNumber, TimeEntry, Expense, TMTicket, mockMaterials, mockEmployees } from '@/lib/mockData';
import Link from 'next/link';
import { toast } from 'sonner';
import { useDemoContext } from '@/components/DemoProvider';
import DashboardHeader from '@/components/DashboardHeader';

// Helper to find part number for a material description
const findPartNumber = (description: string): string | null => {
  const material = mockMaterials.find(m => 
    m.description.toLowerCase() === description.toLowerCase()
  );
  return material?.partNumber || null;
};

type ApprovalType = 'all' | 'time' | 'expenses' | 'tm-tickets' | 'vacation';

interface VacationRequest {
  id: string;
  employeeId: string;
  startDate: string;
  endDate: string;
  days: number;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
}

// Mock vacation requests
const initialVacationRequests: VacationRequest[] = [
  {
    id: 'vr1',
    employeeId: 'e4', // John Smith
    startDate: '2026-02-03',
    endDate: '2026-02-04',
    days: 2,
    status: 'pending',
    submittedAt: '2026-01-28T10:00:00Z',
  },
];

interface RequestChangesModal {
  id: string;
  type: string;
  show: boolean;
}

interface RejectConfirmModal {
  id: string;
  type: string;
  show: boolean;
}

interface EditingItem {
  id: string;
  type: 'time' | 'expense' | 'tm';
  // Time entry fields
  hours?: string;
  date?: string;
  // Expense fields
  amount?: string;
  category?: string;
  description?: string;
  // T&M fields
  laborHours?: string;
  notes?: string;
}

interface EditHistory {
  id: string;
  editedBy: string;
  editedAt: string;
  changes: string[];
}

export default function Approvals() {
  const { userRole } = useDemoContext();
  const isOfficeManager = userRole === 'office_manager' || userRole === 'owner';
  
  const [filter, setFilter] = useState<ApprovalType>('all');
  const [approvedItems, setApprovedItems] = useState<Set<string>>(new Set());
  const [requestChangesModal, setRequestChangesModal] = useState<RequestChangesModal>({ id: '', type: '', show: false });
  const [rejectConfirmModal, setRejectConfirmModal] = useState<RejectConfirmModal>({ id: '', type: '', show: false });
  const [changeNotes, setChangeNotes] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [expandedMaterials, setExpandedMaterials] = useState<Set<string>>(new Set());
  
  // Inline editing state
  const [editingItem, setEditingItem] = useState<EditingItem | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editedExpenses, setEditedExpenses] = useState<Map<string, { description: string; amount?: number; category?: string }>>(new Map());
  const [editedTMTickets, setEditedTMTickets] = useState<Map<string, { notes: string; laborHours?: number }>>(new Map());
  const [editedTimeEntries, setEditedTimeEntries] = useState<Map<string, { hours: number; date?: string }>>(new Map());
  const [polishing, setPolishing] = useState<string | null>(null);
  const [editHistory, setEditHistory] = useState<Map<string, EditHistory>>(new Map());
  
  const toggleMaterialsExpand = (ticketId: string) => {
    const newSet = new Set(expandedMaterials);
    if (newSet.has(ticketId)) {
      newSet.delete(ticketId);
    } else {
      newSet.add(ticketId);
    }
    setExpandedMaterials(newSet);
  };

  // Open edit modal for different entry types
  const openEditModal = (type: 'time' | 'expense' | 'tm', id: string) => {
    setOpenMenuId(null);
    
    if (type === 'time') {
      const entry = mockTimeEntries.find(t => t.id === id);
      const edited = editedTimeEntries.get(id);
      if (entry) {
        setEditingItem({
          id,
          type: 'time',
          hours: (edited?.hours ?? entry.hours).toString(),
          date: edited?.date ?? entry.date,
        });
      }
    } else if (type === 'expense') {
      const expense = mockExpenses.find(e => e.id === id);
      const edited = editedExpenses.get(id);
      if (expense) {
        setEditingItem({
          id,
          type: 'expense',
          amount: (edited?.amount ?? expense.amount).toString(),
          category: edited?.category ?? expense.category,
          description: edited?.description ?? expense.description,
        });
      }
    } else if (type === 'tm') {
      const ticket = mockTMTickets.find(t => t.id === id);
      const edited = editedTMTickets.get(id);
      if (ticket) {
        setEditingItem({
          id,
          type: 'tm',
          laborHours: (edited?.laborHours ?? ticket.laborHours).toString(),
          notes: edited?.notes ?? ticket.notes,
        });
      }
    }
    
    setShowEditModal(true);
  };

  // Save edits
  const handleSaveEdit = () => {
    if (!editingItem) return;
    
    const changes: string[] = [];
    
    if (editingItem.type === 'time') {
      const originalEntry = mockTimeEntries.find(t => t.id === editingItem.id);
      const newHours = parseFloat(editingItem.hours || '0');
      if (originalEntry && newHours !== originalEntry.hours) {
        changes.push(`Hours: ${originalEntry.hours} → ${newHours}`);
      }
      if (editingItem.date && originalEntry && editingItem.date !== originalEntry.date) {
        changes.push(`Date updated`);
      }
      setEditedTimeEntries(new Map(editedTimeEntries).set(editingItem.id, {
        hours: newHours,
        date: editingItem.date,
      }));
    } else if (editingItem.type === 'expense') {
      const originalExpense = mockExpenses.find(e => e.id === editingItem.id);
      const newAmount = parseFloat(editingItem.amount || '0');
      if (originalExpense && editingItem.description !== originalExpense.description) {
        changes.push(`Description updated`);
      }
      if (originalExpense && newAmount !== originalExpense.amount) {
        changes.push(`Amount: $${originalExpense.amount} → $${newAmount}`);
      }
      setEditedExpenses(new Map(editedExpenses).set(editingItem.id, {
        description: editingItem.description || '',
        amount: newAmount,
        category: editingItem.category,
      }));
    } else if (editingItem.type === 'tm') {
      const originalTicket = mockTMTickets.find(t => t.id === editingItem.id);
      const newHours = parseFloat(editingItem.laborHours || '0');
      if (originalTicket && editingItem.notes !== originalTicket.notes) {
        changes.push(`Notes updated`);
      }
      if (originalTicket && newHours !== originalTicket.laborHours) {
        changes.push(`Labor hours: ${originalTicket.laborHours} → ${newHours}`);
      }
      setEditedTMTickets(new Map(editedTMTickets).set(editingItem.id, {
        notes: editingItem.notes || '',
        laborHours: newHours,
      }));
    }
    
    // Record edit history
    if (changes.length > 0) {
      setEditHistory(new Map(editHistory).set(`${editingItem.type}-${editingItem.id}`, {
        id: editingItem.id,
        editedBy: 'Rich Frampton',
        editedAt: new Date().toISOString(),
        changes,
      }));
    }
    
    setShowEditModal(false);
    setEditingItem(null);
    toast.success('Entry updated', { description: 'Changes saved. You can now approve this entry.' });
  };

  // Get edited values with fallback to original
  const getTimeEntryHours = (entry: TimeEntry) => {
    return editedTimeEntries.get(entry.id)?.hours ?? entry.hours;
  };

  const getTimeEntryDate = (entry: TimeEntry) => {
    return editedTimeEntries.get(entry.id)?.date ?? entry.date;
  };

  const getExpenseAmount = (expense: Expense) => {
    return editedExpenses.get(expense.id)?.amount ?? expense.amount;
  };

  const getExpenseCategory = (expense: Expense) => {
    return editedExpenses.get(expense.id)?.category ?? expense.category;
  };

  const getTMLaborHours = (ticket: TMTicket) => {
    return editedTMTickets.get(ticket.id)?.laborHours ?? ticket.laborHours;
  };

  // AI Polish function - mock grammar cleanup
  const handleAIPolish = (id: string, text: string, type: 'expense' | 'tm') => {
    setPolishing(id);
    // Simulate AI processing
    setTimeout(() => {
      // Mock polishing: capitalize first letter, fix common abbreviations
      let polished = text
        .replace(/\bcable\b/gi, 'cable')
        .replace(/\bcat6\b/gi, 'Cat 6')
        .replace(/\bcat 6a\b/gi, 'Cat 6A')
        .replace(/\brj45\b/gi, 'RJ45')
        .replace(/\bw\//gi, 'with ')
        .replace(/\bw\/o\b/gi, 'without')
        .replace(/\binfo\b/gi, 'information')
        .replace(/\bpwr\b/gi, 'power')
        .replace(/^./, (c) => c.toUpperCase());
      
      if (!polished.endsWith('.') && !polished.endsWith('!') && !polished.endsWith('?')) {
        polished += '.';
      }
      
      if (type === 'expense') {
        setEditedExpenses(new Map(editedExpenses).set(id, { description: polished }));
      } else {
        setEditedTMTickets(new Map(editedTMTickets).set(id, { notes: polished }));
      }
      setPolishing(null);
      toast.success('Description polished', { description: 'Grammar and formatting improved.' });
    }, 800);
  };

  const getExpenseDescription = (expense: Expense) => {
    return editedExpenses.get(expense.id)?.description || expense.description;
  };

  const getTMNotes = (ticket: TMTicket) => {
    return editedTMTickets.get(ticket.id)?.notes || ticket.notes;
  };

  const pendingTimeEntries = mockTimeEntries.filter(t => !t.approved);
  const pendingExpenses = mockExpenses.filter(e => !e.approved);
  const pendingTMTickets = mockTMTickets.filter(t => !t.approved);
  
  // Vacation requests state
  const [vacationRequests, setVacationRequests] = useState<VacationRequest[]>(initialVacationRequests);
  const pendingVacations = vacationRequests.filter(v => v.status === 'pending');

  const totalPending = pendingTimeEntries.length + pendingExpenses.length + pendingTMTickets.length + pendingVacations.length;
  
  const handleApproveVacation = (id: string) => {
    setVacationRequests(prev => prev.map(v => 
      v.id === id ? { ...v, status: 'approved' as const } : v
    ));
    setApprovedItems(new Set(approvedItems).add(`vacation-${id}`));
    toast.success('Vacation approved', { description: 'Employee has been notified.' });
  };
  
  const handleRejectVacation = (id: string) => {
    setVacationRequests(prev => prev.map(v => 
      v.id === id ? { ...v, status: 'rejected' as const } : v
    ));
    setApprovedItems(new Set(approvedItems).add(`rejected-vacation-${id}`));
    toast.error('Vacation rejected', { description: 'Employee has been notified.' });
  };

  const handleApprove = (id: string, type: string) => {
    setApprovedItems(new Set(approvedItems).add(`${type}-${id}`));
    setOpenMenuId(null);
    toast.success('Item approved');
  };

  const handleRequestChanges = () => {
    if (changeNotes.trim()) {
      toast.info('Changes requested', {
        description: 'The submitter has been notified to update and resubmit.',
      });
      setRequestChangesModal({ id: '', type: '', show: false });
      setChangeNotes('');
      setOpenMenuId(null);
    }
  };

  const handleReject = () => {
    if (rejectReason.trim()) {
      toast.error('Item rejected', {
        description: 'The submitter has been notified of the rejection.',
      });
      setApprovedItems(new Set(approvedItems).add(`rejected-${rejectConfirmModal.type}-${rejectConfirmModal.id}`));
      setRejectConfirmModal({ id: '', type: '', show: false });
      setRejectReason('');
      setOpenMenuId(null);
    }
  };

  const isApproved = (id: string, type: string) => approvedItems.has(`${type}-${id}`);
  const isRejected = (id: string, type: string) => approvedItems.has(`rejected-${type}-${id}`);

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
              Approvals
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              {totalPending} pending item{totalPending !== 1 ? 's' : ''}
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

        {/* Filter tabs */}
        <div 
          className="rounded-xl p-6 mb-6"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
        >
          <nav className="flex gap-6 pb-3" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
            {[
              { key: 'all', label: 'All', count: totalPending },
              { key: 'time', label: 'Time', count: pendingTimeEntries.length },
              { key: 'expenses', label: 'Expenses', count: pendingExpenses.length },
              { key: 'tm-tickets', label: 'T&M', count: pendingTMTickets.length },
              { key: 'vacation', label: 'Vacation', count: pendingVacations.length },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key as ApprovalType)}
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

        {/* Pending items */}
        <div className="space-y-4">
          {/* Time entries */}
          {(filter === 'all' || filter === 'time') && pendingTimeEntries.map(entry => {
            const approved = isApproved(entry.id, 'time');
            const rejected = isRejected(entry.id, 'time');
            const menuOpen = openMenuId === `time-${entry.id}`;

            return (
              <div 
                key={entry.id} 
                className="rounded-xl p-6"
                style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span 
                        className="px-3 py-1 text-xs font-600 rounded-full"
                        style={{ background: 'var(--navy-100)', color: 'var(--navy-700)' }}
                      >
                        Time entry
                      </span>
                      {editHistory.has(`time-${entry.id}`) && (
                        <span 
                          className="px-3 py-1 text-xs font-600 rounded-full flex items-center gap-1"
                          style={{ background: 'var(--orange-100)', color: 'var(--orange-700)' }}
                          title={`Edited by ${editHistory.get(`time-${entry.id}`)?.editedBy}`}
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Edited
                        </span>
                      )}
                      {approved && (
                        <span 
                          className="px-3 py-1 text-xs font-600 rounded-full"
                          style={{ background: 'var(--success-light)', color: 'var(--success)' }}
                        >
                          Approved
                        </span>
                      )}
                      {rejected && (
                        <span 
                          className="px-3 py-1 text-xs font-600 rounded-full"
                          style={{ background: 'var(--error-light)', color: 'var(--error)' }}
                        >
                          Rejected
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-600 mb-1" style={{ color: 'var(--text-primary)' }}>
                      {getEmployeeName(entry.employeeId)} - {getTimeEntryHours(entry)} hours
                    </h3>
                    <p className="mb-2 flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                      <span 
                        className="px-2 py-0.5 rounded-md text-xs font-700 font-mono tracking-wide"
                        style={{ background: 'var(--navy-100)', color: 'var(--navy-700)', border: '1px solid var(--navy-200)' }}
                      >
                        {getJobNumber(entry.jobId)}
                      </span>
                      <span>{getJobName(entry.jobId)}</span>
                    </p>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      Date: {new Date(getTimeEntryDate(entry)).toLocaleDateString()} • Submitted by {getEmployeeName(entry.submittedBy)}
                      {editHistory.has(`time-${entry.id}`) && (
                        <span style={{ color: 'var(--orange-600)' }}>
                          {' '}• Edited by {editHistory.get(`time-${entry.id}`)?.editedBy}
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    {!approved && !rejected && (
                      <>
                        <button
                          onClick={() => handleApprove(entry.id, 'time')}
                          className="px-4 py-2 rounded-lg font-600 text-sm text-white flex items-center gap-2 transition-colors"
                          style={{ background: 'var(--success)' }}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Approve
                        </button>
                        <div className="relative">
                          <button
                            onClick={() => setOpenMenuId(menuOpen ? null : `time-${entry.id}`)}
                            className="px-3 py-2 rounded-lg transition-colors"
                            style={{ border: '1px solid var(--border-default)' }}
                          >
                            <svg className="w-4 h-4" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                            </svg>
                          </button>
                          {menuOpen && (
                            <>
                              <div className="fixed inset-0 z-10" onClick={() => setOpenMenuId(null)} />
                              <div 
                                className="absolute right-0 mt-2 w-48 rounded-xl z-20"
                                style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
                              >
                                <button
                                  onClick={() => openEditModal('time', entry.id)}
                                  className="w-full px-4 py-3 text-left text-sm font-500 transition-colors flex items-center gap-2"
                                  style={{ color: 'var(--navy-600)', borderBottom: '1px solid var(--border-subtle)' }}
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                  </svg>
                                  Edit entry
                                </button>
                                <button
                                  onClick={() => {
                                    setRequestChangesModal({ id: entry.id, type: 'time', show: true });
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full px-4 py-3 text-left text-sm font-500 transition-colors"
                                  style={{ color: 'var(--text-primary)', borderBottom: '1px solid var(--border-subtle)' }}
                                >
                                  Request changes
                                </button>
                                <button
                                  onClick={() => {
                                    setRejectConfirmModal({ id: entry.id, type: 'time', show: true });
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full px-4 py-3 text-left text-sm font-500 transition-colors"
                                  style={{ color: 'var(--error)' }}
                                >
                                  Reject
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Expenses */}
          {(filter === 'all' || filter === 'expenses') && pendingExpenses.map(expense => {
            const approved = isApproved(expense.id, 'expense');
            const rejected = isRejected(expense.id, 'expense');
            const menuOpen = openMenuId === `expense-${expense.id}`;

            return (
              <div 
                key={expense.id} 
                className="rounded-xl p-6"
                style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span 
                        className="px-3 py-1 text-xs font-600 rounded-full"
                        style={{ background: 'var(--success-light)', color: 'var(--success)' }}
                      >
                        Expense
                      </span>
                      <span 
                        className="px-3 py-1 text-xs font-600 rounded-full"
                        style={{ background: 'var(--neutral-200)', color: 'var(--neutral-700)' }}
                      >
                        {getExpenseCategory(expense)}
                      </span>
                      {editHistory.has(`expense-${expense.id}`) && (
                        <span 
                          className="px-3 py-1 text-xs font-600 rounded-full flex items-center gap-1"
                          style={{ background: 'var(--orange-100)', color: 'var(--orange-700)' }}
                          title={`Edited by ${editHistory.get(`expense-${expense.id}`)?.editedBy}`}
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Edited
                        </span>
                      )}
                      {approved && (
                        <span 
                          className="px-3 py-1 text-xs font-600 rounded-full"
                          style={{ background: 'var(--success-light)', color: 'var(--success)' }}
                        >
                          Approved
                        </span>
                      )}
                      {rejected && (
                        <span 
                          className="px-3 py-1 text-xs font-600 rounded-full"
                          style={{ background: 'var(--error-light)', color: 'var(--error)' }}
                        >
                          Rejected
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display text-lg font-600" style={{ color: 'var(--text-primary)' }}>
                        ${getExpenseAmount(expense).toFixed(2)} - {getExpenseDescription(expense)}
                      </h3>
                      {!approved && !rejected && (
                        <button
                          onClick={() => handleAIPolish(expense.id, getExpenseDescription(expense), 'expense')}
                          disabled={polishing === expense.id}
                          className="px-2 py-1 rounded text-xs font-500 flex items-center gap-1 transition-colors"
                          style={{ background: 'var(--navy-100)', color: 'var(--navy-600)' }}
                          title="AI polish description"
                        >
                          {polishing === expense.id ? (
                            <div className="w-3 h-3 border border-t-transparent rounded-full animate-spin" style={{ borderColor: 'var(--navy-600)', borderTopColor: 'transparent' }} />
                          ) : (
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                            </svg>
                          )}
                          Polish
                        </button>
                      )}
                    </div>
                    <p className="mb-2 flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                      <span 
                        className="px-2 py-0.5 rounded-md text-xs font-700 font-mono tracking-wide"
                        style={{ background: 'var(--navy-100)', color: 'var(--navy-700)', border: '1px solid var(--navy-200)' }}
                      >
                        {getJobNumber(expense.jobId)}
                      </span>
                      <span>{getJobName(expense.jobId)}</span>
                    </p>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      {getEmployeeName(expense.employeeId)} • {new Date(expense.date).toLocaleDateString()}
                      {editHistory.has(`expense-${expense.id}`) && (
                        <span style={{ color: 'var(--orange-600)' }}>
                          {' '}• Edited by {editHistory.get(`expense-${expense.id}`)?.editedBy}
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    {!approved && !rejected && (
                      <>
                        <button
                          onClick={() => handleApprove(expense.id, 'expense')}
                          className="px-4 py-2 rounded-lg font-600 text-sm text-white flex items-center gap-2 transition-colors"
                          style={{ background: 'var(--success)' }}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Approve
                        </button>
                        <div className="relative">
                          <button
                            onClick={() => setOpenMenuId(menuOpen ? null : `expense-${expense.id}`)}
                            className="px-3 py-2 rounded-lg transition-colors"
                            style={{ border: '1px solid var(--border-default)' }}
                          >
                            <svg className="w-4 h-4" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                            </svg>
                          </button>
                          {menuOpen && (
                            <>
                              <div className="fixed inset-0 z-10" onClick={() => setOpenMenuId(null)} />
                              <div 
                                className="absolute right-0 mt-2 w-48 rounded-xl z-20"
                                style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
                              >
                                <button
                                  onClick={() => openEditModal('expense', expense.id)}
                                  className="w-full px-4 py-3 text-left text-sm font-500 transition-colors flex items-center gap-2"
                                  style={{ color: 'var(--navy-600)', borderBottom: '1px solid var(--border-subtle)' }}
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                  </svg>
                                  Edit entry
                                </button>
                                <button
                                  onClick={() => {
                                    setRequestChangesModal({ id: expense.id, type: 'expense', show: true });
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full px-4 py-3 text-left text-sm font-500 transition-colors"
                                  style={{ color: 'var(--text-primary)', borderBottom: '1px solid var(--border-subtle)' }}
                                >
                                  Request changes
                                </button>
                                <button
                                  onClick={() => {
                                    setRejectConfirmModal({ id: expense.id, type: 'expense', show: true });
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full px-4 py-3 text-left text-sm font-500 transition-colors"
                                  style={{ color: 'var(--error)' }}
                                >
                                  Reject
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* T&M tickets */}
          {(filter === 'all' || filter === 'tm-tickets') && pendingTMTickets.map(ticket => {
            const approved = isApproved(ticket.id, 'tm');
            const rejected = isRejected(ticket.id, 'tm');
            const materialTotal = ticket.materials.reduce((sum, m) => sum + (m.quantity * m.cost), 0);
            const menuOpen = openMenuId === `tm-${ticket.id}`;

            return (
              <div 
                key={ticket.id} 
                className="rounded-xl p-6"
                style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span 
                        className="px-3 py-1 text-xs font-600 rounded-full"
                        style={{ background: 'var(--orange-100)', color: 'var(--orange-700)' }}
                      >
                        T&M ticket
                      </span>
                      {editHistory.has(`tm-${ticket.id}`) && (
                        <span 
                          className="px-3 py-1 text-xs font-600 rounded-full flex items-center gap-1"
                          style={{ background: 'var(--orange-100)', color: 'var(--orange-700)' }}
                          title={`Edited by ${editHistory.get(`tm-${ticket.id}`)?.editedBy}`}
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Edited
                        </span>
                      )}
                      {approved && (
                        <span 
                          className="px-3 py-1 text-xs font-600 rounded-full"
                          style={{ background: 'var(--success-light)', color: 'var(--success)' }}
                        >
                          Approved
                        </span>
                      )}
                      {rejected && (
                        <span 
                          className="px-3 py-1 text-xs font-600 rounded-full"
                          style={{ background: 'var(--error-light)', color: 'var(--error)' }}
                        >
                          Rejected
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-600 mb-1 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                      <span 
                        className="px-2 py-0.5 rounded-md text-sm font-700 font-mono tracking-wide"
                        style={{ background: 'var(--navy-100)', color: 'var(--navy-700)', border: '1px solid var(--navy-200)' }}
                      >
                        {getJobNumber(ticket.jobId)}
                      </span>
                      <span>{getJobName(ticket.jobId)}</span>
                    </h3>
                    <div className="flex items-center gap-2 mb-3">
                      <p style={{ color: 'var(--text-secondary)' }}>{getTMNotes(ticket)}</p>
                      {!approved && !rejected && (
                        <button
                          onClick={() => handleAIPolish(ticket.id, getTMNotes(ticket), 'tm')}
                          disabled={polishing === ticket.id}
                          className="px-2 py-1 rounded text-xs font-500 flex items-center gap-1 transition-colors flex-shrink-0"
                          style={{ background: 'var(--navy-100)', color: 'var(--navy-600)' }}
                          title="AI polish description"
                        >
                          {polishing === ticket.id ? (
                            <div className="w-3 h-3 border border-t-transparent rounded-full animate-spin" style={{ borderColor: 'var(--navy-600)', borderTopColor: 'transparent' }} />
                          ) : (
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                            </svg>
                          )}
                          Polish
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Labor hours</p>
                        <p className="font-600" style={{ color: 'var(--text-primary)' }}>{getTMLaborHours(ticket)} hrs</p>
                      </div>
                      <div>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Material cost</p>
                        <button
                          onClick={() => toggleMaterialsExpand(ticket.id)}
                          className="font-600 flex items-center gap-1 transition-colors"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          ${materialTotal.toFixed(2)}
                          <svg 
                            className={`w-4 h-4 transition-transform ${expandedMaterials.has(ticket.id) ? 'rotate-180' : ''}`}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    
                    {/* Expanded materials breakdown */}
                    {expandedMaterials.has(ticket.id) && ticket.materials.length > 0 && (
                      <div 
                        className="rounded-lg p-3 mb-3"
                        style={{ background: 'var(--neutral-50)', border: '1px solid var(--border-subtle)' }}
                      >
                        <p className="text-xs font-600 mb-2" style={{ color: 'var(--text-muted)' }}>
                          Materials breakdown {isOfficeManager && '(part numbers visible)'}
                        </p>
                        <table className="w-full text-sm">
                          <thead>
                            <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                              <th className="text-left pb-2 font-500" style={{ color: 'var(--text-secondary)' }}>Item</th>
                              {isOfficeManager && (
                                <th className="text-left pb-2 font-500" style={{ color: 'var(--text-secondary)' }}>Part #</th>
                              )}
                              <th className="text-right pb-2 font-500" style={{ color: 'var(--text-secondary)' }}>Qty</th>
                              <th className="text-right pb-2 font-500" style={{ color: 'var(--text-secondary)' }}>Cost</th>
                              <th className="text-right pb-2 font-500" style={{ color: 'var(--text-secondary)' }}>Total</th>
                            </tr>
                          </thead>
                          <tbody>
                            {ticket.materials.map((mat, idx) => {
                              const partNumber = findPartNumber(mat.item);
                              return (
                                <tr key={idx} style={{ borderBottom: idx < ticket.materials.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                                  <td className="py-2" style={{ color: 'var(--text-primary)' }}>{mat.item}</td>
                                  {isOfficeManager && (
                                    <td className="py-2 font-mono text-xs" style={{ color: 'var(--navy-600)' }}>
                                      {partNumber || <span style={{ color: 'var(--text-muted)' }}>Custom</span>}
                                    </td>
                                  )}
                                  <td className="py-2 text-right" style={{ color: 'var(--text-secondary)' }}>{mat.quantity}</td>
                                  <td className="py-2 text-right" style={{ color: 'var(--text-secondary)' }}>${mat.cost.toFixed(2)}</td>
                                  <td className="py-2 text-right font-500" style={{ color: 'var(--text-primary)' }}>
                                    ${(mat.quantity * mat.cost).toFixed(2)}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    )}
                    
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      {new Date(ticket.date).toLocaleDateString()} • Submitted by {getEmployeeName(ticket.submittedBy)}
                      {ticket.signedBy && ` • Signed by: ${ticket.signedBy}`}
                      {editHistory.has(`tm-${ticket.id}`) && (
                        <span style={{ color: 'var(--orange-600)' }}>
                          {' '}• Edited by {editHistory.get(`tm-${ticket.id}`)?.editedBy}
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    {!approved && !rejected && (
                      <>
                        <button
                          onClick={() => handleApprove(ticket.id, 'tm')}
                          className="px-4 py-2 rounded-lg font-600 text-sm text-white flex items-center gap-2 transition-colors"
                          style={{ background: 'var(--success)' }}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Approve
                        </button>
                        <div className="relative">
                          <button
                            onClick={() => setOpenMenuId(menuOpen ? null : `tm-${ticket.id}`)}
                            className="px-3 py-2 rounded-lg transition-colors"
                            style={{ border: '1px solid var(--border-default)' }}
                          >
                            <svg className="w-4 h-4" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                            </svg>
                          </button>
                          {menuOpen && (
                            <>
                              <div className="fixed inset-0 z-10" onClick={() => setOpenMenuId(null)} />
                              <div 
                                className="absolute right-0 mt-2 w-48 rounded-xl z-20"
                                style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
                              >
                                <button
                                  onClick={() => openEditModal('tm', ticket.id)}
                                  className="w-full px-4 py-3 text-left text-sm font-500 transition-colors flex items-center gap-2"
                                  style={{ color: 'var(--navy-600)', borderBottom: '1px solid var(--border-subtle)' }}
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                  </svg>
                                  Edit entry
                                </button>
                                <button
                                  onClick={() => {
                                    setRequestChangesModal({ id: ticket.id, type: 'tm', show: true });
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full px-4 py-3 text-left text-sm font-500 transition-colors"
                                  style={{ color: 'var(--text-primary)', borderBottom: '1px solid var(--border-subtle)' }}
                                >
                                  Request changes
                                </button>
                                <button
                                  onClick={() => {
                                    setRejectConfirmModal({ id: ticket.id, type: 'tm', show: true });
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full px-4 py-3 text-left text-sm font-500 transition-colors"
                                  style={{ color: 'var(--error)' }}
                                >
                                  Reject
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Vacation requests */}
          {(filter === 'all' || filter === 'vacation') && pendingVacations.map(vacation => {
            const approved = isApproved(vacation.id, 'vacation');
            const rejected = isRejected(vacation.id, 'vacation');
            const employee = mockEmployees.find(e => e.id === vacation.employeeId);

            return (
              <div
                key={vacation.id}
                className="rounded-xl p-6 transition-all"
                style={{
                  background: approved ? 'var(--success-light)' : rejected ? 'var(--error-light)' : 'var(--surface-raised)',
                  border: `1px solid ${approved ? 'var(--success)' : rejected ? 'var(--error)' : 'var(--border-subtle)'}`,
                  opacity: approved || rejected ? 0.7 : 1
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span 
                        className="px-2 py-1 text-xs font-600 rounded-md"
                        style={{ background: 'var(--warning-light)', color: 'var(--warning-dark)' }}
                      >
                        Vacation
                      </span>
                      {approved && (
                        <span className="px-2 py-1 text-xs font-600 rounded-md" style={{ background: 'var(--success)', color: 'white' }}>
                          Approved
                        </span>
                      )}
                      {rejected && (
                        <span className="px-2 py-1 text-xs font-600 rounded-md" style={{ background: 'var(--error)', color: 'white' }}>
                          Rejected
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-600 mb-1" style={{ color: 'var(--text-primary)' }}>
                      {employee?.name || 'Unknown Employee'}
                    </h3>
                    <p className="mb-2" style={{ color: 'var(--text-secondary)' }}>
                      {vacation.startDate} - {vacation.endDate} ({vacation.days} day{vacation.days !== 1 ? 's' : ''})
                    </p>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      Submitted {new Date(vacation.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    {!approved && !rejected && (
                      <>
                        <button
                          onClick={() => handleApproveVacation(vacation.id)}
                          className="px-4 py-2 rounded-lg font-600 text-sm text-white flex items-center gap-2 transition-colors"
                          style={{ background: 'var(--success)' }}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Approve
                        </button>
                        <button
                          onClick={() => handleRejectVacation(vacation.id)}
                          className="px-4 py-2 rounded-lg font-600 text-sm transition-colors"
                          style={{ background: 'white', color: 'var(--error)', border: '1px solid var(--error)' }}
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Empty state */}
          {((filter === 'all' && totalPending === 0) ||
            (filter === 'time' && pendingTimeEntries.length === 0) ||
            (filter === 'expenses' && pendingExpenses.length === 0) ||
            (filter === 'tm-tickets' && pendingTMTickets.length === 0) ||
            (filter === 'vacation' && pendingVacations.length === 0)) && (
            <div 
              className="rounded-xl p-16 text-center"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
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
              <h3 className="font-display text-lg font-600 mb-2" style={{ color: 'var(--text-primary)' }}>
                All caught up!
              </h3>
              <p style={{ color: 'var(--text-muted)' }}>No pending approvals at this time</p>
            </div>
          )}
        </div>
      </div>

      {/* Request changes modal */}
      {requestChangesModal.show && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'oklch(15% 0.03 250 / 0.85)', backdropFilter: 'blur(4px)' }}
        >
          <div 
            className="rounded-xl max-w-lg w-full p-6"
            style={{ background: 'var(--surface-raised)' }}
          >
            <h3 className="font-display text-xl font-600 mb-2" style={{ color: 'var(--text-primary)' }}>
              Request changes
            </h3>
            <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
              Explain what needs to be corrected. The submitter will be notified and can resubmit.
            </p>
            <div className="mb-6">
              <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                What changes are needed? *
              </label>
              <textarea
                value={changeNotes}
                onChange={(e) => setChangeNotes(e.target.value)}
                className="w-full px-4 py-3 rounded-lg resize-none"
                style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                rows={4}
                placeholder="Describe the required changes..."
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setRequestChangesModal({ id: '', type: '', show: false });
                  setChangeNotes('');
                }}
                className="flex-1 px-4 py-3 rounded-lg font-600 transition-colors"
                style={{ background: 'var(--neutral-200)', color: 'var(--text-primary)' }}
              >
                Cancel
              </button>
              <button
                onClick={handleRequestChanges}
                disabled={!changeNotes.trim()}
                className="flex-1 px-4 py-3 rounded-lg font-600 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                style={{ background: 'var(--orange-500)' }}
              >
                Send request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject confirmation modal */}
      {rejectConfirmModal.show && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'oklch(15% 0.03 250 / 0.85)', backdropFilter: 'blur(4px)' }}
        >
          <div 
            className="rounded-xl max-w-lg w-full p-6"
            style={{ background: 'var(--surface-raised)' }}
          >
            <h3 className="font-display text-xl font-600 mb-2" style={{ color: 'var(--text-primary)' }}>
              Confirm rejection
            </h3>
            <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
              This action cannot be undone. Please provide a clear reason for the rejection.
            </p>
            <div className="mb-6">
              <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                Reason for rejection *
              </label>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                className="w-full px-4 py-3 rounded-lg resize-none"
                style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                rows={4}
                placeholder="Explain why this is being rejected..."
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setRejectConfirmModal({ id: '', type: '', show: false });
                  setRejectReason('');
                }}
                className="flex-1 px-4 py-3 rounded-lg font-600 transition-colors"
                style={{ background: 'var(--neutral-200)', color: 'var(--text-primary)' }}
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                disabled={!rejectReason.trim()}
                className="flex-1 px-4 py-3 rounded-lg font-600 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                style={{ background: 'var(--error)' }}
              >
                Confirm rejection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit entry modal */}
      {showEditModal && editingItem && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'oklch(15% 0.03 250 / 0.85)', backdropFilter: 'blur(4px)' }}
        >
          <div 
            className="rounded-xl max-w-lg w-full p-6"
            style={{ background: 'var(--surface-raised)' }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--navy-100)' }}
              >
                <svg className="w-5 h-5" style={{ color: 'var(--navy-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-xl font-600" style={{ color: 'var(--text-primary)' }}>
                  Edit {editingItem.type === 'time' ? 'time entry' : editingItem.type === 'expense' ? 'expense' : 'T&M ticket'}
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  Make corrections before approving
                </p>
              </div>
            </div>

            {/* Time entry edit form */}
            {editingItem.type === 'time' && (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Hours worked
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={editingItem.hours || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, hours: e.target.value })}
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
                    value={editingItem.date || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg"
                    style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>
            )}

            {/* Expense edit form */}
            {editingItem.type === 'expense' && (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Amount ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={editingItem.amount || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, amount: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg"
                    style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Category
                  </label>
                  <select
                    value={editingItem.category || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg"
                    style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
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
                  <div className="relative">
                    <input
                      type="text"
                      value={editingItem.description || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                      className="w-full px-4 py-3 pr-20 rounded-lg"
                      style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                    />
                    <button
                      onClick={() => {
                        if (editingItem.description) {
                          let polished = editingItem.description
                            .replace(/\bcable\b/gi, 'cable')
                            .replace(/\bcat6\b/gi, 'Cat 6')
                            .replace(/\bcat 6a\b/gi, 'Cat 6A')
                            .replace(/\brj45\b/gi, 'RJ45')
                            .replace(/\bw\//gi, 'with ')
                            .replace(/^./, (c) => c.toUpperCase());
                          if (!polished.endsWith('.') && !polished.endsWith('!') && !polished.endsWith('?')) {
                            polished += '.';
                          }
                          setEditingItem({ ...editingItem, description: polished });
                          toast.success('Description polished');
                        }
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 rounded text-xs font-500 flex items-center gap-1"
                      style={{ background: 'var(--navy-100)', color: 'var(--navy-600)' }}
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                      </svg>
                      Polish
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* T&M edit form */}
            {editingItem.type === 'tm' && (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Labor hours
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={editingItem.laborHours || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, laborHours: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg"
                    style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Notes / Description
                  </label>
                  <div className="relative">
                    <textarea
                      value={editingItem.notes || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, notes: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-3 pr-20 rounded-lg resize-none"
                      style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                    />
                    <button
                      onClick={() => {
                        if (editingItem.notes) {
                          let polished = editingItem.notes
                            .replace(/\bcable\b/gi, 'cable')
                            .replace(/\bcat6\b/gi, 'Cat 6')
                            .replace(/\bcat 6a\b/gi, 'Cat 6A')
                            .replace(/\brj45\b/gi, 'RJ45')
                            .replace(/\bw\//gi, 'with ')
                            .replace(/^./, (c) => c.toUpperCase());
                          if (!polished.endsWith('.') && !polished.endsWith('!') && !polished.endsWith('?')) {
                            polished += '.';
                          }
                          setEditingItem({ ...editingItem, notes: polished });
                          toast.success('Notes polished');
                        }
                      }}
                      className="absolute right-2 top-2 px-2 py-1 rounded text-xs font-500 flex items-center gap-1"
                      style={{ background: 'var(--navy-100)', color: 'var(--navy-600)' }}
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                      </svg>
                      Polish
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div 
              className="p-3 rounded-lg mb-6 flex items-start gap-2"
              style={{ background: 'var(--navy-50)' }}
            >
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: 'var(--navy-500)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm" style={{ color: 'var(--navy-700)' }}>
                Your edits will be logged and visible to the team. The submitter will be notified of the changes.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingItem(null);
                }}
                className="flex-1 px-4 py-3 rounded-lg font-600 transition-colors"
                style={{ background: 'var(--neutral-200)', color: 'var(--text-primary)' }}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="flex-1 px-4 py-3 rounded-lg font-600 text-white transition-colors"
                style={{ background: 'var(--navy-600)' }}
              >
                Save changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
