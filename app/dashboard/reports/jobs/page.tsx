'use client';

import { useState } from 'react';
import { mockJobs, mockTimeEntries, mockExpenses, mockTMTickets, mockEmployees, getJobTypeLabel, checkBudgetStatus } from '@/lib/mockData';
import Link from 'next/link';
import DashboardHeader from '@/components/DashboardHeader';

type JobFilter = 'all' | 'tm' | 'quoted' | 'budgetary';
type SortBy = 'name' | 'margin' | 'cost' | 'budget';

export default function JobsReport() {
  const [filter, setFilter] = useState<JobFilter>('all');
  const [sortBy, setSortBy] = useState<SortBy>('name');
  const [showArchived, setShowArchived] = useState(false);

  // Calculate costs for each job
  const jobsWithCosts = mockJobs.map(job => {
    const laborCost = mockTimeEntries
      .filter(t => t.jobId === job.id)
      .reduce((sum, t) => {
        const emp = mockEmployees.find(e => e.id === t.employeeId);
        return sum + (t.hours * (emp?.hourlyRate || 0));
      }, 0);
    
    const expenseCost = mockExpenses
      .filter(e => e.jobId === job.id)
      .reduce((sum, e) => sum + e.amount, 0);
    
    const materialsCost = mockTMTickets
      .filter(t => t.jobId === job.id)
      .reduce((sum, t) => {
        return sum + t.materials.reduce((m, mat) => m + (mat.quantity * mat.cost), 0);
      }, 0);
    
    const totalCost = laborCost + expenseCost + materialsCost;
    const budget = job.jobType === 'quoted' ? job.quotedAmount : job.jobType === 'budgetary' ? job.budgetaryAmount : job.budget;
    const margin = budget ? ((budget - totalCost) / budget) * 100 : 0;
    const budgetStatus = checkBudgetStatus(job, totalCost);
    
    return {
      ...job,
      laborCost,
      expenseCost,
      materialsCost,
      totalCost,
      budget: budget || 0,
      margin,
      budgetStatus,
    };
  });

  // Filter jobs
  let filteredJobs = jobsWithCosts;
  if (!showArchived) {
    filteredJobs = filteredJobs.filter(j => j.billingStatus !== 'archived');
  }
  if (filter !== 'all') {
    filteredJobs = filteredJobs.filter(j => j.jobType === filter);
  }

  // Sort jobs
  filteredJobs = [...filteredJobs].sort((a, b) => {
    switch (sortBy) {
      case 'margin':
        return a.margin - b.margin; // Low margin first (needs attention)
      case 'cost':
        return b.totalCost - a.totalCost; // Highest cost first
      case 'budget':
        return b.budget - a.budget; // Highest budget first
      default:
        return a.name.localeCompare(b.name);
    }
  });

  // Calculate totals
  const totalBudget = filteredJobs.reduce((sum, j) => sum + j.budget, 0);
  const totalCost = filteredJobs.reduce((sum, j) => sum + j.totalCost, 0);
  const overallMargin = totalBudget > 0 ? ((totalBudget - totalCost) / totalBudget) * 100 : 0;
  const overBudgetCount = filteredJobs.filter(j => j.budgetStatus === 'over').length;

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface-base)' }}>
      <DashboardHeader />

      <div className="max-w-7xl mx-auto py-8 px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-4 text-sm">
          <Link 
            href="/dashboard/reports" 
            className="transition-colors"
            style={{ color: 'var(--text-muted)' }}
          >
            Reports
          </Link>
          <span style={{ color: 'var(--text-muted)' }}>/</span>
          <span style={{ color: 'var(--text-primary)' }}>Job Profitability</span>
        </nav>

        {/* Page header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 
              className="font-display text-fluid-lg font-700 mb-1"
              style={{ color: 'var(--text-primary)' }}
            >
              Job Profitability
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Cost breakdown and margin analysis by job
            </p>
          </div>
          <button
            className="inline-flex items-center px-4 py-2 rounded-lg font-600 transition-all"
            style={{ background: 'var(--neutral-100)', color: 'var(--text-primary)', border: '1px solid var(--border-default)' }}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div 
            className="p-5 rounded-xl"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <p className="text-sm font-500 mb-1" style={{ color: 'var(--text-secondary)' }}>
              Total budget
            </p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
              ${totalBudget.toLocaleString()}
            </p>
          </div>
          <div 
            className="p-5 rounded-xl"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <p className="text-sm font-500 mb-1" style={{ color: 'var(--text-secondary)' }}>
              Total cost
            </p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
              ${totalCost.toLocaleString()}
            </p>
          </div>
          <div 
            className="p-5 rounded-xl"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <p className="text-sm font-500 mb-1" style={{ color: 'var(--text-secondary)' }}>
              Overall margin
            </p>
            <p 
              className="font-display text-2xl font-700"
              style={{ color: overallMargin >= 0 ? 'var(--success)' : 'var(--error)' }}
            >
              {overallMargin.toFixed(1)}%
            </p>
          </div>
          <div 
            className="p-5 rounded-xl"
            style={{ 
              background: overBudgetCount > 0 ? 'var(--error-light)' : 'var(--success-light)', 
              border: `1px solid ${overBudgetCount > 0 ? 'var(--error)' : 'var(--success)'}` 
            }}
          >
            <p className="text-sm font-500 mb-1" style={{ color: overBudgetCount > 0 ? 'var(--error)' : 'var(--success-dark)' }}>
              Over budget
            </p>
            <p 
              className="font-display text-2xl font-700"
              style={{ color: overBudgetCount > 0 ? 'var(--error)' : 'var(--success-dark)' }}
            >
              {overBudgetCount} job{overBudgetCount !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div 
          className="rounded-xl p-6 mb-6"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
        >
          <div className="flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
            <nav className="flex gap-4">
              {[
                { key: 'all', label: 'All jobs' },
                { key: 'tm', label: 'T&M' },
                { key: 'quoted', label: 'Quoted' },
                { key: 'budgetary', label: 'Budgetary' },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key as JobFilter)}
                  className="px-3 py-1.5 rounded-lg text-sm transition-colors"
                  style={{
                    fontWeight: filter === tab.key ? 600 : 500,
                    color: filter === tab.key ? 'white' : 'var(--text-secondary)',
                    background: filter === tab.key ? 'var(--orange-500)' : 'transparent',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={showArchived}
                  onChange={(e) => setShowArchived(e.target.checked)}
                  className="rounded"
                />
                <span style={{ color: 'var(--text-secondary)' }}>Show archived</span>
              </label>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortBy)}
                className="px-3 py-1.5 rounded-lg text-sm font-500"
                style={{ 
                  background: 'var(--neutral-100)', 
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-primary)'
                }}
              >
                <option value="name">Sort by name</option>
                <option value="margin">Sort by margin (low first)</option>
                <option value="cost">Sort by cost (high first)</option>
                <option value="budget">Sort by budget (high first)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Jobs table */}
        <div 
          className="rounded-xl overflow-hidden"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background: 'var(--neutral-100)' }}>
                  <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Job</th>
                  <th className="text-left py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Type</th>
                  <th className="text-right py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Budget</th>
                  <th className="text-right py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Labor</th>
                  <th className="text-right py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Materials</th>
                  <th className="text-right py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Expenses</th>
                  <th className="text-right py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Total</th>
                  <th className="text-right py-3 px-6 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Margin</th>
                </tr>
              </thead>
              <tbody>
                {filteredJobs.map(job => (
                  <tr 
                    key={job.id} 
                    style={{ 
                      borderBottom: '1px solid var(--border-subtle)',
                      background: job.budgetStatus === 'over' ? 'var(--error-light)' : 'transparent'
                    }}
                  >
                    <td className="py-4 px-6">
                      <Link href={`/dashboard/job/${job.id}`} className="hover:underline">
                        <p className="font-500" style={{ color: 'var(--text-primary)' }}>{job.name}</p>
                        <p className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{job.number}</p>
                      </Link>
                    </td>
                    <td className="py-4 px-6">
                      <span 
                        className="px-2 py-1 rounded-md text-xs font-600"
                        style={{ 
                          background: job.jobType === 'quoted' ? 'var(--purple-100)' : job.jobType === 'budgetary' ? 'var(--warning-light)' : 'var(--neutral-100)',
                          color: job.jobType === 'quoted' ? 'var(--purple-700)' : job.jobType === 'budgetary' ? 'var(--warning-dark)' : 'var(--text-secondary)'
                        }}
                      >
                        {getJobTypeLabel(job.jobType)}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right font-500" style={{ color: 'var(--text-primary)' }}>
                      ${job.budget.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-right" style={{ color: 'var(--text-secondary)' }}>
                      ${job.laborCost.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-right" style={{ color: 'var(--text-secondary)' }}>
                      ${job.materialsCost.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-right" style={{ color: 'var(--text-secondary)' }}>
                      ${job.expenseCost.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-right font-600" style={{ color: 'var(--text-primary)' }}>
                      ${job.totalCost.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span 
                        className="font-600"
                        style={{ color: job.margin >= 20 ? 'var(--success)' : job.margin >= 0 ? 'var(--warning-dark)' : 'var(--error)' }}
                      >
                        {job.margin.toFixed(1)}%
                      </span>
                      {job.budgetStatus === 'over' && (
                        <span className="ml-2 text-xs" style={{ color: 'var(--error)' }}>
                          Over budget
                        </span>
                      )}
                      {job.budgetStatus === 'approaching' && (
                        <span className="ml-2 text-xs" style={{ color: 'var(--warning-dark)' }}>
                          Near limit
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
                <tr style={{ borderTop: '2px solid var(--border-default)', background: 'var(--neutral-50)' }}>
                  <td className="py-4 px-6 font-600" colSpan={2} style={{ color: 'var(--text-primary)' }}>
                    Total ({filteredJobs.length} jobs)
                  </td>
                  <td className="py-4 px-6 text-right font-600" style={{ color: 'var(--text-primary)' }}>
                    ${totalBudget.toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-right font-500" style={{ color: 'var(--text-secondary)' }}>
                    ${filteredJobs.reduce((s, j) => s + j.laborCost, 0).toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-right font-500" style={{ color: 'var(--text-secondary)' }}>
                    ${filteredJobs.reduce((s, j) => s + j.materialsCost, 0).toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-right font-500" style={{ color: 'var(--text-secondary)' }}>
                    ${filteredJobs.reduce((s, j) => s + j.expenseCost, 0).toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-right font-600" style={{ color: 'var(--text-primary)' }}>
                    ${totalCost.toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-right font-600" style={{ color: overallMargin >= 0 ? 'var(--success)' : 'var(--error)' }}>
                    {overallMargin.toFixed(1)}%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-12" style={{ color: 'var(--text-muted)' }}>
              No jobs found for selected filters
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
