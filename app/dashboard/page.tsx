'use client';

import { useState } from 'react';
import { mockJobs, mockTimeEntries, mockExpenses, mockTMTickets, calculateJobCosts, getEmployeeName, getJobNumber, getBillingStatusLabel, getBillingStatusColor, BillingStatus } from '@/lib/mockData';
import Link from 'next/link';
import { toast } from 'sonner';

export default function Dashboard() {
  const [jobs, setJobs] = useState(mockJobs);
  const [selectedJob, setSelectedJob] = useState(jobs.filter(j => j.billingStatus !== 'archived')[0]?.id || '');
  
  const job = jobs.find(j => j.id === selectedJob);
  const costs = calculateJobCosts(selectedJob);
  const jobTimeEntries = mockTimeEntries.filter(t => t.jobId === selectedJob);
  const jobExpenses = mockExpenses.filter(e => e.jobId === selectedJob);
  const jobTMTickets = mockTMTickets.filter(t => t.jobId === selectedJob);

  const budgetUtilization = job ? (costs.total / job.budget) * 100 : 0;
  
  // Filter out archived jobs for the selector
  const activeJobs = jobs.filter(j => j.billingStatus !== 'archived');

  const handleExportExcel = () => {
    toast.info('Excel export', {
      description: 'In production, this would generate an Excel file with all job data.',
    });
  };

  const handleMarkReady50 = (jobId: string) => {
    const jobName = jobs.find(j => j.id === jobId)?.name;
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'ready_for_50' as BillingStatus } : j
    ));
    toast.success('Project marked ready for 50% billing', {
      description: `Email notification sent to Lesley Shaw (Office Manager) for "${jobName}"`,
    });
  };

  const handleMarkReadyFinal = (jobId: string) => {
    const jobName = jobs.find(j => j.id === jobId)?.name;
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'ready_for_final' as BillingStatus } : j
    ));
    toast.success('Project marked ready for final billing', {
      description: `Email notification sent to Lesley Shaw (Office Manager) for "${jobName}"`,
    });
  };

  const handleMarkBilled50 = (jobId: string) => {
    const jobName = jobs.find(j => j.id === jobId)?.name;
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'billed_50' as BillingStatus } : j
    ));
    toast.success('50% billing marked complete', {
      description: `Invoice recorded for "${jobName}"`,
    });
  };

  const handleMarkBilledFinal = (jobId: string) => {
    const jobName = jobs.find(j => j.id === jobId)?.name;
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'billed_final' as BillingStatus } : j
    ));
    toast.success('Final billing marked complete', {
      description: `Invoice recorded for "${jobName}". You can now archive this project.`,
    });
  };

  const handleArchiveProject = (jobId: string) => {
    const jobName = jobs.find(j => j.id === jobId)?.name;
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'archived' as BillingStatus, status: 'completed' as const } : j
    ));
    // Select the first non-archived job
    const remainingJobs = jobs.filter(j => j.id !== jobId && j.billingStatus !== 'archived');
    if (remainingJobs.length > 0) {
      setSelectedJob(remainingJobs[0].id);
    }
    toast.success('Project archived', {
      description: `"${jobName}" has been archived and removed from the active project list.`,
    });
  };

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
              className="text-base font-semibold border-b-2 border-[#ea580c] pb-4 whitespace-nowrap -mb-px text-[#1e3a5f]"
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
              className="text-base font-medium text-gray-500 hover:text-gray-900 pb-4 whitespace-nowrap"
            >
              Labor analysis
            </Link>
          </nav>

          {/* Primary CTA with dropdown */}
          <div className="relative group">
            <Link
              href="/dashboard/new-job"
              className="inline-flex items-center px-6 py-3 bg-[#ea580c] text-white rounded-lg font-bold hover:bg-[#c2410c] transition-colors shadow-lg"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New job
            </Link>
            <button
              onClick={() => toast.info('Import feature', { description: 'In production, this would allow you to import job data from an Excel spreadsheet.' })}
              className="ml-2 inline-flex items-center px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              title="Import from Excel"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Job Selector */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center mb-3">
            <label className="block text-sm font-medium text-gray-700">
              Select job
            </label>
            <button
              onClick={handleExportExcel}
              className="inline-flex items-center px-4 py-2 text-gray-700 text-sm font-medium hover:text-gray-900 transition-colors"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export to Excel
            </button>
          </div>
          <div className="flex gap-3 items-center">
            <select
              value={selectedJob}
              onChange={(e) => setSelectedJob(e.target.value)}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
            >
              {activeJobs.map(j => (
                <option key={j.id} value={j.id}>
                  {getJobNumber(j.id)} - {j.name} ({j.status})
                </option>
              ))}
            </select>
          </div>
        </div>

        {job && (
          <>
            {/* Billing Status Banner */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold mb-1">Billing status</h2>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1.5 rounded-lg text-sm font-medium ${getBillingStatusColor(job.billingStatus)}`}>
                      {getBillingStatusLabel(job.billingStatus)}
                    </span>
                  </div>
                </div>
                
                {/* Billing Actions */}
                <div className="flex gap-3">
                  {job.billingStatus === 'not_started' && (
                    <button
                      onClick={() => handleMarkReady50(job.id)}
                      className="px-4 py-2 bg-[#ea580c] text-white rounded-lg font-medium hover:bg-[#c2410c] transition-colors flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                      </svg>
                      Mark ready for 50% billing
                    </button>
                  )}
                  
                  {job.billingStatus === 'ready_for_50' && (
                    <button
                      onClick={() => handleMarkBilled50(job.id)}
                      className="px-4 py-2 bg-[#1e3a5f] text-white rounded-lg font-medium hover:bg-[#15293f] transition-colors flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Mark 50% as billed
                    </button>
                  )}
                  
                  {job.billingStatus === 'billed_50' && (
                    <button
                      onClick={() => handleMarkReadyFinal(job.id)}
                      className="px-4 py-2 bg-[#ea580c] text-white rounded-lg font-medium hover:bg-[#c2410c] transition-colors flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                      </svg>
                      Mark ready for final billing
                    </button>
                  )}
                  
                  {job.billingStatus === 'ready_for_final' && (
                    <button
                      onClick={() => handleMarkBilledFinal(job.id)}
                      className="px-4 py-2 bg-[#1e3a5f] text-white rounded-lg font-medium hover:bg-[#15293f] transition-colors flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Mark final as billed
                    </button>
                  )}
                  
                  {job.billingStatus === 'billed_final' && (
                    <button
                      onClick={() => handleArchiveProject(job.id)}
                      className="px-4 py-2 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                      </svg>
                      Archive project
                    </button>
                  )}
                </div>
              </div>
              
              {/* Billing workflow info */}
              {(job.billingStatus === 'ready_for_50' || job.billingStatus === 'ready_for_final') && (
                <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <p className="text-sm text-orange-800">
                    <strong>Awaiting office action:</strong> Lesley Shaw has been notified to create the invoice in the external billing system.
                  </p>
                </div>
              )}
            </div>

            {/* Job-Specific Navigation */}
            <div className="mb-6 pb-3 border-b border-gray-300">
              <nav className="flex gap-5 overflow-x-auto">
                <button className="text-sm font-semibold border-b-2 border-[#ea580c] pb-2 whitespace-nowrap -mb-px text-[#1e3a5f]">
                  Overview
                </button>
                <button
                  disabled
                  className="text-sm font-medium text-gray-400 pb-2 whitespace-nowrap cursor-not-allowed"
                  title="Coming in full version"
                >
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
              </nav>
            </div>

            {/* Job Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-sm font-medium text-gray-600 mb-2">Budget</h3>
                <p className="text-3xl font-bold">${job.budget.toLocaleString()}</p>
                <p className="text-sm text-gray-500 mt-1">{job.client}</p>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-sm font-medium text-gray-600 mb-2">Total costs</h3>
                <p className="text-3xl font-bold">${costs.total.toLocaleString()}</p>
                <p className="text-sm text-gray-500 mt-1">
                  <span className={budgetUtilization > 90 ? 'text-red-600' : budgetUtilization > 75 ? 'text-yellow-600' : 'text-green-600'}>
                    {budgetUtilization.toFixed(1)}% of budget
                  </span>
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-sm font-medium text-gray-600 mb-2">Remaining</h3>
                <p className="text-3xl font-bold">${(job.budget - costs.total).toLocaleString()}</p>
                <div className="mt-3 bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${budgetUtilization > 90 ? 'bg-red-500' : budgetUtilization > 75 ? 'bg-yellow-500' : 'bg-green-500'}`}
                    style={{ width: `${Math.min(budgetUtilization, 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Cost Breakdown */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">Cost breakdown</h2>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Labor</p>
                  <p className="text-2xl font-bold">${costs.labor.toLocaleString()}</p>
                  <p className="text-xs text-gray-500 mt-1">{jobTimeEntries.length} entries</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Materials</p>
                  <p className="text-2xl font-bold">${costs.materials.toLocaleString()}</p>
                  <p className="text-xs text-gray-500 mt-1">{jobTMTickets.length} tickets</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Expenses</p>
                  <p className="text-2xl font-bold">${costs.expenses.toLocaleString()}</p>
                  <p className="text-xs text-gray-500 mt-1">{jobExpenses.length} items</p>
                </div>
              </div>
            </div>

            {/* Fieldwire Link */}
            {job.fieldwireUrl && (
              <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <h2 className="text-lg font-semibold mb-4">Project documents</h2>
                <button
                  onClick={() => toast.success('Link to Fieldwire for project documents', { description: `Opening ${job.name} in Fieldwire...` })}
                  className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg w-full hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-gray-900">Open in Fieldwire</p>
                      <p className="text-sm text-gray-500">View plans, photos, tasks, and project documents</p>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </button>
              </div>
            )}

            {/* Recent Time Entries */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">Recent time entries</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Employee</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Date</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Hours</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobTimeEntries.length > 0 ? jobTimeEntries.map(entry => (
                      <tr key={entry.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">{getEmployeeName(entry.employeeId)}</td>
                        <td className="py-3 px-4">{new Date(entry.date).toLocaleDateString()}</td>
                        <td className="py-3 px-4">{entry.hours} hrs</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${entry.approved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            {entry.approved ? 'Approved' : 'Pending'}
                          </span>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={4} className="py-8 text-center text-gray-500">
                          No time entries for this job
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Expenses */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">Recent expenses</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Employee</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Category</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Description</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Amount</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobExpenses.length > 0 ? jobExpenses.map(expense => (
                      <tr key={expense.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">{getEmployeeName(expense.employeeId)}</td>
                        <td className="py-3 px-4">{expense.category}</td>
                        <td className="py-3 px-4">{expense.description}</td>
                        <td className="py-3 px-4">${expense.amount.toFixed(2)}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${expense.approved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            {expense.approved ? 'Approved' : 'Pending'}
                          </span>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-gray-500">
                          No expenses for this job
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* T&M Tickets */}
            {job.type === 'T&M' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold mb-4">T&M tickets</h2>
                <div className="space-y-4">
                  {jobTMTickets.length > 0 ? jobTMTickets.map(ticket => {
                    const materialTotal = ticket.materials.reduce((sum, m) => sum + (m.quantity * m.cost), 0);
                    return (
                      <div key={ticket.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <p className="font-medium">{new Date(ticket.date).toLocaleDateString()}</p>
                            <p className="text-sm text-gray-600">Submitted by {getEmployeeName(ticket.submittedBy)}</p>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${ticket.approved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            {ticket.approved ? 'Approved' : 'Pending'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 mb-3">{ticket.notes}</p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Labor: </span>
                            <span className="font-medium">{ticket.laborHours} hrs</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Materials: </span>
                            <span className="font-medium">${materialTotal.toFixed(2)}</span>
                          </div>
                        </div>
                        {ticket.signedBy && (
                          <p className="text-xs text-gray-500 mt-2">Signed by: {ticket.signedBy}</p>
                        )}
                      </div>
                    );
                  }) : (
                    <p className="text-center text-gray-500 py-8">No T&M tickets for this job</p>
                  )}
                </div>
              </div>
            )}
          </>
        )}

        {activeJobs.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">All projects archived</h3>
            <p className="text-gray-500 mb-4">Create a new job to get started</p>
            <Link
              href="/dashboard/new-job"
              className="inline-flex items-center px-6 py-3 bg-[#ea580c] text-white rounded-lg font-bold hover:bg-[#c2410c] transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New job
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
