'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import {
  mockHelpDeskTickets,
  HelpDeskTicket,
  TicketAttachment,
  getTicketStatusLabel,
  mockEmployees,
  fieldTechs,
  getEmployeeName,
} from '@/lib/mockData';
import DashboardHeader from '@/components/DashboardHeader';

type TicketStatus = HelpDeskTicket['status'];

const STATUS_ORDER: TicketStatus[] = ['new', 'in_progress', 'waiting_customer', 'resolved'];

const STATUS_CONFIG: Record<TicketStatus, { 
  label: string; 
  color: string; 
  bgColor: string; 
  accentColor: string;
  description: string;
}> = {
  new: { 
    label: 'New', 
    color: 'var(--orange-700)', 
    bgColor: 'var(--orange-100)', 
    accentColor: 'var(--orange-500)',
    description: 'Unassigned tickets needing action'
  },
  in_progress: { 
    label: 'In Progress', 
    color: 'var(--navy-700)', 
    bgColor: 'var(--navy-100)', 
    accentColor: 'var(--navy-500)',
    description: 'Assigned and being worked on'
  },
  waiting_customer: { 
    label: 'Awaiting Reply', 
    color: '#92400e', 
    bgColor: '#fef3c7', 
    accentColor: '#f59e0b',
    description: 'Waiting on customer response'
  },
  resolved: { 
    label: 'Resolved', 
    color: 'var(--success)', 
    bgColor: 'var(--success-light)', 
    accentColor: 'var(--success)',
    description: 'Completed, pending billing'
  },
  closed: { 
    label: 'Closed', 
    color: 'var(--text-muted)', 
    bgColor: 'var(--neutral-200)', 
    accentColor: 'var(--neutral-400)',
    description: 'Archived'
  },
};

export default function HelpDeskPage() {
  const [tickets, setTickets] = useState<HelpDeskTicket[]>(mockHelpDeskTickets);
  const [selectedTicket, setSelectedTicket] = useState<HelpDeskTicket | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | TicketStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [replyText, setReplyText] = useState('');
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedTechId, setSelectedTechId] = useState<string>('');

  // Group tickets by status
  const groupedTickets = useMemo(() => {
    let filtered = tickets.filter(t => t.status !== 'closed');
    
    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(t => t.status === statusFilter);
    }
    
    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(t => 
        t.ticketNumber.toLowerCase().includes(query) ||
        t.subject.toLowerCase().includes(query) ||
        (t.customerName?.toLowerCase().includes(query)) ||
        t.customerEmail.toLowerCase().includes(query)
      );
    }

    // Group by status
    const groups: Record<TicketStatus, HelpDeskTicket[]> = {
      new: [],
      in_progress: [],
      waiting_customer: [],
      resolved: [],
      closed: [],
    };

    filtered.forEach(ticket => {
      groups[ticket.status].push(ticket);
    });

    // Sort each group by date (newest first for new, oldest first for others)
    groups.new.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    groups.in_progress.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    groups.waiting_customer.sort((a, b) => new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime());
    groups.resolved.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

    return groups;
  }, [tickets, statusFilter, searchQuery]);

  // Count badges
  const statusCounts = useMemo(() => ({
    new: tickets.filter(t => t.status === 'new').length,
    in_progress: tickets.filter(t => t.status === 'in_progress').length,
    waiting_customer: tickets.filter(t => t.status === 'waiting_customer').length,
    resolved: tickets.filter(t => t.status === 'resolved').length,
    total: tickets.filter(t => t.status !== 'closed').length,
  }), [tickets]);

  const getWaitingDuration = (dateStr: string) => {
    const now = new Date();
    const then = new Date(dateStr);
    const hours = Math.floor((now.getTime() - then.getTime()) / (1000 * 60 * 60));
    if (hours < 24) return `${hours}h`;
    const days = Math.floor(hours / 24);
    return `${days}d`;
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

  const formatShortDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 24) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const handleSendReply = () => {
    if (!selectedTicket || !replyText.trim()) return;

    const newMessage = {
      id: `c${Date.now()}`,
      from: 'team' as const,
      senderName: 'Rich Frampton',
      message: replyText,
      timestamp: new Date().toISOString(),
    };

    const updatedTicket = {
      ...selectedTicket,
      correspondence: [...selectedTicket.correspondence, newMessage],
      status: selectedTicket.status === 'waiting_customer' ? 'in_progress' as const : selectedTicket.status,
      updatedAt: new Date().toISOString(),
    };

    setTickets(prev => prev.map(t => t.id === selectedTicket.id ? updatedTicket : t));
    setSelectedTicket(updatedTicket);

    toast.success('Reply sent', {
      description: `Email sent to ${selectedTicket.customerEmail}`,
    });
    setReplyText('');
  };

  const handleAssignAndCreateJob = () => {
    if (!selectedTicket || !selectedTechId) return;
    
    const jobNumber = selectedTicket.ticketNumber;
    const techName = getEmployeeName(selectedTechId);
    
    const updatedTicket = {
      ...selectedTicket,
      assignedTo: selectedTechId,
      linkedJobId: `j-${selectedTicket.ticketNumber.toLowerCase().replace('-', '')}`,
      status: 'in_progress' as const,
      updatedAt: new Date().toISOString(),
      correspondence: [
        ...selectedTicket.correspondence,
        {
          id: `c${Date.now()}`,
          from: 'team' as const,
          senderName: 'Rich Frampton',
          message: `Job assigned to ${techName}. We'll be in touch shortly to schedule the service visit.`,
          timestamp: new Date().toISOString(),
        },
      ],
    };

    setTickets(prev => prev.map(t => t.id === selectedTicket.id ? updatedTicket : t));
    setSelectedTicket(updatedTicket);

    toast.success('Job created and assigned', {
      description: `${jobNumber} assigned to ${techName}`,
    });
    setShowAssignModal(false);
    setSelectedTechId('');
  };

  const handleUpdateStatus = (status: TicketStatus) => {
    if (!selectedTicket) return;

    const updatedTicket = {
      ...selectedTicket,
      status,
      updatedAt: new Date().toISOString(),
    };

    setTickets(prev => prev.map(t => t.id === selectedTicket.id ? updatedTicket : t));
    setSelectedTicket(updatedTicket);

    toast.success('Status updated', {
      description: `Ticket marked as ${STATUS_CONFIG[status].label}`,
    });
  };

  const handleReassign = (techId: string) => {
    if (!selectedTicket) return;

    const updatedTicket = {
      ...selectedTicket,
      assignedTo: techId,
      updatedAt: new Date().toISOString(),
    };

    setTickets(prev => prev.map(t => t.id === selectedTicket.id ? updatedTicket : t));
    setSelectedTicket(updatedTicket);

    toast.success('Technician reassigned', {
      description: `Now assigned to ${getEmployeeName(techId)}`,
    });
  };

  const handleMarkUrgent = () => {
    if (!selectedTicket) return;

    const updatedTicket = {
      ...selectedTicket,
      urgency: selectedTicket.urgency === 'urgent' ? 'normal' as const : 'urgent' as const,
      updatedAt: new Date().toISOString(),
    };

    setTickets(prev => prev.map(t => t.id === selectedTicket.id ? updatedTicket : t));
    setSelectedTicket(updatedTicket);

    toast.success(updatedTicket.urgency === 'urgent' ? 'Marked as urgent' : 'Urgency removed');
  };

  // Ticket card component
  const TicketCard = ({ ticket }: { ticket: HelpDeskTicket }) => {
    const config = STATUS_CONFIG[ticket.status];
    const isSelected = selectedTicket?.id === ticket.id;
    const isNew = ticket.status === 'new';
    const isUrgent = ticket.urgency === 'urgent';

    return (
      <button
        onClick={() => setSelectedTicket(ticket)}
        className="w-full text-left p-4 transition-all group"
        style={{
          background: isSelected ? 'var(--orange-50)' : isNew ? 'rgba(255, 237, 213, 0.5)' : 'transparent',
          borderLeft: isSelected ? `4px solid var(--orange-500)` : isNew ? `4px solid ${config.accentColor}` : '4px solid transparent',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 min-w-0 flex-wrap">
            <span 
              className="text-xs font-700 shrink-0"
              style={{ color: isNew ? config.accentColor : 'var(--text-muted)' }}
            >
              {ticket.ticketNumber}
            </span>
            {isUrgent && (
              <span 
                className="px-1.5 py-0.5 rounded text-[10px] font-700 uppercase tracking-wide shrink-0"
                style={{ background: 'var(--error-light)', color: 'var(--error)' }}
              >
                Urgent
              </span>
            )}
            {ticket.autoJobCreated && (
              <span 
                className="px-1.5 py-0.5 rounded text-[10px] font-600 shrink-0 flex items-center gap-1"
                style={{ background: 'var(--success-light)', color: 'var(--success)' }}
              >
                <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Auto-job
              </span>
            )}
          </div>
          {ticket.status === 'waiting_customer' && (
            <span 
              className="text-xs font-500 shrink-0"
              style={{ color: '#92400e' }}
            >
              {getWaitingDuration(ticket.updatedAt)} waiting
            </span>
          )}
        </div>
        
        <p 
          className="font-600 text-sm mb-2 line-clamp-2"
          style={{ color: isNew ? 'var(--text-primary)' : 'var(--text-secondary)' }}
        >
          {ticket.subject}
        </p>
        
        <div className="flex items-center justify-between text-xs">
          <span style={{ color: 'var(--text-muted)' }}>
            {ticket.customerName || ticket.customerEmail.split('@')[0]}
          </span>
          <div className="flex items-center gap-2">
            {ticket.assignedTo && (
              <span 
                className="px-2 py-0.5 rounded-full font-500"
                style={{ background: 'var(--navy-100)', color: 'var(--navy-700)' }}
              >
                {getEmployeeName(ticket.assignedTo).split(' ')[0]}
              </span>
            )}
            <span style={{ color: 'var(--text-muted)' }}>
              {formatShortDate(ticket.createdAt)}
            </span>
          </div>
        </div>
      </button>
    );
  };

  // Status group header
  const StatusGroupHeader = ({ status, count }: { status: TicketStatus; count: number }) => {
    if (count === 0) return null;
    const config = STATUS_CONFIG[status];
    
    return (
      <div 
        className="px-4 py-2 flex items-center justify-between sticky top-0 z-10"
        style={{ 
          background: config.bgColor,
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="w-2 h-2 rounded-full"
            style={{ background: config.accentColor }}
          />
          <span className="text-sm font-700" style={{ color: config.color }}>
            {config.label}
          </span>
        </div>
        <span 
          className="text-xs font-600 px-2 py-0.5 rounded-full"
          style={{ background: config.accentColor, color: 'white' }}
        >
          {count}
        </span>
      </div>
    );
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface-base)' }}>
      <DashboardHeader />

      <div className="max-w-7xl mx-auto px-8 py-4">
        {/* Page header with search and filters */}
        <div className="flex items-start justify-between mb-4 gap-4">
          <div>
            <h1 className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
              Help desk
            </h1>
            <div className="flex items-center gap-4 mt-1">
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--orange-600)' }}>{statusCounts.new}</strong> new
              </span>
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                <strong>{statusCounts.in_progress}</strong> in progress
              </span>
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                <strong>{statusCounts.waiting_customer}</strong> awaiting
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <svg 
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" 
                style={{ color: 'var(--text-muted)' }}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search tickets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-lg text-sm w-64"
                style={{
                  background: 'var(--surface-raised)',
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
            
            {/* Filter tabs */}
            <div className="flex rounded-lg overflow-hidden" style={{ border: '1px solid var(--border-default)' }}>
              {(['all', 'new', 'in_progress', 'waiting_customer'] as const).map((f, i, arr) => (
                <button
                  key={f}
                  onClick={() => setStatusFilter(f)}
                  className="px-3 py-2 text-sm font-500 transition-colors whitespace-nowrap"
                  style={{
                    background: statusFilter === f ? 'var(--orange-500)' : 'var(--surface-raised)',
                    color: statusFilter === f ? 'white' : 'var(--text-secondary)',
                    borderRight: i < arr.length - 1 ? '1px solid var(--border-default)' : 'none',
                  }}
                >
                  {f === 'all' ? 'All' : f === 'in_progress' ? 'Active' : f === 'waiting_customer' ? 'Awaiting' : 'New'}
                  {f !== 'all' && (
                    <span 
                      className="ml-1.5 px-1.5 py-0.5 rounded text-xs font-600"
                      style={{ 
                        background: statusFilter === f ? 'rgba(255,255,255,0.2)' : 'var(--neutral-200)',
                      }}
                    >
                      {f === 'new' ? statusCounts.new : f === 'in_progress' ? statusCounts.in_progress : statusCounts.waiting_customer}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-3 gap-6" style={{ height: 'calc(100vh - 180px)' }}>
          {/* Ticket list with grouped sections */}
          <div 
            className="col-span-1 rounded-xl overflow-hidden flex flex-col"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <div className="flex-1 overflow-y-auto">
              {STATUS_ORDER.map(status => {
                const ticketsInGroup = groupedTickets[status];
                if (ticketsInGroup.length === 0 && statusFilter !== 'all' && statusFilter !== status) return null;
                
                return (
                  <div key={status}>
                    {(statusFilter === 'all' || statusFilter === status) && (
                      <StatusGroupHeader status={status} count={ticketsInGroup.length} />
                    )}
                    {ticketsInGroup.map(ticket => (
                      <TicketCard key={ticket.id} ticket={ticket} />
                    ))}
                  </div>
                );
              })}
              
              {Object.values(groupedTickets).every(g => g.length === 0) && (
                <div className="p-8 text-center">
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    No tickets found
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Ticket detail */}
          <div className="col-span-2 flex flex-col min-h-0">
            {selectedTicket ? (
              <div 
                className="rounded-xl overflow-hidden flex flex-col flex-1 min-h-0"
                style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
              >
                {/* Ticket header */}
                <div 
                  className="px-6 py-4 flex-shrink-0"
                  style={{ borderBottom: '1px solid var(--border-subtle)' }}
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span 
                          className="text-sm font-700"
                          style={{ color: STATUS_CONFIG[selectedTicket.status].accentColor }}
                        >
                          {selectedTicket.ticketNumber}
                        </span>
                        <span 
                          className="px-2 py-0.5 rounded text-xs font-600"
                          style={{ 
                            background: STATUS_CONFIG[selectedTicket.status].bgColor, 
                            color: STATUS_CONFIG[selectedTicket.status].color 
                          }}
                        >
                          {STATUS_CONFIG[selectedTicket.status].label}
                        </span>
                        {selectedTicket.autoJobCreated && (
                          <span 
                            className="px-2 py-0.5 rounded text-xs font-600 flex items-center gap-1"
                            style={{ background: 'var(--success-light)', color: 'var(--success)' }}
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            Auto-created job
                          </span>
                        )}
                        {selectedTicket.urgency === 'urgent' && (
                          <span 
                            className="px-2 py-0.5 rounded text-xs font-700 uppercase"
                            style={{ background: 'var(--error-light)', color: 'var(--error)' }}
                          >
                            Urgent
                          </span>
                        )}
                      </div>
                      <h2 className="font-display text-lg font-600" style={{ color: 'var(--text-primary)' }}>
                        {selectedTicket.subject}
                      </h2>
                    </div>
                  </div>

                  {/* Customer info row */}
                  <div className="flex items-center gap-3 text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
                    <span>
                      <strong>{selectedTicket.customerName || 'Unknown'}</strong>
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>•</span>
                    <a 
                      href={`mailto:${selectedTicket.customerEmail}`}
                      className="hover:underline"
                      style={{ color: 'var(--orange-600)' }}
                    >
                      {selectedTicket.customerEmail}
                    </a>
                    <span style={{ color: 'var(--text-muted)' }}>•</span>
                    <span>Opened {formatDate(selectedTicket.createdAt)}</span>
                  </div>

                  {/* Action bar - contextual based on status */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {selectedTicket.status === 'new' && (
                      <>
                        <button
                          onClick={() => setShowAssignModal(true)}
                          className="px-4 py-2 rounded-lg text-sm font-600 text-white transition-colors"
                          style={{ background: 'var(--orange-500)' }}
                        >
                          Assign & Create Job
                        </button>
                        <button
                          onClick={handleMarkUrgent}
                          className="px-3 py-2 rounded-lg text-sm font-500 transition-colors"
                          style={{ 
                            background: selectedTicket.urgency === 'urgent' ? 'var(--error-light)' : 'var(--neutral-100)',
                            color: selectedTicket.urgency === 'urgent' ? 'var(--error)' : 'var(--text-primary)',
                          }}
                        >
                          {selectedTicket.urgency === 'urgent' ? 'Remove Urgent' : 'Mark Urgent'}
                        </button>
                      </>
                    )}
                    
                    {selectedTicket.status === 'in_progress' && (
                      <>
                        <button
                          onClick={() => handleUpdateStatus('resolved')}
                          className="px-4 py-2 rounded-lg text-sm font-600 text-white transition-colors"
                          style={{ background: 'var(--success)' }}
                        >
                          Mark Complete
                        </button>
                        <select
                          value={selectedTicket.assignedTo || ''}
                          onChange={(e) => handleReassign(e.target.value)}
                          className="px-3 py-2 rounded-lg text-sm font-500"
                          style={{
                            background: 'var(--neutral-100)',
                            border: '1px solid var(--border-default)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          <option value="" disabled>Reassign to...</option>
                          {fieldTechs.map(tech => (
                            <option key={tech.id} value={tech.id}>{tech.name}</option>
                          ))}
                        </select>
                        <button
                          onClick={() => handleUpdateStatus('waiting_customer')}
                          className="px-3 py-2 rounded-lg text-sm font-500 transition-colors"
                          style={{ background: 'var(--neutral-100)', color: 'var(--text-primary)' }}
                        >
                          Awaiting Reply
                        </button>
                      </>
                    )}
                    
                    {selectedTicket.status === 'waiting_customer' && (
                      <>
                        <div 
                          className="px-3 py-2 rounded-lg text-sm flex items-center gap-2"
                          style={{ background: '#fef3c7', color: '#92400e' }}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Waiting {getWaitingDuration(selectedTicket.updatedAt)} for customer response
                        </div>
                        <button
                          onClick={() => handleUpdateStatus('in_progress')}
                          className="px-3 py-2 rounded-lg text-sm font-500 transition-colors"
                          style={{ background: 'var(--neutral-100)', color: 'var(--text-primary)' }}
                        >
                          Resume Work
                        </button>
                      </>
                    )}
                    
                    {selectedTicket.status === 'resolved' && (
                      <>
                        <button
                          onClick={() => handleUpdateStatus('closed')}
                          className="px-4 py-2 rounded-lg text-sm font-600 transition-colors"
                          style={{ background: 'var(--neutral-100)', color: 'var(--text-primary)' }}
                        >
                          Archive
                        </button>
                        <button
                          onClick={() => handleUpdateStatus('in_progress')}
                          className="px-3 py-2 rounded-lg text-sm font-500 transition-colors"
                          style={{ background: 'var(--neutral-100)', color: 'var(--text-primary)' }}
                        >
                          Reopen
                        </button>
                      </>
                    )}
                  </div>

                  {/* Linked job card */}
                  {selectedTicket.linkedJobId && (
                    <div 
                      className="mt-4 p-3 rounded-lg flex items-center justify-between"
                      style={{ background: 'var(--navy-50)', border: '1px solid var(--navy-200)' }}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ background: 'var(--navy-100)' }}
                        >
                          <svg className="w-4 h-4" style={{ color: 'var(--navy-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                          </svg>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-600" style={{ color: 'var(--navy-700)' }}>
                              Job {selectedTicket.autoJobNumber || `#${selectedTicket.ticketNumber}`}
                            </p>
                            {selectedTicket.autoJobCreated && (
                              <span 
                                className="px-1.5 py-0.5 rounded text-[10px] font-600"
                                style={{ background: 'var(--success-light)', color: 'var(--success)' }}
                              >
                                Auto-created
                              </span>
                            )}
                          </div>
                          <p className="text-xs" style={{ color: 'var(--navy-600)' }}>
                            T&M • {selectedTicket.status === 'resolved' ? 'Complete' : selectedTicket.assignedTo ? 'In Progress' : 'Ready for assignment'} • {selectedTicket.assignedTo ? `Assigned to ${getEmployeeName(selectedTicket.assignedTo)}` : 'Awaiting technician'}
                          </p>
                        </div>
                      </div>
                      <Link
                        href="/dashboard"
                        className="text-xs font-600 px-3 py-1.5 rounded-lg transition-colors"
                        style={{ background: 'var(--navy-100)', color: 'var(--navy-700)' }}
                      >
                        View Job
                      </Link>
                    </div>
                  )}
                  
                  {/* Email confirmation sent indicator */}
                  {selectedTicket.emailConfirmationSent && (
                    <div 
                      className="mt-3 p-2 rounded-lg flex items-center gap-2"
                      style={{ background: 'var(--success-light)' }}
                    >
                      <svg className="w-4 h-4" style={{ color: 'var(--success)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="text-xs font-500" style={{ color: 'var(--success)' }}>
                        Confirmation email sent to {selectedTicket.customerEmail}
                      </span>
                    </div>
                  )}

                  {/* Attachments */}
                  {selectedTicket.attachments && selectedTicket.attachments.length > 0 && (
                    <div className="mt-4">
                      <p className="text-xs font-600 mb-2" style={{ color: 'var(--text-muted)' }}>
                        ATTACHMENTS
                      </p>
                      <div className="flex gap-2 flex-wrap">
                        {selectedTicket.attachments.map(att => (
                          <a
                            key={att.id}
                            href={att.url}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors hover:opacity-80"
                            style={{ background: 'var(--neutral-100)', color: 'var(--text-primary)' }}
                          >
                            {att.type === 'pdf' ? (
                              <svg className="w-4 h-4" style={{ color: 'var(--error)' }} fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                              </svg>
                            ) : (
                              <svg className="w-4 h-4" style={{ color: 'var(--navy-500)' }} fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                              </svg>
                            )}
                            <span className="font-500">{att.name}</span>
                            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{att.size}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Conversation thread */}
                <div className="flex-1 overflow-y-auto px-6 py-4" style={{ background: 'var(--neutral-50)' }}>
                  <div className="space-y-4 max-w-2xl mx-auto">
                    {selectedTicket.correspondence.map((msg) => {
                      const isTeam = msg.from === 'team';
                      
                      return (
                        <div
                          key={msg.id}
                          className={`flex ${isTeam ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className="max-w-[85%] rounded-2xl px-4 py-3"
                            style={{
                              background: isTeam ? 'var(--navy-600)' : 'var(--surface-raised)',
                              border: isTeam ? 'none' : '1px solid var(--border-subtle)',
                              borderBottomRightRadius: isTeam ? '4px' : '16px',
                              borderBottomLeftRadius: isTeam ? '16px' : '4px',
                            }}
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <span 
                                className="text-xs font-600"
                                style={{ color: isTeam ? 'rgba(255,255,255,0.9)' : 'var(--text-primary)' }}
                              >
                                {msg.senderName}
                              </span>
                              <span 
                                className="text-xs"
                                style={{ color: isTeam ? 'rgba(255,255,255,0.6)' : 'var(--text-muted)' }}
                              >
                                {formatDate(msg.timestamp)}
                              </span>
                            </div>
                            <p 
                              className="text-sm leading-relaxed"
                              style={{ color: isTeam ? 'white' : 'var(--text-secondary)' }}
                            >
                              {msg.message}
                            </p>
                            {msg.attachments && msg.attachments.length > 0 && (
                              <div className="mt-2 flex gap-2 flex-wrap">
                                {msg.attachments.map(att => (
                                  <span
                                    key={att.id}
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs"
                                    style={{ 
                                      background: isTeam ? 'rgba(255,255,255,0.15)' : 'var(--neutral-100)',
                                      color: isTeam ? 'white' : 'var(--text-secondary)',
                                    }}
                                  >
                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                      <path fillRule="evenodd" d="M8 4a3 3 0 00-3 3v4a5 5 0 0010 0V7a1 1 0 112 0v4a7 7 0 11-14 0V7a5 5 0 0110 0v4a3 3 0 11-6 0V7a1 1 0 012 0v4a1 1 0 102 0V7a3 3 0 00-3-3z" clipRule="evenodd" />
                                    </svg>
                                    {att.name}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Reply composer */}
                <div 
                  className="px-6 py-4 flex-shrink-0"
                  style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--surface-raised)' }}
                >
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Type your reply..."
                        rows={2}
                        className="w-full px-4 py-3 rounded-xl text-sm resize-none"
                        style={{
                          background: 'var(--neutral-100)',
                          border: '1px solid var(--border-default)',
                          color: 'var(--text-primary)',
                        }}
                      />
                      <p className="text-xs mt-1.5" style={{ color: 'var(--text-muted)' }}>
                        Reply will be emailed to {selectedTicket.customerEmail}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={handleSendReply}
                        disabled={!replyText.trim()}
                        className="px-5 py-3 rounded-xl font-600 text-sm text-white transition-colors"
                        style={{
                          background: replyText.trim() ? 'var(--orange-500)' : 'var(--neutral-300)',
                          cursor: replyText.trim() ? 'pointer' : 'not-allowed',
                        }}
                      >
                        Send
                      </button>
                      <button
                        className="p-2 rounded-lg transition-colors"
                        style={{ background: 'var(--neutral-100)', color: 'var(--text-muted)' }}
                        title="Attach file"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div 
                className="rounded-xl p-12 flex flex-col items-center justify-center flex-1"
                style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
              >
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: 'var(--orange-100)' }}
                >
                  <svg 
                    className="w-8 h-8" 
                    style={{ color: 'var(--orange-500)' }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <p className="font-600 mb-1" style={{ color: 'var(--text-primary)' }}>
                  Select a ticket
                </p>
                <p className="text-sm text-center" style={{ color: 'var(--text-muted)' }}>
                  Choose a ticket from the list to view<br />the conversation and take action
                </p>
                {statusCounts.new > 0 && (
                  <div 
                    className="mt-4 px-4 py-2 rounded-lg flex items-center gap-2"
                    style={{ background: 'var(--orange-100)' }}
                  >
                    <div className="w-2 h-2 rounded-full" style={{ background: 'var(--orange-500)' }} />
                    <span className="text-sm font-600" style={{ color: 'var(--orange-700)' }}>
                      {statusCounts.new} new ticket{statusCounts.new !== 1 ? 's' : ''} need{statusCounts.new === 1 ? 's' : ''} attention
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Assign & Create Job Modal */}
      {showAssignModal && selectedTicket && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setShowAssignModal(false)}
        >
          <div 
            className="w-full max-w-md rounded-2xl p-6"
            style={{ background: 'var(--surface-raised)' }}
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--orange-100)' }}
              >
                <svg className="w-5 h-5" style={{ color: 'var(--orange-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-lg font-600" style={{ color: 'var(--text-primary)' }}>
                  Assign & Create Job
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  {selectedTicket.ticketNumber}
                </p>
              </div>
            </div>

            <div 
              className="rounded-xl p-4 mb-4"
              style={{ background: 'var(--neutral-50)', border: '1px solid var(--border-subtle)' }}
            >
              <p className="text-sm font-600 mb-1" style={{ color: 'var(--text-primary)' }}>
                {selectedTicket.subject}
              </p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {selectedTicket.customerName} · {selectedTicket.customerEmail}
              </p>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-600 mb-2" style={{ color: 'var(--text-primary)' }}>
                Assign to Technician
              </label>
              <select
                value={selectedTechId}
                onChange={(e) => setSelectedTechId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm"
                style={{
                  background: 'var(--surface-raised)',
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-primary)',
                }}
              >
                <option value="">Select a technician...</option>
                {fieldTechs.map(tech => (
                  <option key={tech.id} value={tech.id}>{tech.name}</option>
                ))}
              </select>
            </div>

            <div 
              className="rounded-xl p-3 mb-6 flex items-start gap-3"
              style={{ background: 'var(--navy-50)', border: '1px solid var(--navy-200)' }}
            >
              <svg className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--navy-500)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="text-sm" style={{ color: 'var(--navy-700)' }}>
                <p className="font-600 mb-0.5">This will:</p>
                <ul className="space-y-1">
                  <li>• Create a new T&M job linked to this ticket</li>
                  <li>• Assign the job to the selected technician</li>
                  <li>• Email the customer confirming the assignment</li>
                </ul>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowAssignModal(false);
                  setSelectedTechId('');
                }}
                className="flex-1 py-3 rounded-xl font-600 text-sm transition-colors"
                style={{ background: 'var(--neutral-100)', color: 'var(--text-primary)' }}
              >
                Cancel
              </button>
              <button
                onClick={handleAssignAndCreateJob}
                disabled={!selectedTechId}
                className="flex-1 py-3 rounded-xl font-600 text-sm text-white transition-colors"
                style={{ 
                  background: selectedTechId ? 'var(--orange-500)' : 'var(--neutral-300)',
                  cursor: selectedTechId ? 'pointer' : 'not-allowed',
                }}
              >
                Create Job
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
