'use client';

import { useState } from 'react';
import { mockTimeEntries, mockExpenses, mockTMTickets, getEmployeeName, getJobName, getJobNumber } from '@/lib/mockData';
import Link from 'next/link';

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

export default function Approvals() {
  const [filter, setFilter] = useState<ApprovalType>('all');
  const [approvedItems, setApprovedItems] = useState<Set<string>>(new Set());
  const [requestChangesModal, setRequestChangesModal] = useState<RequestChangesModal>({ id: '', type: '', show: false });
  const [rejectConfirmModal, setRejectConfirmModal] = useState<RejectConfirmModal>({ id: '', type: '', show: false });
  const [changeNotes, setChangeNotes] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const pendingTimeEntries = mockTimeEntries.filter(t => !t.approved);
  const pendingExpenses = mockExpenses.filter(e => !e.approved);
  const pendingTMTickets = mockTMTickets.filter(t => !t.approved);

  const totalPending = pendingTimeEntries.length + pendingExpenses.length + pendingTMTickets.length;

  const handleApprove = (id: string, type: string) => {
    setApprovedItems(new Set(approvedItems).add(`${type}-${id}`));
    setOpenMenuId(null);
  };

  const handleRequestChanges = () => {
    if (changeNotes.trim()) {
      // In production: send notification to submitter with notes
      alert(`In production, the submitter would receive an email notification with your requested changes:\n\n"${changeNotes}"\n\nThey would be able to edit and resubmit the ticket.`);
      setRequestChangesModal({ id: '', type: '', show: false });
      setChangeNotes('');
      setOpenMenuId(null);
    }
  };

  const handleReject = () => {
    if (rejectReason.trim()) {
      // In production: send rejection notification with reason
      alert(`In production, the submitter would receive an email notification that their ticket was rejected:\n\n"${rejectReason}"\n\nThe ticket would be permanently closed and cannot be resubmitted.`);
      setApprovedItems(new Set(approvedItems).add(`rejected-${rejectConfirmModal.type}-${rejectConfirmModal.id}`));
      setRejectConfirmModal({ id: '', type: '', show: false });
      setRejectReason('');
      setOpenMenuId(null);
    }
  };

  const isApproved = (id: string, type: string) => {
    return approvedItems.has(`${type}-${id}`);
  };

  const isRejected = (id: string, type: string) => {
    return approvedItems.has(`rejected-${type}-${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <img src="/logo.webp" alt="Spectra Electrical Construction" className="h-12 cursor-pointer" />
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard/settings/integrations"
              className="text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              Integrations
            </Link>
            <Link
              href="/dashboard/settings"
              className="text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              Settings
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-8">
        {/* Top Bar: Navigation + CTA */}
        <div className="flex items-center justify-between mb-8">
          {/* Top Navigation - Business-wide views */}
          <nav className="flex gap-8 border-b border-gray-300 pb-4">
            <Link
              href="/dashboard"
              className="text-base font-medium text-gray-500 hover:text-gray-900 pb-4 whitespace-nowrap"
            >
              Jobs Overview
            </Link>
            <Link
              href="/dashboard/approvals"
              className="text-base font-semibold border-b-2 border-black pb-4 whitespace-nowrap -mb-px"
            >
              Approvals
            </Link>
            <Link
              href="/dashboard/time-tracking"
              className="text-base font-medium text-gray-500 hover:text-gray-900 pb-4 whitespace-nowrap"
            >
              Labor Analysis
            </Link>
          </nav>

          {/* Primary CTA */}
          <Link
            href="/dashboard/new-job"
            className="inline-flex items-center px-6 py-3 bg-black text-white rounded-lg font-bold hover:bg-gray-800 transition-colors shadow-lg"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Job
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Total Pending</h3>
            <p className="text-3xl font-bold text-yellow-600">{totalPending}</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Time Entries</h3>
            <p className="text-3xl font-bold">{pendingTimeEntries.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Expenses</h3>
            <p className="text-3xl font-bold">{pendingExpenses.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">T&M Tickets</h3>
            <p className="text-3xl font-bold">{pendingTMTickets.length}</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <nav className="flex gap-6 border-b border-gray-300 pb-3">
            <button
              onClick={() => setFilter('all')}
              className={`text-sm whitespace-nowrap pb-3 -mb-px ${filter === 'all' ? 'font-semibold border-b-2 border-black' : 'font-medium text-gray-500 hover:text-gray-900'}`}
            >
              All ({totalPending})
            </button>
            <button
              onClick={() => setFilter('time')}
              className={`text-sm whitespace-nowrap pb-3 -mb-px ${filter === 'time' ? 'font-semibold border-b-2 border-black' : 'font-medium text-gray-500 hover:text-gray-900'}`}
            >
              Time ({pendingTimeEntries.length})
            </button>
            <button
              onClick={() => setFilter('expenses')}
              className={`text-sm whitespace-nowrap pb-3 -mb-px ${filter === 'expenses' ? 'font-semibold border-b-2 border-black' : 'font-medium text-gray-500 hover:text-gray-900'}`}
            >
              Expenses ({pendingExpenses.length})
            </button>
            <button
              onClick={() => setFilter('tm-tickets')}
              className={`text-sm whitespace-nowrap pb-3 -mb-px ${filter === 'tm-tickets' ? 'font-semibold border-b-2 border-black' : 'font-medium text-gray-500 hover:text-gray-900'}`}
            >
              T&M ({pendingTMTickets.length})
            </button>
          </nav>
        </div>

        {/* Pending Items */}
        <div className="space-y-4">
          {/* Time Entries */}
          {(filter === 'all' || filter === 'time') && pendingTimeEntries.map(entry => {
            const approved = isApproved(entry.id, 'time');
            const rejected = isRejected(entry.id, 'time');
            const menuOpen = openMenuId === `time-${entry.id}`;

            return (
              <div key={entry.id} className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                        Time Entry
                      </span>
                      {approved && (
                        <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                          ✓ Approved
                        </span>
                      )}
                      {rejected && (
                        <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                          Rejected
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold mb-1">
                      {getEmployeeName(entry.employeeId)} - {entry.hours} hours
                    </h3>
                    <p className="text-gray-600 mb-2">
                      {getJobNumber(entry.jobId)} - {getJobName(entry.jobId)}
                    </p>
                    <p className="text-sm text-gray-500">
                      Date: {new Date(entry.date).toLocaleDateString()} • Submitted by {getEmployeeName(entry.submittedBy)}
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    {!approved && !rejected && (
                      <>
                        {/* Primary Action - Approve (Prominent) */}
                        <button
                          onClick={() => handleApprove(entry.id, 'time')}
                          className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-md flex items-center gap-2"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Approve
                        </button>

                        {/* Secondary Actions Menu (Less Prominent) */}
                        <div className="relative">
                          <button
                            onClick={() => setOpenMenuId(menuOpen ? null : `time-${entry.id}`)}
                            className="px-3 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            title="More options"
                          >
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                            </svg>
                          </button>

                          {menuOpen && (
                            <>
                              <div className="fixed inset-0 z-10" onClick={() => setOpenMenuId(null)} />
                              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 z-20">
                                <button
                                  onClick={() => {
                                    setRequestChangesModal({ id: entry.id, type: 'time', show: true });
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full px-4 py-3 text-left text-sm hover:bg-gray-50 flex items-center gap-3 border-b border-gray-100"
                                >
                                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                  </svg>
                                  <div>
                                    <div className="font-medium text-gray-900">Request Changes</div>
                                    <div className="text-xs text-gray-500">Send back with notes</div>
                                  </div>
                                </button>
                                <button
                                  onClick={() => {
                                    setRejectConfirmModal({ id: entry.id, type: 'time', show: true });
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full px-4 py-3 text-left text-sm hover:bg-red-50 flex items-center gap-3 text-red-600"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                  </svg>
                                  <div>
                                    <div className="font-medium">Reject</div>
                                    <div className="text-xs text-red-500">Requires reason</div>
                                  </div>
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
              <div key={expense.id} className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full">
                        Expense
                      </span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full">
                        {expense.category}
                      </span>
                      {approved && (
                        <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                          ✓ Approved
                        </span>
                      )}
                      {rejected && (
                        <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                          Rejected
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold mb-1">
                      ${expense.amount.toFixed(2)} - {expense.description}
                    </h3>
                    <p className="text-gray-600 mb-2">
                      {getJobNumber(expense.jobId)} - {getJobName(expense.jobId)}
                    </p>
                    <p className="text-sm text-gray-500">
                      {getEmployeeName(expense.employeeId)} • {new Date(expense.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    {!approved && !rejected && (
                      <>
                        <button
                          onClick={() => handleApprove(expense.id, 'expense')}
                          className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-md flex items-center gap-2"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Approve
                        </button>

                        <div className="relative">
                          <button
                            onClick={() => setOpenMenuId(menuOpen ? null : `expense-${expense.id}`)}
                            className="px-3 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            title="More options"
                          >
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                            </svg>
                          </button>

                          {menuOpen && (
                            <>
                              <div className="fixed inset-0 z-10" onClick={() => setOpenMenuId(null)} />
                              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 z-20">
                                <button
                                  onClick={() => {
                                    setRequestChangesModal({ id: expense.id, type: 'expense', show: true });
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full px-4 py-3 text-left text-sm hover:bg-gray-50 flex items-center gap-3 border-b border-gray-100"
                                >
                                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                  </svg>
                                  <div>
                                    <div className="font-medium text-gray-900">Request Changes</div>
                                    <div className="text-xs text-gray-500">Send back with notes</div>
                                  </div>
                                </button>
                                <button
                                  onClick={() => {
                                    setRejectConfirmModal({ id: expense.id, type: 'expense', show: true });
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full px-4 py-3 text-left text-sm hover:bg-red-50 flex items-center gap-3 text-red-600"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                  </svg>
                                  <div>
                                    <div className="font-medium">Reject</div>
                                    <div className="text-xs text-red-500">Requires reason</div>
                                  </div>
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

          {/* T&M Tickets */}
          {(filter === 'all' || filter === 'tm-tickets') && pendingTMTickets.map(ticket => {
            const approved = isApproved(ticket.id, 'tm');
            const rejected = isRejected(ticket.id, 'tm');
            const materialTotal = ticket.materials.reduce((sum, m) => sum + (m.quantity * m.cost), 0);
            const menuOpen = openMenuId === `tm-${ticket.id}`;

            return (
              <div key={ticket.id} className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full">
                        T&M Ticket
                      </span>
                      {approved && (
                        <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                          ✓ Approved
                        </span>
                      )}
                      {rejected && (
                        <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                          Rejected
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold mb-1">
                      {getJobNumber(ticket.jobId)} - {getJobName(ticket.jobId)}
                    </h3>
                    <p className="text-gray-700 mb-3">{ticket.notes}</p>
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <p className="text-sm text-gray-600">Labor Hours</p>
                        <p className="font-semibold">{ticket.laborHours} hrs</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Material Cost</p>
                        <p className="font-semibold">${materialTotal.toFixed(2)}</p>
                      </div>
                    </div>
                    {ticket.materials.length > 0 && (
                      <div className="mb-3">
                        <p className="text-sm font-medium text-gray-700 mb-2">Materials:</p>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {ticket.materials.map((mat, idx) => (
                            <li key={idx}>
                              • {mat.item} ({mat.quantity} @ ${mat.cost})
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <p className="text-sm text-gray-500">
                      {new Date(ticket.date).toLocaleDateString()} • Submitted by {getEmployeeName(ticket.submittedBy)}
                      {ticket.signedBy && ` • Signed by: ${ticket.signedBy}`}
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    {!approved && !rejected && (
                      <>
                        <button
                          onClick={() => handleApprove(ticket.id, 'tm')}
                          className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-md flex items-center gap-2"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Approve
                        </button>

                        <div className="relative">
                          <button
                            onClick={() => setOpenMenuId(menuOpen ? null : `tm-${ticket.id}`)}
                            className="px-3 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            title="More options"
                          >
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                            </svg>
                          </button>

                          {menuOpen && (
                            <>
                              <div className="fixed inset-0 z-10" onClick={() => setOpenMenuId(null)} />
                              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 z-20">
                                <button
                                  onClick={() => {
                                    setRequestChangesModal({ id: ticket.id, type: 'tm', show: true });
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full px-4 py-3 text-left text-sm hover:bg-gray-50 flex items-center gap-3 border-b border-gray-100"
                                >
                                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                  </svg>
                                  <div>
                                    <div className="font-medium text-gray-900">Request Changes</div>
                                    <div className="text-xs text-gray-500">Send back with notes</div>
                                  </div>
                                </button>
                                <button
                                  onClick={() => {
                                    setRejectConfirmModal({ id: ticket.id, type: 'tm', show: true });
                                    setOpenMenuId(null);
                                  }}
                                  className="w-full px-4 py-3 text-left text-sm hover:bg-red-50 flex items-center gap-3 text-red-600"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                  </svg>
                                  <div>
                                    <div className="font-medium">Reject</div>
                                    <div className="text-xs text-red-500">Requires reason</div>
                                  </div>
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

          {/* Empty State */}
          {((filter === 'all' && totalPending === 0) ||
            (filter === 'time' && pendingTimeEntries.length === 0) ||
            (filter === 'expenses' && pendingExpenses.length === 0) ||
            (filter === 'tm-tickets' && pendingTMTickets.length === 0)) && (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">All caught up!</h3>
              <p className="text-gray-500">No pending approvals at this time</p>
            </div>
          )}
        </div>
      </div>

      {/* Request Changes Modal */}
      {requestChangesModal.show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full mx-4 p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Request Changes</h3>
                <p className="text-sm text-gray-600">
                  Explain what needs to be corrected. The submitter will be notified and can resubmit.
                </p>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What changes are needed? *
              </label>
              <textarea
                value={changeNotes}
                onChange={(e) => setChangeNotes(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={4}
                placeholder="Example: Please update hours from 8 to 7.5. The lunch break was not deducted."
              />
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-6">
              <div className="flex gap-3">
                <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="text-sm text-blue-900">
                  <p className="font-medium mb-1">The submitter will receive:</p>
                  <ul className="space-y-1 text-blue-800">
                    <li>• Email notification with your notes</li>
                    <li>• Ability to edit and resubmit the ticket</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setRequestChangesModal({ id: '', type: '', show: false });
                  setChangeNotes('');
                }}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleRequestChanges}
                disabled={!changeNotes.trim()}
                className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Confirmation Modal */}
      {rejectConfirmModal.show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full mx-4 p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-1">Confirm Rejection</h3>
                <p className="text-sm text-gray-600">
                  This action cannot be undone. Please provide a clear reason for the rejection.
                </p>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reason for rejection *
              </label>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
                rows={4}
                placeholder="Example: This work was not authorized and does not match the project scope."
              />
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex gap-3">
                <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div className="text-sm text-red-900">
                  <p className="font-medium mb-1">Warning:</p>
                  <p className="text-red-800">The submitter will be notified of this rejection and your reason. This ticket cannot be resubmitted.</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setRejectConfirmModal({ id: '', type: '', show: false });
                  setRejectReason('');
                }}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                disabled={!rejectReason.trim()}
                className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
