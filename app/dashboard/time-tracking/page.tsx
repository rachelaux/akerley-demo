'use client';

import { useState } from 'react';
import { mockEmployees, mockTimeEntries, getJobName, getJobNumber } from '@/lib/mockData';
import { getRoleDisplayName } from '@/lib/rolePermissions';
import Link from 'next/link';

type TimeFilter = 'week' | 'month' | 'ytd';

export default function TimeTracking() {
  const [filter, setFilter] = useState<TimeFilter>('week');
  const [selectedEmployee, setSelectedEmployee] = useState<string>('all');

  const filteredEntries = selectedEmployee === 'all'
    ? mockTimeEntries
    : mockTimeEntries.filter(e => e.employeeId === selectedEmployee);

  const employeeHours = mockEmployees.map(emp => {
    const entries = mockTimeEntries.filter(e => e.employeeId === emp.id);
    const totalHours = entries.reduce((sum, e) => sum + e.hours, 0);
    const totalWages = totalHours * emp.hourlyRate;
    return {
      ...emp,
      totalHours,
      totalWages,
      entries: entries.length,
    };
  }).filter(emp => emp.totalHours > 0);

  const totalHours = employeeHours.reduce((sum, emp) => sum + emp.totalHours, 0);
  const totalWages = employeeHours.reduce((sum, emp) => sum + emp.totalWages, 0);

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
              Labor analysis
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Track hours and wages across your team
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
            className="text-sm font-500 pb-3 -mb-3 transition-colors"
            style={{ color: 'var(--text-secondary)' }}
          >
            Approvals
          </Link>
          <Link
            href="/dashboard/time-tracking"
            className="text-sm font-600 pb-3 -mb-3 transition-colors"
            style={{ color: 'var(--orange-500)', borderBottom: '2px solid var(--orange-500)' }}
          >
            Labor
          </Link>
        </nav>

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div 
            className="p-6 rounded-xl"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <p className="text-sm font-500 mb-1" style={{ color: 'var(--text-secondary)' }}>
              Total hours
            </p>
            <p className="font-display text-3xl font-700" style={{ color: 'var(--text-primary)' }}>
              {totalHours}
            </p>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              {employeeHours.length} employees
            </p>
          </div>
          <div 
            className="p-6 rounded-xl"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <p className="text-sm font-500 mb-1" style={{ color: 'var(--text-secondary)' }}>
              Total wages
            </p>
            <p className="font-display text-3xl font-700" style={{ color: 'var(--text-primary)' }}>
              ${totalWages.toLocaleString()}
            </p>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              All tracked time
            </p>
          </div>
          <div 
            className="p-6 rounded-xl"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <p className="text-sm font-500 mb-1" style={{ color: 'var(--text-secondary)' }}>
              Average rate
            </p>
            <p className="font-display text-3xl font-700" style={{ color: 'var(--text-primary)' }}>
              ${totalHours > 0 ? (totalWages / totalHours).toFixed(2) : '0.00'}
            </p>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              Per hour
            </p>
          </div>
        </div>

        {/* Filters */}
        <div 
          className="rounded-xl p-6 mb-6"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
        >
          <div className="flex flex-col md:flex-row gap-6 md:items-end md:justify-between">
            <nav className="flex gap-6 pb-3" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              {[
                { key: 'week', label: 'This week' },
                { key: 'month', label: 'This month' },
                { key: 'ytd', label: 'Year to date' },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key as TimeFilter)}
                  className="text-sm whitespace-nowrap pb-3 -mb-3 transition-colors"
                  style={{
                    fontWeight: filter === tab.key ? 600 : 500,
                    color: filter === tab.key ? 'var(--orange-500)' : 'var(--text-secondary)',
                    borderBottom: filter === tab.key ? '2px solid var(--orange-500)' : 'none'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            <select
              value={selectedEmployee}
              onChange={(e) => setSelectedEmployee(e.target.value)}
              className="px-4 py-2 rounded-lg font-500"
              style={{ 
                background: 'var(--neutral-100)', 
                border: '1px solid var(--border-default)',
                color: 'var(--text-primary)'
              }}
            >
              <option value="all">All employees</option>
              {mockEmployees.map(emp => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} ({getRoleDisplayName(emp.role)})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Employee summary table */}
        <div 
          className="rounded-xl overflow-hidden mb-6"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
        >
          <div className="px-6 py-4" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
            <h2 className="font-display font-600" style={{ color: 'var(--text-primary)' }}>
              Employee summary
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background: 'var(--neutral-100)' }}>
                  <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Employee</th>
                  <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Role</th>
                  <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Rate</th>
                  <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Hours</th>
                  <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Entries</th>
                  <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Total wages</th>
                </tr>
              </thead>
              <tbody>
                {employeeHours.map(emp => (
                  <tr key={emp.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td className="py-4 px-6 font-500" style={{ color: 'var(--text-primary)' }}>{emp.name}</td>
                    <td className="py-4 px-6" style={{ color: 'var(--text-secondary)' }}>{getRoleDisplayName(emp.role)}</td>
                    <td className="py-4 px-6" style={{ color: 'var(--text-secondary)' }}>${emp.hourlyRate}/hr</td>
                    <td className="py-4 px-6 font-600" style={{ color: 'var(--text-primary)' }}>{emp.totalHours} hrs</td>
                    <td className="py-4 px-6" style={{ color: 'var(--text-secondary)' }}>{emp.entries}</td>
                    <td className="py-4 px-6 font-600" style={{ color: 'var(--text-primary)' }}>${emp.totalWages.toLocaleString()}</td>
                  </tr>
                ))}
                <tr style={{ borderTop: '2px solid var(--border-default)' }}>
                  <td className="py-4 px-6 font-600" colSpan={3} style={{ color: 'var(--text-primary)' }}>Total</td>
                  <td className="py-4 px-6 font-600" style={{ color: 'var(--text-primary)' }}>{totalHours} hrs</td>
                  <td className="py-4 px-6" style={{ color: 'var(--text-secondary)' }}>{mockTimeEntries.length}</td>
                  <td className="py-4 px-6 font-600" style={{ color: 'var(--text-primary)' }}>${totalWages.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Time entries detail */}
        <div 
          className="rounded-xl overflow-hidden"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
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
                  <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Date</th>
                  <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Employee</th>
                  <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Job</th>
                  <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Hours</th>
                  <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Rate</th>
                  <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Cost</th>
                  <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredEntries.map(entry => {
                  const employee = mockEmployees.find(e => e.id === entry.employeeId);
                  const cost = employee ? entry.hours * employee.hourlyRate : 0;
                  return (
                    <tr key={entry.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                      <td className="py-4 px-6" style={{ color: 'var(--text-secondary)' }}>
                        {new Date(entry.date).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-6">
                        <div>
                          <p className="font-500" style={{ color: 'var(--text-primary)' }}>{employee?.name}</p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                            {employee?.role && getRoleDisplayName(employee.role)}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div>
                          <p className="font-500" style={{ color: 'var(--text-primary)' }}>{getJobNumber(entry.jobId)}</p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{getJobName(entry.jobId)}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-600" style={{ color: 'var(--text-primary)' }}>{entry.hours} hrs</td>
                      <td className="py-4 px-6" style={{ color: 'var(--text-secondary)' }}>${employee?.hourlyRate}/hr</td>
                      <td className="py-4 px-6 font-600" style={{ color: 'var(--text-primary)' }}>${cost.toLocaleString()}</td>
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
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredEntries.length === 0 && (
            <div className="text-center py-12" style={{ color: 'var(--text-muted)' }}>
              No time entries found for selected filters
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
