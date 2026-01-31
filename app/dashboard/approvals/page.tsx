'use client';

import { useState } from 'react';
import { mockTimeEntries, mockExpenses, mockTMTickets, getEmployeeName, getJobName, getJobNumber, TimeEntry, Expense, TMTicket, mockMaterials } from '@/lib/mockData';
import Link from 'next/link';
import { toast } from 'sonner';
import { useDemoContext } from '@/components/DemoProvider';

// Helper to find part number for a material description
const findPartNumber = (description: string): string | null => {
  const material = mockMaterials.find(m => 
    m.description.toLowerCase() === description.toLowerCase()
  );
  return material?.partNumber || null;
};

type ApprovalType = 'all' | 'time' | 'expenses' | 'tm-tickets';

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
  hours?: string;
  description?: string;
  notes?: string;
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
  const [editedExpenses, setEditedExpenses] = useState<Map<string, { description: string }>>(new Map());
  const [editedTMTickets, setEditedTMTickets] = useState<Map<string, { notes: string }>>(new Map());
  const [polishing, setPolishing] = useState<string | null>(null);
  
  const toggleMaterialsExpand = (ticketId: string) => {
    const newSet = new Set(expandedMaterials);
    if (newSet.has(ticketId)) {
      newSet.delete(ticketId);
    } else {
      newSet.add(ticketId);
    }
    setExpandedMaterials(newSet);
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

  const totalPending = pendingTimeEntries.length + pendingExpenses.length + pendingTMTickets.length;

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
      {/* Header */}
      <header 
        className="sticky top-0 z-40 px-8 py-4"
        style={{ background: 'var(--surface-raised)', borderBottom: '1px solid var(--border-subtle)' }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/dashboard">
            <img src="/akerley-logo.png" alt="Akerley Technologies" className="h-14" />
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

        {/* Navigation tabs */}
        <nav 
          className="flex gap-8 mb-8 pb-3"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <Link
            href="/dashboard"
            className="text-sm font-500 pb-3 -mb-3 transition-colors"
            style={{ color: 'var(--text-secondary)' }}
          >
            Overview
          </Link>
          <Link
            href="/dashboard/approvals"
            className="text-sm font-600 pb-3 -mb-3 transition-colors"
            style={{ color: 'var(--orange-500)', borderBottom: '2px solid var(--orange-500)' }}
          >
            Approvals
          </Link>
          <Link
            href="/dashboard/time-tracking"
            className="text-sm font-500 pb-3 -mb-3 transition-colors"
            style={{ color: 'var(--text-secondary)' }}
          >
            Labor
          </Link>
        </nav>

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div 
            className="p-6 rounded-xl"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <p className="text-sm font-500 mb-1" style={{ color: 'var(--text-secondary)' }}>
              Total pending
            </p>
            <p className="font-display text-3xl font-700" style={{ color: 'var(--orange-500)' }}>
              {totalPending}
            </p>
          </div>
          <div 
            className="p-6 rounded-xl"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <p className="text-sm font-500 mb-1" style={{ color: 'var(--text-secondary)' }}>
              Time entries
            </p>
            <p className="font-display text-3xl font-700" style={{ color: 'var(--text-primary)' }}>
              {pendingTimeEntries.length}
            </p>
          </div>
          <div 
            className="p-6 rounded-xl"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <p className="text-sm font-500 mb-1" style={{ color: 'var(--text-secondary)' }}>
              Expenses
            </p>
            <p className="font-display text-3xl font-700" style={{ color: 'var(--text-primary)' }}>
              {pendingExpenses.length}
            </p>
          </div>
          <div 
            className="p-6 rounded-xl"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <p className="text-sm font-500 mb-1" style={{ color: 'var(--text-secondary)' }}>
              T&M tickets
            </p>
            <p className="font-display text-3xl font-700" style={{ color: 'var(--text-primary)' }}>
              {pendingTMTickets.length}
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
              { key: 'all', label: 'All', count: totalPending },
              { key: 'time', label: 'Time', count: pendingTimeEntries.length },
              { key: 'expenses', label: 'Expenses', count: pendingExpenses.length },
              { key: 'tm-tickets', label: 'T&M', count: pendingTMTickets.length },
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
                      {getEmployeeName(entry.employeeId)} - {entry.hours} hours
                    </h3>
                    <p className="mb-2" style={{ color: 'var(--text-secondary)' }}>
                      {getJobNumber(entry.jobId)} - {getJobName(entry.jobId)}
                    </p>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      Date: {new Date(entry.date).toLocaleDateString()} • Submitted by {getEmployeeName(entry.submittedBy)}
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
                        {expense.category}
                      </span>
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
                        ${expense.amount.toFixed(2)} - {getExpenseDescription(expense)}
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
                    <p className="mb-2" style={{ color: 'var(--text-secondary)' }}>
                      {getJobNumber(expense.jobId)} - {getJobName(expense.jobId)}
                    </p>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      {getEmployeeName(expense.employeeId)} • {new Date(expense.date).toLocaleDateString()}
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
                      {getJobNumber(ticket.jobId)} - {getJobName(ticket.jobId)}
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
                        <p className="font-600" style={{ color: 'var(--text-primary)' }}>{ticket.laborHours} hrs</p>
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

          {/* Empty state */}
          {((filter === 'all' && totalPending === 0) ||
            (filter === 'time' && pendingTimeEntries.length === 0) ||
            (filter === 'expenses' && pendingExpenses.length === 0) ||
            (filter === 'tm-tickets' && pendingTMTickets.length === 0)) && (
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
    </div>
  );
}
