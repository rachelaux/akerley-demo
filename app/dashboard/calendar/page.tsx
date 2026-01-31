'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { mockJobs, mockEmployees } from '@/lib/mockData';

interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: 'vacation' | 'project' | 'reminder';
  employeeId?: string;
  jobId?: string;
  status?: 'pending' | 'approved' | 'rejected';
}

// Mock calendar events
const initialEvents: CalendarEvent[] = [
  { id: 'ev1', title: 'Chester County Hospital', date: '2026-01-29', type: 'project', jobId: 'j1' },
  { id: 'ev2', title: 'Chester County Hospital', date: '2026-01-30', type: 'project', jobId: 'j1' },
  { id: 'ev3', title: 'Main Street Medical', date: '2026-01-30', type: 'project', jobId: 'j2' },
  { id: 'ev4', title: 'John Smith - Vacation', date: '2026-02-03', type: 'vacation', employeeId: 'e4', status: 'pending' },
  { id: 'ev5', title: 'John Smith - Vacation', date: '2026-02-04', type: 'vacation', employeeId: 'e4', status: 'pending' },
  { id: 'ev6', title: 'Van #1 Inspection Due', date: '2026-02-05', type: 'reminder' },
  { id: 'ev7', title: 'Downingtown Schools', date: '2026-02-10', type: 'project', jobId: 'j5' },
  { id: 'ev8', title: 'Downingtown Schools', date: '2026-02-11', type: 'project', jobId: 'j5' },
  { id: 'ev9', title: 'Downingtown Schools', date: '2026-02-12', type: 'project', jobId: 'j5' },
  { id: 'ev10', title: 'Meter Certification Expires', date: '2026-02-15', type: 'reminder' },
];

type ViewMode = 'month' | 'week';
type FilterType = 'all' | 'vacations' | 'projects' | 'reminders';

export default function CalendarPage() {
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 29)); // Jan 29, 2026
  const [filter, setFilter] = useState<FilterType>('all');
  const [showVacationModal, setShowVacationModal] = useState(false);
  const [vacationForm, setVacationForm] = useState({ startDate: '', endDate: '', notes: '' });

  // Get calendar grid
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startPadding = firstDay.getDay();
    const days: (Date | null)[] = [];
    
    // Add padding for days before month starts
    for (let i = 0; i < startPadding; i++) {
      days.push(null);
    }
    
    // Add days of month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }
    
    return days;
  };

  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const getEventsForDate = (date: Date) => {
    const dateStr = formatDate(date);
    return events.filter(e => {
      if (filter !== 'all' && e.type !== filter.slice(0, -1)) return false; // remove 's' from filter
      return e.date === dateStr;
    });
  };

  const filteredEvents = filter === 'all' 
    ? events 
    : events.filter(e => e.type === filter.slice(0, -1));

  const pendingVacations = events.filter(e => e.type === 'vacation' && e.status === 'pending');

  const handleApproveVacation = (eventIds: string[]) => {
    setEvents(events.map(e => 
      eventIds.includes(e.id) ? { ...e, status: 'approved' as const } : e
    ));
    toast.success('Vacation approved', { description: 'Employee has been notified.' });
  };

  const handleRejectVacation = (eventIds: string[]) => {
    setEvents(events.map(e => 
      eventIds.includes(e.id) ? { ...e, status: 'rejected' as const } : e
    ));
    toast.error('Vacation rejected', { description: 'Employee has been notified.' });
  };

  const handleRequestVacation = () => {
    if (!vacationForm.startDate || !vacationForm.endDate) return;
    
    const start = new Date(vacationForm.startDate);
    const end = new Date(vacationForm.endDate);
    const newEvents: CalendarEvent[] = [];
    
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      newEvents.push({
        id: `ev${Date.now()}-${d.getDate()}`,
        title: 'Your Vacation',
        date: formatDate(new Date(d)),
        type: 'vacation',
        employeeId: 'e4', // Mock current user
        status: 'pending',
      });
    }
    
    setEvents([...events, ...newEvents]);
    setShowVacationModal(false);
    setVacationForm({ startDate: '', endDate: '', notes: '' });
    toast.success('Vacation request submitted', { description: 'Waiting for approval from Bruce.' });
  };

  const days = getDaysInMonth(currentDate);
  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const getEventColor = (type: string, status?: string) => {
    if (type === 'vacation') {
      if (status === 'approved') return { bg: 'var(--success-light)', color: 'var(--success)' };
      if (status === 'rejected') return { bg: 'var(--error-light)', color: 'var(--error)' };
      return { bg: 'var(--warning-light)', color: 'var(--warning)' };
    }
    if (type === 'project') return { bg: 'var(--navy-100)', color: 'var(--navy-700)' };
    if (type === 'reminder') return { bg: 'var(--orange-100)', color: 'var(--orange-700)' };
    return { bg: 'var(--neutral-100)', color: 'var(--neutral-700)' };
  };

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
              Calendar
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Projects, vacations, and reminders
            </p>
          </div>
          <button
            onClick={() => setShowVacationModal(true)}
            className="inline-flex items-center px-4 py-2 rounded-lg font-600 text-white transition-all"
            style={{ background: 'var(--orange-500)' }}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Request vacation
          </button>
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
            className="text-sm font-500 pb-3 -mb-3 transition-colors"
            style={{ color: 'var(--text-secondary)' }}
          >
            Approvals
          </Link>
          <Link
            href="/dashboard/calendar"
            className="text-sm font-600 pb-3 -mb-3 transition-colors"
            style={{ color: 'var(--orange-500)', borderBottom: '2px solid var(--orange-500)' }}
          >
            Calendar
          </Link>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main calendar */}
          <div className="lg:col-span-3">
            <div 
              className="rounded-xl overflow-hidden"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              {/* Calendar header */}
              <div 
                className="px-6 py-4 flex items-center justify-between"
                style={{ borderBottom: '1px solid var(--border-subtle)' }}
              >
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}
                    className="p-2 rounded-lg transition-colors"
                    style={{ background: 'var(--neutral-100)' }}
                  >
                    <svg className="w-5 h-5" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <h2 className="font-display text-lg font-600" style={{ color: 'var(--text-primary)' }}>
                    {monthName}
                  </h2>
                  <button
                    onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}
                    className="p-2 rounded-lg transition-colors"
                    style={{ background: 'var(--neutral-100)' }}
                  >
                    <svg className="w-5 h-5" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  {(['all', 'projects', 'vacations', 'reminders'] as FilterType[]).map(f => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className="px-3 py-1.5 rounded-lg text-sm font-500 transition-colors"
                      style={{ 
                        background: filter === f ? 'var(--orange-100)' : 'var(--neutral-100)',
                        color: filter === f ? 'var(--orange-700)' : 'var(--text-muted)'
                      }}
                    >
                      {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Days of week header */}
              <div className="grid grid-cols-7" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div 
                    key={day} 
                    className="py-3 text-center text-xs font-600"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar grid */}
              <div className="grid grid-cols-7">
                {days.map((day, i) => {
                  const dayEvents = day ? getEventsForDate(day) : [];
                  const isToday = day && formatDate(day) === formatDate(new Date(2026, 0, 29));
                  
                  return (
                    <div 
                      key={i}
                      className="min-h-[100px] p-2"
                      style={{ 
                        borderBottom: '1px solid var(--border-subtle)',
                        borderRight: (i + 1) % 7 !== 0 ? '1px solid var(--border-subtle)' : 'none',
                        background: day ? (isToday ? 'var(--orange-50)' : 'transparent') : 'var(--neutral-50)'
                      }}
                    >
                      {day && (
                        <>
                          <p 
                            className={`text-sm font-500 mb-1 ${isToday ? 'font-700' : ''}`}
                            style={{ color: isToday ? 'var(--orange-600)' : 'var(--text-primary)' }}
                          >
                            {day.getDate()}
                          </p>
                          <div className="space-y-1">
                            {dayEvents.slice(0, 3).map(event => {
                              const colors = getEventColor(event.type, event.status);
                              return (
                                <div
                                  key={event.id}
                                  className="px-2 py-1 rounded text-xs font-500 truncate"
                                  style={{ background: colors.bg, color: colors.color }}
                                  title={event.title}
                                >
                                  {event.title}
                                </div>
                              );
                            })}
                            {dayEvents.length > 3 && (
                              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                                +{dayEvents.length - 3} more
                              </p>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pending approvals */}
            {pendingVacations.length > 0 && (
              <div 
                className="p-4 rounded-xl"
                style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
              >
                <h3 className="font-600 mb-3" style={{ color: 'var(--text-primary)' }}>
                  Pending vacation requests
                </h3>
                {/* Group by employee */}
                {Object.entries(
                  pendingVacations.reduce((acc, v) => {
                    const key = v.employeeId || 'unknown';
                    if (!acc[key]) acc[key] = [];
                    acc[key].push(v);
                    return acc;
                  }, {} as Record<string, CalendarEvent[]>)
                ).map(([empId, vacations]) => {
                  const emp = mockEmployees.find(e => e.id === empId);
                  const dates = vacations.map(v => v.date).sort();
                  return (
                    <div 
                      key={empId}
                      className="p-3 rounded-lg mb-2"
                      style={{ background: 'var(--warning-light)' }}
                    >
                      <p className="font-600 text-sm mb-1" style={{ color: 'var(--text-primary)' }}>
                        {emp?.name || 'Unknown'}
                      </p>
                      <p className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
                        {dates[0]} - {dates[dates.length - 1]} ({dates.length} days)
                      </p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApproveVacation(vacations.map(v => v.id))}
                          className="flex-1 py-1.5 rounded text-xs font-600 text-white"
                          style={{ background: 'var(--success)' }}
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleRejectVacation(vacations.map(v => v.id))}
                          className="flex-1 py-1.5 rounded text-xs font-600"
                          style={{ background: 'white', color: 'var(--error)', border: '1px solid var(--error)' }}
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Upcoming reminders */}
            <div 
              className="p-4 rounded-xl"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <h3 className="font-600 mb-3" style={{ color: 'var(--text-primary)' }}>
                Upcoming reminders
              </h3>
              {events.filter(e => e.type === 'reminder').slice(0, 3).map(reminder => (
                <div 
                  key={reminder.id}
                  className="flex items-center gap-3 p-3 rounded-lg mb-2"
                  style={{ background: 'var(--orange-50)' }}
                >
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: 'var(--orange-100)' }}
                  >
                    <svg className="w-4 h-4" style={{ color: 'var(--orange-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-600" style={{ color: 'var(--text-primary)' }}>
                      {reminder.title}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {new Date(reminder.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div 
              className="p-4 rounded-xl"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <h3 className="font-600 mb-3" style={{ color: 'var(--text-primary)' }}>
                Legend
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ background: 'var(--navy-100)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Project</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ background: 'var(--warning-light)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Vacation (pending)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ background: 'var(--success-light)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Vacation (approved)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ background: 'var(--orange-100)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Reminder</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vacation request modal */}
      {showVacationModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'oklch(15% 0.03 250 / 0.6)', backdropFilter: 'blur(4px)' }}
          onClick={() => setShowVacationModal(false)}
        >
          <div 
            className="w-full max-w-md rounded-xl overflow-hidden"
            style={{ background: 'var(--surface-raised)' }}
            onClick={e => e.stopPropagation()}
          >
            <div 
              className="px-6 py-4 flex items-center justify-between"
              style={{ borderBottom: '1px solid var(--border-subtle)' }}
            >
              <h3 className="font-display text-lg font-600" style={{ color: 'var(--text-primary)' }}>
                Request vacation
              </h3>
              <button onClick={() => setShowVacationModal(false)} style={{ color: 'var(--text-muted)' }}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Start date
                  </label>
                  <input
                    type="date"
                    value={vacationForm.startDate}
                    onChange={e => setVacationForm({ ...vacationForm, startDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg"
                    style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                    End date
                  </label>
                  <input
                    type="date"
                    value={vacationForm.endDate}
                    onChange={e => setVacationForm({ ...vacationForm, endDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg"
                    style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Notes (optional)
                </label>
                <textarea
                  rows={3}
                  value={vacationForm.notes}
                  onChange={e => setVacationForm({ ...vacationForm, notes: e.target.value })}
                  placeholder="Any additional details..."
                  className="w-full px-4 py-3 rounded-lg resize-none"
                  style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-default)', color: 'var(--text-primary)' }}
                />
              </div>
              <button
                onClick={handleRequestVacation}
                disabled={!vacationForm.startDate || !vacationForm.endDate}
                className="w-full py-3 rounded-lg font-600 text-white transition-colors disabled:opacity-50"
                style={{ background: 'var(--orange-500)' }}
              >
                Submit request
              </button>
              <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
                Request will be sent to Bruce Akerley for approval.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
