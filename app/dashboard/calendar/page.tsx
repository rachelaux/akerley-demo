'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { mockJobs, mockEmployees } from '@/lib/mockData';
import DashboardHeader from '@/components/DashboardHeader';

interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: 'vacation' | 'project' | 'reminder' | 'equipment';
  subType?: 'vehicle_inspection' | 'equipment_certification' | 'maintenance';
  employeeId?: string;
  jobId?: string;
  status?: 'pending' | 'approved' | 'rejected';
  vehicleId?: string;
  equipmentId?: string;
}

// Mock calendar events
const initialEvents: CalendarEvent[] = [
  // Projects
  { id: 'ev1', title: 'Chester County Hospital', date: '2026-01-29', type: 'project', jobId: 'j1' },
  { id: 'ev2', title: 'Chester County Hospital', date: '2026-01-30', type: 'project', jobId: 'j1' },
  { id: 'ev3', title: 'Main Street Medical', date: '2026-01-30', type: 'project', jobId: 'j2' },
  { id: 'ev7', title: 'Downingtown Schools', date: '2026-02-10', type: 'project', jobId: 'j5' },
  { id: 'ev8', title: 'Downingtown Schools', date: '2026-02-11', type: 'project', jobId: 'j5' },
  { id: 'ev9', title: 'Downingtown Schools', date: '2026-02-12', type: 'project', jobId: 'j5' },
  
  // Vacations
  { id: 'ev4', title: 'John Smith - Vacation', date: '2026-02-03', type: 'vacation', employeeId: 'e4', status: 'pending' },
  { id: 'ev5', title: 'John Smith - Vacation', date: '2026-02-04', type: 'vacation', employeeId: 'e4', status: 'pending' },
  
  // Equipment - Vehicle Inspections (Rich's van, etc.)
  { id: 'eq1', title: 'Van #1 (Rich) - State Inspection', date: '2026-02-05', type: 'equipment', subType: 'vehicle_inspection', vehicleId: 'v1' },
  { id: 'eq2', title: 'Van #2 (John) - State Inspection', date: '2026-02-18', type: 'equipment', subType: 'vehicle_inspection', vehicleId: 'v2' },
  { id: 'eq3', title: 'Van #3 (Mike) - State Inspection', date: '2026-03-10', type: 'equipment', subType: 'vehicle_inspection', vehicleId: 'v3' },
  
  // Equipment - Certifications (meters, testers)
  { id: 'eq4', title: 'Fluke Meter #1 - Certification Due', date: '2026-02-15', type: 'equipment', subType: 'equipment_certification', equipmentId: 'meter1' },
  { id: 'eq5', title: 'Fluke Meter #2 - Certification Due', date: '2026-02-28', type: 'equipment', subType: 'equipment_certification', equipmentId: 'meter2' },
  { id: 'eq6', title: 'Network Tester - Calibration Due', date: '2026-03-05', type: 'equipment', subType: 'equipment_certification', equipmentId: 'tester1' },
  { id: 'eq7', title: 'Cable Analyzer - Annual Certification', date: '2026-04-01', type: 'equipment', subType: 'equipment_certification', equipmentId: 'analyzer1' },
  
  // Equipment - Maintenance
  { id: 'eq8', title: 'Van #1 - Oil Change Due', date: '2026-02-20', type: 'equipment', subType: 'maintenance', vehicleId: 'v1' },
  { id: 'eq9', title: 'Ladder Inspection', date: '2026-02-25', type: 'equipment', subType: 'maintenance', equipmentId: 'ladder1' },
  
  // General Reminders
  { id: 'ev6', title: 'Insurance Renewal', date: '2026-02-28', type: 'reminder' },
  { id: 'ev10', title: 'Quarterly Safety Meeting', date: '2026-03-01', type: 'reminder' },
];

type ViewMode = 'month' | 'week';
type FilterType = 'all' | 'vacations' | 'projects' | 'reminders' | 'equipment';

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

  const getFilterType = (filter: FilterType): string => {
    const filterMap: Record<FilterType, string> = {
      'all': 'all',
      'vacations': 'vacation',
      'projects': 'project',
      'reminders': 'reminder',
      'equipment': 'equipment',
    };
    return filterMap[filter];
  };

  const getEventsForDate = (date: Date) => {
    const dateStr = formatDate(date);
    return events.filter(e => {
      if (filter !== 'all' && e.type !== getFilterType(filter)) return false;
      return e.date === dateStr;
    });
  };

  const filteredEvents = filter === 'all' 
    ? events 
    : events.filter(e => e.type === getFilterType(filter));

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

  const getEventColor = (type: string, status?: string, subType?: string) => {
    if (type === 'vacation') {
      if (status === 'approved') return { bg: 'var(--success-light)', color: 'var(--success)' };
      if (status === 'rejected') return { bg: 'var(--error-light)', color: 'var(--error)' };
      return { bg: 'var(--warning-light)', color: 'var(--warning)' };
    }
    if (type === 'project') return { bg: 'var(--navy-100)', color: 'var(--navy-700)' };
    if (type === 'reminder') return { bg: 'var(--orange-100)', color: 'var(--orange-700)' };
    if (type === 'equipment') {
      if (subType === 'vehicle_inspection') return { bg: '#dbeafe', color: '#1e40af' }; // blue
      if (subType === 'equipment_certification') return { bg: '#fce7f3', color: '#be185d' }; // pink
      if (subType === 'maintenance') return { bg: '#e0e7ff', color: '#4338ca' }; // indigo
      return { bg: '#f3e8ff', color: '#7c3aed' }; // purple default
    }
    return { bg: 'var(--neutral-100)', color: 'var(--neutral-700)' };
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
              Calendar
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Projects, vacations, equipment, and reminders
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
                  {(['all', 'projects', 'vacations', 'equipment', 'reminders'] as FilterType[]).map(f => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className="px-3 py-1.5 rounded-lg text-sm font-500 transition-colors flex items-center gap-1.5"
                      style={{ 
                        background: filter === f ? (f === 'equipment' ? 'var(--navy-100)' : 'var(--orange-100)') : 'var(--neutral-100)',
                        color: filter === f ? (f === 'equipment' ? 'var(--navy-700)' : 'var(--orange-700)') : 'var(--text-muted)'
                      }}
                    >
                      {f === 'equipment' && (
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                      )}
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
                              const colors = getEventColor(event.type, event.status, event.subType);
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
            {/* Upcoming equipment & reminders */}
            <div 
              className="p-4 rounded-xl"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <h3 className="font-600 mb-3" style={{ color: 'var(--text-primary)' }}>
                Equipment & Reminders
              </h3>
              {events
                .filter(e => e.type === 'equipment' || e.type === 'reminder')
                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                .slice(0, 5)
                .map(item => {
                  const colors = getEventColor(item.type, item.status, item.subType);
                  return (
                <div 
                    key={item.id}
                    className="flex items-center gap-3 p-3 rounded-lg mb-2"
                    style={{ background: colors.bg }}
                  >
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: colors.color + '20' }}
                    >
                      {item.type === 'equipment' ? (
                        item.subType === 'vehicle_inspection' ? (
                          <svg className="w-4 h-4" style={{ color: colors.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                          </svg>
                        ) : item.subType === 'equipment_certification' ? (
                          <svg className="w-4 h-4" style={{ color: colors.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4" style={{ color: colors.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        )
                      ) : (
                        <svg className="w-4 h-4" style={{ color: colors.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-600 truncate" style={{ color: 'var(--text-primary)' }}>
                        {item.title}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        {item.subType && (
                          <span> • {item.subType.replace('_', ' ')}</span>
                        )}
                      </p>
                    </div>
                  </div>
                  );
                })}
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
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Vacation</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ background: 'var(--success-light)' }} />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Vacation (approved)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ background: '#dbeafe' }} />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Vehicle inspection</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ background: '#fce7f3' }} />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Equipment certification</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ background: '#e0e7ff' }} />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Maintenance</span>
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
