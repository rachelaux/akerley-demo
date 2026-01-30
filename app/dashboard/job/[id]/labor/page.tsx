'use client';

import { useState } from 'react';
import { mockEmployees, mockTimeEntries, mockJobs, getEmployeeName, getJobName, getJobNumber } from '@/lib/mockData';
import Link from 'next/link';

type TimeFilter = 'week' | 'month' | 'all';

export default function JobLaborPage() {
  const [filter, setFilter] = useState<TimeFilter>('all');
  const [selectedEmployee, setSelectedEmployee] = useState<string>('all');

  // For demo, using first job
  const jobId = mockJobs[0].id;
  const job = mockJobs[0];

  // Filter time entries for this job
  const jobTimeEntries = mockTimeEntries.filter(t => t.jobId === jobId);

  // Filter by employee if selected
  const filteredEntries = selectedEmployee === 'all'
    ? jobTimeEntries
    : jobTimeEntries.filter(e => e.employeeId === selectedEmployee);

  // Calculate labor costs by employee for this job
  const employeeLaborData = mockEmployees.map(emp => {
    const entries = jobTimeEntries.filter(e => e.employeeId === emp.id);
    const totalHours = entries.reduce((sum, e) => sum + e.hours, 0);
    const totalCost = totalHours * emp.hourlyRate;
    return {
      ...emp,
      totalHours,
      totalCost,
      entries: entries.length,
    };
  }).filter(emp => emp.totalHours > 0);

  // Overall totals for this job
  const totalLaborHours = employeeLaborData.reduce((sum, emp) => sum + emp.totalHours, 0);
  const totalLaborCost = employeeLaborData.reduce((sum, emp) => sum + emp.totalCost, 0);
  const avgRate = totalLaborHours > 0 ? totalLaborCost / totalLaborHours : 0;

  // Labor budget calculation (assuming 50% of total budget for labor)
  const laborBudget = job.budget * 0.5;
  const laborBudgetUsed = (totalLaborCost / laborBudget) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-black text-white px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold">Spectra Electrical Construction</h1>
          <p className="text-gray-300 mt-1">Project Dashboard</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Top Bar: Navigation + CTA */}
        <div className="flex items-center justify-between mb-8">
          {/* Top Navigation - Business-wide views */}
          <nav className="flex gap-8 border-b border-gray-300 pb-4">
            <Link
              href="/dashboard"
              className="text-base font-semibold border-b-2 border-black pb-4 whitespace-nowrap -mb-px"
            >
              Jobs Overview
            </Link>
            <Link
              href="/dashboard/approvals"
              className="text-base font-medium text-gray-500 hover:text-gray-900 pb-4 whitespace-nowrap"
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

        {/* Job Selector */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center mb-3">
            <label className="block text-sm font-medium text-gray-700">
              Select Job
            </label>
            <button
              onClick={() => alert('In production, this would generate an Excel file with detailed labor cost breakdown for this job.')}
              className="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export Excel
            </button>
          </div>
          <select
            value={jobId}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {mockJobs.map(j => (
              <option key={j.id} value={j.id}>
                {getJobNumber(j.id)} - {j.name} ({j.status})
              </option>
            ))}
          </select>
        </div>

        {/* Job-Specific Navigation */}
        <div className="mb-6 pb-3 border-b border-gray-300">
          <nav className="flex gap-5 overflow-x-auto">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-gray-500 hover:text-gray-900 pb-2 whitespace-nowrap"
            >
              Overview
            </Link>
            <button className="text-sm font-semibold border-b-2 border-black pb-2 whitespace-nowrap -mb-px">
              Labor
            </button>
            <button
              disabled
              className="text-sm font-medium text-gray-400 pb-2 whitespace-nowrap cursor-not-allowed"
              title="Coming in full version"
            >
              Material & Tools
            </button>
            <button
              disabled
              className="text-sm font-medium text-gray-400 pb-2 whitespace-nowrap cursor-not-allowed"
              title="Coming in full version"
            >
              Committed Costs
            </button>
            <button
              disabled
              className="text-sm font-medium text-gray-400 pb-2 whitespace-nowrap cursor-not-allowed"
              title="Coming in full version"
            >
              Rentals
            </button>
            <button
              disabled
              className="text-sm font-medium text-gray-400 pb-2 whitespace-nowrap cursor-not-allowed"
              title="Coming in full version"
            >
              Gen Ex & Equip
            </button>
            <button
              disabled
              className="text-sm font-medium text-gray-400 pb-2 whitespace-nowrap cursor-not-allowed"
              title="Coming in full version"
            >
              Bid Billing Log
            </button>
            <button
              disabled
              className="text-sm font-medium text-gray-400 pb-2 whitespace-nowrap cursor-not-allowed"
              title="Coming in full version"
            >
              COR Log
            </button>
            <button
              disabled
              className="text-sm font-medium text-gray-400 pb-2 whitespace-nowrap cursor-not-allowed"
              title="Coming in full version"
            >
              T&M Sheet Log
            </button>
            <button
              disabled
              className="text-sm font-medium text-gray-400 pb-2 whitespace-nowrap cursor-not-allowed"
              title="Coming in full version"
            >
              RFI Log
            </button>
            <button
              disabled
              className="text-sm font-medium text-gray-400 pb-2 whitespace-nowrap cursor-not-allowed"
              title="Coming in full version"
            >
              Submittal Log
            </button>
          </nav>
        </div>

        {/* Labor Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Total Labor Hours</h3>
            <p className="text-3xl font-bold">{totalLaborHours}</p>
            <p className="text-sm text-gray-500 mt-1">{employeeLaborData.length} employees</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Total Labor Cost</h3>
            <p className="text-3xl font-bold">${totalLaborCost.toLocaleString()}</p>
            <p className="text-sm text-gray-500 mt-1">{filteredEntries.length} time entries</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Average Rate</h3>
            <p className="text-3xl font-bold">${avgRate.toFixed(2)}</p>
            <p className="text-sm text-gray-500 mt-1">Per hour</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Labor Budget Used</h3>
            <p className={`text-3xl font-bold ${laborBudgetUsed > 90 ? 'text-red-600' : laborBudgetUsed > 75 ? 'text-yellow-600' : 'text-green-600'}`}>
              {laborBudgetUsed.toFixed(1)}%
            </p>
            <p className="text-sm text-gray-500 mt-1">${totalLaborCost.toLocaleString()} / ${laborBudget.toLocaleString()}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-6 md:items-end md:justify-between">
            <nav className="flex gap-6 border-b border-gray-300 pb-3">
              <button
                onClick={() => setFilter('week')}
                className={`text-sm whitespace-nowrap pb-3 -mb-px ${
                  filter === 'week' ? 'font-semibold border-b-2 border-black' : 'font-medium text-gray-500 hover:text-gray-900'
                }`}
              >
                This Week
              </button>
              <button
                onClick={() => setFilter('month')}
                className={`text-sm whitespace-nowrap pb-3 -mb-px ${
                  filter === 'month' ? 'font-semibold border-b-2 border-black' : 'font-medium text-gray-500 hover:text-gray-900'
                }`}
              >
                This Month
              </button>
              <button
                onClick={() => setFilter('all')}
                className={`text-sm whitespace-nowrap pb-3 -mb-px ${
                  filter === 'all' ? 'font-semibold border-b-2 border-black' : 'font-medium text-gray-500 hover:text-gray-900'
                }`}
              >
                All Time
              </button>
            </nav>

            <div>
              <select
                value={selectedEmployee}
                onChange={(e) => setSelectedEmployee(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Employees</option>
                {employeeLaborData.map(emp => (
                  <option key={emp.id} value={emp.id}>
                    {emp.name} ({emp.role})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Labor by Employee */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Labor Cost by Employee</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Employee</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Role</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Hourly Rate</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Hours Worked</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Time Entries</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Total Cost</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">% of Labor</th>
                </tr>
              </thead>
              <tbody>
                {employeeLaborData.map(emp => {
                  const percentOfLabor = (emp.totalCost / totalLaborCost) * 100;
                  return (
                    <tr key={emp.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{emp.name}</td>
                      <td className="py-3 px-4 capitalize">{emp.role}</td>
                      <td className="py-3 px-4">${emp.hourlyRate}/hr</td>
                      <td className="py-3 px-4 font-semibold">{emp.totalHours} hrs</td>
                      <td className="py-3 px-4">{emp.entries}</td>
                      <td className="py-3 px-4 font-semibold">${emp.totalCost.toLocaleString()}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[60px]">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${percentOfLabor}%` }}
                            />
                          </div>
                          <span className="text-sm text-gray-600">{percentOfLabor.toFixed(1)}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                <tr className="border-t-2 border-gray-300 font-bold bg-gray-50">
                  <td className="py-3 px-4" colSpan={3}>Total</td>
                  <td className="py-3 px-4">{totalLaborHours} hrs</td>
                  <td className="py-3 px-4">{jobTimeEntries.length}</td>
                  <td className="py-3 px-4">${totalLaborCost.toLocaleString()}</td>
                  <td className="py-3 px-4">100%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Time Entry Details */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4">Time Entry Details</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Employee</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Role</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Hours</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Rate</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Cost</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Submitted By</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredEntries.map(entry => {
                  const employee = mockEmployees.find(e => e.id === entry.employeeId);
                  const submitter = mockEmployees.find(e => e.id === entry.submittedBy);
                  const cost = employee ? entry.hours * employee.hourlyRate : 0;
                  return (
                    <tr key={entry.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">{new Date(entry.date).toLocaleDateString()}</td>
                      <td className="py-3 px-4 font-medium">{employee?.name}</td>
                      <td className="py-3 px-4 capitalize text-sm text-gray-600">{employee?.role}</td>
                      <td className="py-3 px-4 font-semibold">{entry.hours} hrs</td>
                      <td className="py-3 px-4">${employee?.hourlyRate}/hr</td>
                      <td className="py-3 px-4 font-semibold">${cost.toLocaleString()}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{submitter?.name}</td>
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
