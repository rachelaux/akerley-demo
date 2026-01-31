'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import {
  mockHelpDeskTickets,
  HelpDeskTicket,
  getTicketStatusLabel,
  mockEmployees,
  mockJobs,
} from '@/lib/mockData';

export default function HelpDeskPage() {
  const [tickets, setTickets] = useState<HelpDeskTicket[]>(mockHelpDeskTickets);
  const [selectedTicket, setSelectedTicket] = useState<HelpDeskTicket | null>(null);
  const [filter, setFilter] = useState<'all' | 'new' | 'in_progress' | 'waiting_customer' | 'resolved'>('all');
  const [replyText, setReplyText] = useState('');
  const [showCreateJob, setShowCreateJob] = useState(false);

  const filteredTickets = filter === 'all' 
    ? tickets.filter(t => t.status !== 'closed')
    : tickets.filter(t => t.status === filter);

  const getStatusColor = (status: HelpDeskTicket['status']) => {
    switch (status) {
      case 'new': return { bg: 'var(--orange-100)', color: 'var(--orange-700)' };
      case 'in_progress': return { bg: 'var(--navy-100)', color: 'var(--navy-700)' };
      case 'waiting_customer': return { bg: 'var(--warning-light)', color: 'var(--warning-dark)' };
      case 'resolved': return { bg: 'var(--success-light)', color: 'var(--success)' };
      case 'closed': return { bg: 'var(--neutral-200)', color: 'var(--text-muted)' };
      default: return { bg: 'var(--neutral-100)', color: 'var(--text-secondary)' };
    }
  };

  const getUrgencyColor = (urgency: HelpDeskTicket['urgency']) => {
    switch (urgency) {
      case 'urgent': return { bg: 'var(--error-light)', color: 'var(--error)' };
      case 'normal': return { bg: 'var(--neutral-100)', color: 'var(--text-secondary)' };
      case 'low': return { bg: 'var(--neutral-50)', color: 'var(--text-muted)' };
      default: return { bg: 'var(--neutral-100)', color: 'var(--text-secondary)' };
    }
  };

  const handleSendReply = () => {
    if (!selectedTicket || !replyText.trim()) return;

    const newCorrespondence = {
      id: `c${Date.now()}`,
      from: 'team' as const,
      senderName: 'Rich Frampton',
      message: replyText,
      timestamp: new Date().toISOString(),
    };

    setTickets(prev => prev.map(t => 
      t.id === selectedTicket.id 
        ? { 
            ...t, 
            correspondence: [...t.correspondence, newCorrespondence],
            status: 'in_progress' as const,
            updatedAt: new Date().toISOString(),
          }
        : t
    ));

    setSelectedTicket(prev => prev ? {
      ...prev,
      correspondence: [...prev.correspondence, newCorrespondence],
      status: 'in_progress',
    } : null);

    toast.success('Reply sent', {
      description: `Email sent to ${selectedTicket.customerEmail}`,
    });
    setReplyText('');
  };

  const handleCreateJob = () => {
    if (!selectedTicket) return;
    
    const jobNumber = `HD-2026-${String(mockJobs.length + 1).padStart(3, '0')}`;
    
    setTickets(prev => prev.map(t =>
      t.id === selectedTicket.id
        ? { ...t, linkedJobId: 'new-job', status: 'in_progress' as const }
        : t
    ));

    toast.success('T&M job created', {
      description: `Job ${jobNumber} created from ticket ${selectedTicket.ticketNumber}`,
    });
    setShowCreateJob(false);
  };

  const handleUpdateStatus = (status: HelpDeskTicket['status']) => {
    if (!selectedTicket) return;

    setTickets(prev => prev.map(t =>
      t.id === selectedTicket.id
        ? { ...t, status, updatedAt: new Date().toISOString() }
        : t
    ));

    setSelectedTicket(prev => prev ? { ...prev, status } : null);

    toast.success('Status updated', {
      description: `Ticket marked as ${getTicketStatusLabel(status)}`,
    });
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface-base)' }}>
      {/* Header */}
      <header
        className="sticky top-0 z-40 px-8 py-4"
        style={{
          background: 'var(--surface-raised)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-3">
            <img
              src="/akerley-logo.png"
              alt="Akerley Technologies"
              className="h-14"
            />
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/dashboard"
              className="text-sm font-500 pb-3 -mb-3.5 transition-colors"
              style={{ color: 'var(--text-secondary)' }}
            >
              Jobs
            </Link>
            <Link
              href="/dashboard/helpdesk"
              className="text-sm font-600 pb-3 -mb-3.5 transition-colors"
              style={{ 
                color: 'var(--orange-600)',
                borderBottom: '2px solid var(--orange-500)',
              }}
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
              href="/dashboard/calendar"
              className="text-sm font-500 pb-3 -mb-3.5 transition-colors"
              style={{ color: 'var(--text-secondary)' }}
            >
              Calendar
            </Link>
          </nav>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Page header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
              Help desk
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Customer support tickets and correspondence
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* Filter tabs */}
            <div className="flex rounded-lg overflow-hidden" style={{ border: '1px solid var(--border-default)' }}>
              {(['all', 'new', 'in_progress', 'waiting_customer'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className="px-4 py-2 text-sm font-500 transition-colors"
                  style={{
                    background: filter === f ? 'var(--orange-500)' : 'var(--surface-raised)',
                    color: filter === f ? 'white' : 'var(--text-secondary)',
                    borderRight: f !== 'waiting_customer' ? '1px solid var(--border-default)' : 'none',
                  }}
                >
                  {f === 'all' ? 'All' : f === 'in_progress' ? 'Active' : f === 'waiting_customer' ? 'Awaiting' : 'New'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-3 gap-6">
          {/* Ticket list */}
          <div 
            className="col-span-1 rounded-xl overflow-hidden"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <div 
              className="px-4 py-3"
              style={{ borderBottom: '1px solid var(--border-subtle)' }}
            >
              <p className="text-sm font-600" style={{ color: 'var(--text-primary)' }}>
                {filteredTickets.length} ticket{filteredTickets.length !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="max-h-[600px] overflow-y-auto">
              {filteredTickets.map(ticket => {
                const statusColors = getStatusColor(ticket.status);
                const urgencyColors = getUrgencyColor(ticket.urgency);
                const isSelected = selectedTicket?.id === ticket.id;

                return (
                  <button
                    key={ticket.id}
                    onClick={() => setSelectedTicket(ticket)}
                    className="w-full text-left p-4 transition-colors"
                    style={{
                      background: isSelected ? 'var(--orange-50)' : 'transparent',
                      borderBottom: '1px solid var(--border-subtle)',
                      borderLeft: isSelected ? '3px solid var(--orange-500)' : '3px solid transparent',
                    }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-xs font-600" style={{ color: 'var(--text-muted)' }}>
                        {ticket.ticketNumber}
                      </span>
                      <div className="flex gap-1">
                        {ticket.urgency === 'urgent' && (
                          <span 
                            className="px-2 py-0.5 rounded text-xs font-600"
                            style={{ background: urgencyColors.bg, color: urgencyColors.color }}
                          >
                            Urgent
                          </span>
                        )}
                        <span 
                          className="px-2 py-0.5 rounded text-xs font-500"
                          style={{ background: statusColors.bg, color: statusColors.color }}
                        >
                          {getTicketStatusLabel(ticket.status)}
                        </span>
                      </div>
                    </div>
                    <p 
                      className="font-600 text-sm mb-1 line-clamp-2"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {ticket.subject}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {ticket.customerName || ticket.customerEmail} · {formatDate(ticket.createdAt)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ticket detail */}
          <div className="col-span-2">
            {selectedTicket ? (
              <div 
                className="rounded-xl overflow-hidden"
                style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
              >
                {/* Ticket header */}
                <div 
                  className="px-6 py-4"
                  style={{ borderBottom: '1px solid var(--border-subtle)' }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-600" style={{ color: 'var(--text-muted)' }}>
                          {selectedTicket.ticketNumber}
                        </span>
                        {selectedTicket.linkedJobId && (
                          <span 
                            className="px-2 py-0.5 rounded text-xs font-500"
                            style={{ background: 'var(--navy-100)', color: 'var(--navy-700)' }}
                          >
                            Job linked
                          </span>
                        )}
                      </div>
                      <h2 className="font-display text-xl font-600" style={{ color: 'var(--text-primary)' }}>
                        {selectedTicket.subject}
                      </h2>
                    </div>
                    <div className="flex items-center gap-2">
                      {!selectedTicket.linkedJobId && (
                        <button
                          onClick={() => setShowCreateJob(true)}
                          className="px-3 py-1.5 rounded-lg text-sm font-600 transition-colors"
                          style={{ background: 'var(--navy-100)', color: 'var(--navy-700)' }}
                        >
                          Create job
                        </button>
                      )}
                      <select
                        value={selectedTicket.status}
                        onChange={(e) => handleUpdateStatus(e.target.value as HelpDeskTicket['status'])}
                        className="px-3 py-1.5 rounded-lg text-sm font-500"
                        style={{
                          background: 'var(--neutral-100)',
                          border: '1px solid var(--border-default)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <option value="new">New</option>
                        <option value="in_progress">In progress</option>
                        <option value="waiting_customer">Awaiting reply</option>
                        <option value="resolved">Resolved</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <span>From: <strong>{selectedTicket.customerName || 'Unknown'}</strong></span>
                    <span>{selectedTicket.customerEmail}</span>
                    <span>Opened {formatDate(selectedTicket.createdAt)}</span>
                  </div>
                </div>

                {/* Correspondence thread */}
                <div className="px-6 py-4 max-h-[400px] overflow-y-auto" style={{ background: 'var(--neutral-50)' }}>
                  <div className="space-y-4">
                    {selectedTicket.correspondence.map((msg, idx) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.from === 'team' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className="max-w-[80%] rounded-xl p-4"
                          style={{
                            background: msg.from === 'team' ? 'var(--navy-100)' : 'var(--surface-raised)',
                            border: msg.from === 'team' ? 'none' : '1px solid var(--border-subtle)',
                          }}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm font-600" style={{ color: 'var(--text-primary)' }}>
                              {msg.senderName}
                            </span>
                            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                              {formatDate(msg.timestamp)}
                            </span>
                          </div>
                          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                            {msg.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reply box */}
                <div 
                  className="px-6 py-4"
                  style={{ borderTop: '1px solid var(--border-subtle)' }}
                >
                  <div className="flex gap-3">
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Type your reply..."
                      rows={3}
                      className="flex-1 px-4 py-3 rounded-lg text-sm resize-none"
                      style={{
                        background: 'var(--neutral-100)',
                        border: '1px solid var(--border-default)',
                        color: 'var(--text-primary)',
                      }}
                    />
                    <button
                      onClick={handleSendReply}
                      disabled={!replyText.trim()}
                      className="self-end px-4 py-3 rounded-lg font-600 text-sm text-white transition-colors"
                      style={{
                        background: replyText.trim() ? 'var(--orange-500)' : 'var(--neutral-300)',
                        cursor: replyText.trim() ? 'pointer' : 'not-allowed',
                      }}
                    >
                      Send reply
                    </button>
                  </div>
                  <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                    Reply will be sent to {selectedTicket.customerEmail}
                  </p>
                </div>
              </div>
            ) : (
              <div 
                className="rounded-xl p-12 flex flex-col items-center justify-center"
                style={{ 
                  background: 'var(--surface-raised)', 
                  border: '1px solid var(--border-subtle)',
                  minHeight: '400px',
                }}
              >
                <svg 
                  className="w-16 h-16 mb-4" 
                  style={{ color: 'var(--text-muted)' }}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                <p className="font-600" style={{ color: 'var(--text-secondary)' }}>
                  Select a ticket to view details
                </p>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  Click on any ticket from the list to see the full conversation
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create job modal */}
      {showCreateJob && selectedTicket && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setShowCreateJob(false)}
        >
          <div 
            className="w-full max-w-md rounded-xl p-6"
            style={{ background: 'var(--surface-raised)' }}
            onClick={e => e.stopPropagation()}
          >
            <h3 className="font-display text-lg font-600 mb-4" style={{ color: 'var(--text-primary)' }}>
              Create job from ticket
            </h3>
            <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
              This will create a new T&M job linked to ticket <strong>{selectedTicket.ticketNumber}</strong>.
              The customer ({selectedTicket.customerEmail}) will be notified that work has been scheduled.
            </p>
            <div 
              className="rounded-lg p-4 mb-6"
              style={{ background: 'var(--neutral-50)', border: '1px solid var(--border-subtle)' }}
            >
              <p className="text-sm font-600 mb-1" style={{ color: 'var(--text-primary)' }}>
                {selectedTicket.subject}
              </p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {selectedTicket.customerName} · {selectedTicket.customerEmail}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCreateJob(false)}
                className="flex-1 py-3 rounded-lg font-600 text-sm transition-colors"
                style={{ background: 'var(--neutral-100)', color: 'var(--text-primary)' }}
              >
                Cancel
              </button>
              <button
                onClick={handleCreateJob}
                className="flex-1 py-3 rounded-lg font-600 text-sm text-white transition-colors"
                style={{ background: 'var(--orange-500)' }}
              >
                Create T&M job
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
