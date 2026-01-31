'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import {
  mockJobApplications,
  JobApplication,
  getApplicationStatusLabel,
} from '@/lib/mockData';

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<JobApplication[]>(mockJobApplications);
  const [filter, setFilter] = useState<'all' | 'new' | 'interested' | 'reviewed'>('all');
  const [selectedApp, setSelectedApp] = useState<JobApplication | null>(null);

  const filteredApplications = filter === 'all'
    ? applications
    : applications.filter(a => a.status === filter);

  const getStatusColor = (status: JobApplication['status']) => {
    switch (status) {
      case 'new': return { bg: 'var(--orange-100)', color: 'var(--orange-700)' };
      case 'reviewed': return { bg: 'var(--navy-100)', color: 'var(--navy-700)' };
      case 'interested': return { bg: 'var(--success-light)', color: 'var(--success)' };
      case 'not_qualified': return { bg: 'var(--neutral-200)', color: 'var(--text-muted)' };
      case 'hired': return { bg: 'var(--success)', color: 'white' };
      default: return { bg: 'var(--neutral-100)', color: 'var(--text-secondary)' };
    }
  };

  const handleUpdateStatus = (appId: string, status: JobApplication['status']) => {
    setApplications(prev => prev.map(a =>
      a.id === appId ? { ...a, status } : a
    ));
    
    if (selectedApp?.id === appId) {
      setSelectedApp(prev => prev ? { ...prev, status } : null);
    }

    toast.success('Status updated', {
      description: `Application marked as ${getApplicationStatusLabel(status)}`,
    });
  };

  const handleSendHandbook = (appId: string) => {
    setApplications(prev => prev.map(a =>
      a.id === appId ? { ...a, handbookSent: true } : a
    ));

    if (selectedApp?.id === appId) {
      setSelectedApp(prev => prev ? { ...prev, handbookSent: true } : null);
    }

    const app = applications.find(a => a.id === appId);
    toast.success('Handbook sent', {
      description: `Employee handbook emailed to ${app?.email}`,
    });
  };

  const handleAddNote = (appId: string, note: string) => {
    setApplications(prev => prev.map(a =>
      a.id === appId ? { ...a, notes: note } : a
    ));

    if (selectedApp?.id === appId) {
      setSelectedApp(prev => prev ? { ...prev, notes: note } : null);
    }

    toast.success('Note saved');
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric',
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
              className="text-sm font-500 pb-3 -mb-3.5 transition-colors"
              style={{ color: 'var(--text-secondary)' }}
            >
              Help desk
            </Link>
            <Link
              href="/dashboard/settings/applications"
              className="text-sm font-600 pb-3 -mb-3.5 transition-colors"
              style={{ 
                color: 'var(--orange-600)',
                borderBottom: '2px solid var(--orange-500)',
              }}
            >
              Applications
            </Link>
            <Link
              href="/dashboard/settings/integrations"
              className="text-sm font-500 pb-3 -mb-3.5 transition-colors"
              style={{ color: 'var(--text-secondary)' }}
            >
              Settings
            </Link>
          </nav>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Page header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
              Job applications
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Review applications from the careers portal
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* Filter tabs */}
            <div className="flex rounded-lg overflow-hidden" style={{ border: '1px solid var(--border-default)' }}>
              {(['all', 'new', 'interested', 'reviewed'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className="px-4 py-2 text-sm font-500 transition-colors"
                  style={{
                    background: filter === f ? 'var(--orange-500)' : 'var(--surface-raised)',
                    color: filter === f ? 'white' : 'var(--text-secondary)',
                    borderRight: f !== 'reviewed' ? '1px solid var(--border-default)' : 'none',
                  }}
                >
                  {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <Link
              href="/public/careers"
              target="_blank"
              className="px-4 py-2 rounded-lg text-sm font-600 transition-colors flex items-center gap-2"
              style={{ background: 'var(--navy-100)', color: 'var(--navy-700)' }}
            >
              View careers page
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div 
            className="rounded-xl p-4"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <p className="text-sm mb-1" style={{ color: 'var(--text-muted)' }}>Total applications</p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
              {applications.length}
            </p>
          </div>
          <div 
            className="rounded-xl p-4"
            style={{ background: 'var(--orange-50)', border: '1px solid var(--orange-200)' }}
          >
            <p className="text-sm mb-1" style={{ color: 'var(--orange-600)' }}>New</p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--orange-700)' }}>
              {applications.filter(a => a.status === 'new').length}
            </p>
          </div>
          <div 
            className="rounded-xl p-4"
            style={{ background: 'var(--success-light)', border: '1px solid var(--success)' }}
          >
            <p className="text-sm mb-1" style={{ color: 'var(--success)' }}>Interested</p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--success)' }}>
              {applications.filter(a => a.status === 'interested').length}
            </p>
          </div>
          <div 
            className="rounded-xl p-4"
            style={{ background: 'var(--navy-50)', border: '1px solid var(--navy-200)' }}
          >
            <p className="text-sm mb-1" style={{ color: 'var(--navy-600)' }}>Handbook sent</p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--navy-700)' }}>
              {applications.filter(a => a.handbookSent).length}
            </p>
          </div>
        </div>

        {/* Applications table */}
        <div 
          className="rounded-xl overflow-hidden"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
        >
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <th className="text-left px-6 py-4 text-sm font-600" style={{ color: 'var(--text-secondary)' }}>
                  Applicant
                </th>
                <th className="text-left px-6 py-4 text-sm font-600" style={{ color: 'var(--text-secondary)' }}>
                  Position
                </th>
                <th className="text-left px-6 py-4 text-sm font-600" style={{ color: 'var(--text-secondary)' }}>
                  Date
                </th>
                <th className="text-left px-6 py-4 text-sm font-600" style={{ color: 'var(--text-secondary)' }}>
                  Status
                </th>
                <th className="text-left px-6 py-4 text-sm font-600" style={{ color: 'var(--text-secondary)' }}>
                  Handbook
                </th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody>
              {filteredApplications.map(app => {
                const statusColors = getStatusColor(app.status);
                return (
                  <tr 
                    key={app.id}
                    className="transition-colors cursor-pointer"
                    style={{ borderBottom: '1px solid var(--border-subtle)' }}
                    onClick={() => setSelectedApp(app)}
                  >
                    <td className="px-6 py-4">
                      <p className="font-600" style={{ color: 'var(--text-primary)' }}>{app.name}</p>
                      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{app.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{app.position}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{formatDate(app.submittedAt)}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span 
                        className="px-2 py-1 rounded text-xs font-600"
                        style={{ background: statusColors.bg, color: statusColors.color }}
                      >
                        {getApplicationStatusLabel(app.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {app.handbookSent ? (
                        <span className="flex items-center gap-1 text-sm" style={{ color: 'var(--success)' }}>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Sent
                        </span>
                      ) : (
                        <span className="text-sm" style={{ color: 'var(--text-muted)' }}>—</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedApp(app);
                        }}
                        className="text-sm font-500 transition-colors"
                        style={{ color: 'var(--orange-600)' }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Application detail modal */}
      {selectedApp && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setSelectedApp(null)}
        >
          <div 
            className="w-full max-w-2xl rounded-xl overflow-hidden"
            style={{ background: 'var(--surface-raised)' }}
            onClick={e => e.stopPropagation()}
          >
            {/* Modal header */}
            <div 
              className="px-6 py-4 flex items-center justify-between"
              style={{ borderBottom: '1px solid var(--border-subtle)' }}
            >
              <div>
                <h3 className="font-display text-xl font-600" style={{ color: 'var(--text-primary)' }}>
                  {selectedApp.name}
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  Applied for {selectedApp.position}
                </p>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="p-2 rounded-lg transition-colors"
                style={{ color: 'var(--text-muted)' }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal content */}
            <div className="px-6 py-6 max-h-[60vh] overflow-y-auto">
              {/* Contact info */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-xs font-600 mb-1" style={{ color: 'var(--text-muted)' }}>Email</p>
                  <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{selectedApp.email}</p>
                </div>
                <div>
                  <p className="text-xs font-600 mb-1" style={{ color: 'var(--text-muted)' }}>Phone</p>
                  <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{selectedApp.phone}</p>
                </div>
                <div>
                  <p className="text-xs font-600 mb-1" style={{ color: 'var(--text-muted)' }}>Submitted</p>
                  <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{formatDate(selectedApp.submittedAt)}</p>
                </div>
                <div>
                  <p className="text-xs font-600 mb-1" style={{ color: 'var(--text-muted)' }}>Availability</p>
                  <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{selectedApp.availability}</p>
                </div>
              </div>

              {/* Experience */}
              <div className="mb-6">
                <p className="text-xs font-600 mb-2" style={{ color: 'var(--text-muted)' }}>Experience</p>
                <div 
                  className="p-4 rounded-lg"
                  style={{ background: 'var(--neutral-50)', border: '1px solid var(--border-subtle)' }}
                >
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{selectedApp.experience}</p>
                </div>
              </div>

              {/* Notes */}
              <div className="mb-6">
                <p className="text-xs font-600 mb-2" style={{ color: 'var(--text-muted)' }}>Internal notes</p>
                <textarea
                  value={selectedApp.notes || ''}
                  onChange={(e) => handleAddNote(selectedApp.id, e.target.value)}
                  placeholder="Add notes about this applicant..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg text-sm resize-none"
                  style={{
                    background: 'var(--neutral-100)',
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>

              {/* Status actions */}
              <div className="mb-6">
                <p className="text-xs font-600 mb-2" style={{ color: 'var(--text-muted)' }}>Update status</p>
                <div className="flex flex-wrap gap-2">
                  {(['new', 'reviewed', 'interested', 'not_qualified', 'hired'] as const).map(status => {
                    const colors = getStatusColor(status);
                    const isActive = selectedApp.status === status;
                    return (
                      <button
                        key={status}
                        onClick={() => handleUpdateStatus(selectedApp.id, status)}
                        className="px-3 py-2 rounded-lg text-sm font-500 transition-all"
                        style={{
                          background: isActive ? colors.bg : 'var(--neutral-100)',
                          color: isActive ? colors.color : 'var(--text-secondary)',
                          border: isActive ? `2px solid ${colors.color}` : '2px solid transparent',
                        }}
                      >
                        {getApplicationStatusLabel(status)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Modal footer */}
            <div 
              className="px-6 py-4 flex items-center justify-between"
              style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--neutral-50)' }}
            >
              <div>
                {selectedApp.handbookSent ? (
                  <span className="flex items-center gap-2 text-sm" style={{ color: 'var(--success)' }}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Employee handbook sent
                  </span>
                ) : (
                  <button
                    onClick={() => handleSendHandbook(selectedApp.id)}
                    className="px-4 py-2 rounded-lg text-sm font-600 transition-colors flex items-center gap-2"
                    style={{ background: 'var(--navy-100)', color: 'var(--navy-700)' }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Send employee handbook
                  </button>
                )}
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="px-4 py-2 rounded-lg text-sm font-600 transition-colors"
                style={{ background: 'var(--neutral-200)', color: 'var(--text-primary)' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
