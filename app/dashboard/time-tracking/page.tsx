'use client';

import { useState } from 'react';
import { mockEmployees, mockTimeEntries, getJobName, getJobNumber } from '@/lib/mockData';
import { getRoleDisplayName } from '@/lib/rolePermissions';
import Link from 'next/link';

type TimeFilter = 'week' | 'month' | 'ytd';

export default function TimeTracking() {
  const [filter, setFilter] = useState<TimeFilter>('week');
  const [selectedEmployee, setSelectedEmployee] = useState<string>('all');

  // Filter time entries
  const filteredEntries = selectedEmployee === 'all'
    ? mockTimeEntries
    : mockTimeEntries.filter(e => e.employeeId === selectedEmployee);

  // Calculate totals by employee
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

  // Overall totals
  const totalHours = employeeHours.reduce((sum, emp) => sum + emp.totalHours, 0);
  const totalWages = employeeHours.reduce((sum, emp) => sum + emp.totalWages, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <img 
                src="/akerley-logo.png" 
                alt="Akerley Technologies" 
                className="h-10"
              />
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

      <div className="max-w-7xl mx-auto py-8 px-4">
        {/* Top Bar: Navigation + CTA */}
        <div className="flex items-center justify-between mb-8">
          {/* Top Navigation - Business-wide views */}
          <nav className="flex gap-8 border-b border-gray-300 pb-4">
            <Link
              href="/dashboard"
              className="text-base font-medium text-gray-500 hover:text-gray-900 pb-4 whitespace-nowrap"
            >
              Jobs overview
            </Link>
            <Link
              href="/dashboard/approvals"
              className="text-base font-medium text-gray-500 hover:text-gray-900 pb-4 whitespace-nowrap"
            >
              Approvals
            </Link>
            <Link
              href="/dashboard/time-tracking"
              className="text-base font-semibold border-b-2 border-[#ea580c] pb-4 whitespace-nowrap -mb-px text-[#1e3a5f]"
            >
              Labor analysis
            </Link>
          </nav>

          {/* Primary CTA */}
          <Link
            href="/dashboard/new-job"
            className="inline-flex items-center px-6 py-3 bg-[#ea580c] text-white rounded-lg font-bold hover:bg-[#c2410c] transition-colors shadow-lg"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New job
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Total hours</h3>
            <p className="text-3xl font-bold">{totalHours}</p>
            <p className="text-sm text-gray-500 mt-1">{employeeHours.length} employees</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Total wages</h3>
            <p className="text-3xl font-bold">${totalWages.toLocaleString()}</p>
            <p className="text-sm text-gray-500 mt-1">All tracked time</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Average rate</h3>
            <p className="text-3xl font-bold">${totalHours > 0 ? (totalWages / totalHours).toFixed(2) : '0.00'}</p>
            <p className="text-sm text-gray-500 mt-1">Per hour</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-6 md:items-end md:justify-between">
            <nav className="flex gap-6 border-b border-gray-300 pb-3">
              <button
                onClick={() => setFilter('week')}
                className={`text-sm whitespace-nowrap pb-3 -mb-px ${
                  filter === 'week' ? 'font-semibold border-b-2 border-[#ea580c] text-[#1e3a5f]' : 'font-medium text-gray-500 hover:text-gray-900'
                }`}
              >
                This week
              </button>
              <button
                onClick={() => setFilter('month')}
                className={`text-sm whitespace-nowrap pb-3 -mb-px ${
                  filter === 'month' ? 'font-semibold border-b-2 border-[#ea580c] text-[#1e3a5f]' : 'font-medium text-gray-500 hover:text-gray-900'
                }`}
              >
                This month
              </button>
              <button
                onClick={() => setFilter('ytd')}
                className={`text-sm whitespace-nowrap pb-3 -mb-px ${
                  filter === 'ytd' ? 'font-semibold border-b-2 border-[#ea580c] text-[#1e3a5f]' : 'font-medium text-gray-500 hover:text-gray-900'
                }`}
              >
                Year to date
              </button>
            </nav>

            <div>
              <select
                value={selectedEmployee}
                onChange={(e) => setSelectedEmployee(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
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
        </div>

        {/* Employee Summary Table */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Employee summary</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Employee</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Role</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Rate</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Hours</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Entries</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Total wages</th>
                </tr>
              </thead>
              <tbody>
                {employeeHours.map(emp => (
                  <tr key={emp.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{emp.name}</td>
                    <td className="py-3 px-4">{getRoleDisplayName(emp.role)}</td>
                    <td className="py-3 px-4">${emp.hourlyRate}/hr</td>
                    <td className="py-3 px-4 font-semibold">{emp.totalHours} hrs</td>
                    <td className="py-3 px-4">{emp.entries}</td>
                    <td className="py-3 px-4 font-semibold">${emp.totalWages.toLocaleString()}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-gray-300 font-bold">
                  <td className="py-3 px-4" colSpan={3}>Total</td>
                  <td className="py-3 px-4">{totalHours} hrs</td>
                  <td className="py-3 px-4">{mockTimeEntries.length}</td>
                  <td className="py-3 px-4">${totalWages.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Time Entries Detail */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4">Recent time entries</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Employee</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Job</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Hours</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Rate</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Cost</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredEntries.map(entry => {
                  const employee = mockEmployees.find(e => e.id === entry.employeeId);
                  const cost = employee ? entry.hours * employee.hourlyRate : 0;
                  return (
                    <tr key={entry.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">{new Date(entry.date).toLocaleDateString()}</td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium">{employee?.name}</p>
                          <p className="text-xs text-gray-500">{employee?.role && getRoleDisplayName(employee.role)}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium">{getJobNumber(entry.jobId)}</p>
                          <p className="text-xs text-gray-500">{getJobName(entry.jobId)}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-semibold">{entry.hours} hrs</td>
                      <td className="py-3 px-4">${employee?.hourlyRate}/hr</td>
                      <td className="py-3 px-4 font-semibold">${cost.toLocaleString()}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          entry.approved
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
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
            <div className="text-center py-12 text-gray-500">
              No time entries found for selected filters
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
