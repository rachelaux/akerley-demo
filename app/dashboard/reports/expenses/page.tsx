'use client';

import { useState } from 'react';
import { mockExpenses, mockEmployees, mockJobs, getEmployeeName, getJobName, getJobNumber } from '@/lib/mockData';
import Link from 'next/link';
import DashboardHeader from '@/components/DashboardHeader';

type ExpenseFilter = 'all' | 'pending' | 'approved';
type GroupBy = 'none' | 'category' | 'job' | 'employee';

export default function ExpensesReport() {
  const [filter, setFilter] = useState<ExpenseFilter>('all');
  const [groupBy, setGroupBy] = useState<GroupBy>('category');
  const [selectedJob, setSelectedJob] = useState<string>('all');

  // Filter expenses
  let filteredExpenses = [...mockExpenses];
  if (filter === 'pending') {
    filteredExpenses = filteredExpenses.filter(e => !e.approved);
  } else if (filter === 'approved') {
    filteredExpenses = filteredExpenses.filter(e => e.approved);
  }
  if (selectedJob !== 'all') {
    filteredExpenses = filteredExpenses.filter(e => e.jobId === selectedJob);
  }

  // Calculate totals
  const totalExpenses = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  const pendingExpenses = filteredExpenses.filter(e => !e.approved);
  const pendingTotal = pendingExpenses.reduce((sum, e) => sum + e.amount, 0);
  const approvedTotal = filteredExpenses.filter(e => e.approved).reduce((sum, e) => sum + e.amount, 0);

  // Group expenses
  const groupedExpenses = filteredExpenses.reduce((acc, expense) => {
    let key: string;
    switch (groupBy) {
      case 'category':
        key = expense.category;
        break;
      case 'job':
        key = expense.jobId;
        break;
      case 'employee':
        key = expense.employeeId;
        break;
      default:
        key = 'all';
    }
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(expense);
    return acc;
  }, {} as Record<string, typeof mockExpenses>);

  // Get group label
  const getGroupLabel = (key: string): string => {
    switch (groupBy) {
      case 'category':
        return key;
      case 'job':
        return `${getJobNumber(key)} - ${getJobName(key)}`;
      case 'employee':
        return getEmployeeName(key);
      default:
        return 'All expenses';
    }
  };

  // Category breakdown for chart
  const categoryBreakdown = mockExpenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {} as Record<string, number>);

  const categories = Object.entries(categoryBreakdown)
    .sort((a, b) => b[1] - a[1]);

  const maxCategoryAmount = Math.max(...categories.map(c => c[1]));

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
          <span style={{ color: 'var(--text-primary)' }}>Expense Summary</span>
        </nav>

        {/* Page header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 
              className="font-display text-fluid-lg font-700 mb-1"
              style={{ color: 'var(--text-primary)' }}
            >
              Expense Summary
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Expenses by category, job, and employee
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div 
            className="p-5 rounded-xl"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <p className="text-sm font-500 mb-1" style={{ color: 'var(--text-secondary)' }}>
              Total expenses
            </p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
              ${totalExpenses.toLocaleString()}
            </p>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              {filteredExpenses.length} entries
            </p>
          </div>
          <div 
            className="p-5 rounded-xl"
            style={{ background: 'var(--warning-light)', border: '1px solid var(--warning)' }}
          >
            <p className="text-sm font-500 mb-1" style={{ color: 'var(--warning-dark)' }}>
              Pending approval
            </p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--warning-dark)' }}>
              ${pendingTotal.toLocaleString()}
            </p>
            <p className="text-sm mt-1" style={{ color: 'var(--warning-dark)', opacity: 0.8 }}>
              {pendingExpenses.length} entries
            </p>
          </div>
          <div 
            className="p-5 rounded-xl"
            style={{ background: 'var(--success-light)', border: '1px solid var(--success)' }}
          >
            <p className="text-sm font-500 mb-1" style={{ color: 'var(--success-dark)' }}>
              Approved
            </p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--success-dark)' }}>
              ${approvedTotal.toLocaleString()}
            </p>
            <p className="text-sm mt-1" style={{ color: 'var(--success-dark)', opacity: 0.8 }}>
              {filteredExpenses.filter(e => e.approved).length} entries
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Category breakdown */}
          <div 
            className="rounded-xl p-6"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <h2 className="font-display font-600 mb-4" style={{ color: 'var(--text-primary)' }}>
              By category
            </h2>
            <div className="space-y-4">
              {categories.map(([category, amount]) => (
                <div key={category}>
                  <div className="flex justify-between text-sm mb-1">
                    <span style={{ color: 'var(--text-primary)' }}>{category}</span>
                    <span className="font-600" style={{ color: 'var(--text-primary)' }}>
                      ${amount.toLocaleString()}
                    </span>
                  </div>
                  <div 
                    className="h-2 rounded-full overflow-hidden"
                    style={{ background: 'var(--neutral-200)' }}
                  >
                    <div 
                      className="h-full rounded-full"
                      style={{ 
                        width: `${(amount / maxCategoryAmount) * 100}%`,
                        background: 'var(--orange-500)'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Expenses table */}
          <div 
            className="lg:col-span-2 rounded-xl overflow-hidden"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            {/* Filters */}
            <div className="p-4 flex flex-wrap gap-4 items-center justify-between" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              <nav className="flex gap-2">
                {[
                  { key: 'all', label: 'All' },
                  { key: 'pending', label: 'Pending' },
                  { key: 'approved', label: 'Approved' },
                ].map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => setFilter(tab.key as ExpenseFilter)}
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

              <div className="flex gap-3">
                <select
                  value={selectedJob}
                  onChange={(e) => setSelectedJob(e.target.value)}
                  className="px-3 py-1.5 rounded-lg text-sm font-500"
                  style={{ 
                    background: 'var(--neutral-100)', 
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)'
                  }}
                >
                  <option value="all">All jobs</option>
                  {mockJobs.map(job => (
                    <option key={job.id} value={job.id}>
                      {job.number} - {job.name.slice(0, 25)}...
                    </option>
                  ))}
                </select>

                <select
                  value={groupBy}
                  onChange={(e) => setGroupBy(e.target.value as GroupBy)}
                  className="px-3 py-1.5 rounded-lg text-sm font-500"
                  style={{ 
                    background: 'var(--neutral-100)', 
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)'
                  }}
                >
                  <option value="none">No grouping</option>
                  <option value="category">Group by category</option>
                  <option value="job">Group by job</option>
                  <option value="employee">Group by employee</option>
                </select>
              </div>
            </div>

            {/* Table content */}
            <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
              {groupBy === 'none' ? (
                <table className="w-full">
                  <thead className="sticky top-0" style={{ background: 'var(--neutral-100)' }}>
                    <tr>
                      <th className="text-left py-3 px-4 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Date</th>
                      <th className="text-left py-3 px-4 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Employee</th>
                      <th className="text-left py-3 px-4 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Job</th>
                      <th className="text-left py-3 px-4 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Category</th>
                      <th className="text-left py-3 px-4 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Description</th>
                      <th className="text-right py-3 px-4 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Amount</th>
                      <th className="text-left py-3 px-4 text-xs font-600 uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredExpenses.map(expense => (
                      <tr key={expense.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                        <td className="py-3 px-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {new Date(expense.date).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4 text-sm font-500" style={{ color: 'var(--text-primary)' }}>
                          {getEmployeeName(expense.employeeId)}
                        </td>
                        <td className="py-3 px-4 text-sm">
                          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                            {getJobNumber(expense.jobId)}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {expense.category}
                        </td>
                        <td className="py-3 px-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {expense.description}
                        </td>
                        <td className="py-3 px-4 text-sm text-right font-600" style={{ color: 'var(--text-primary)' }}>
                          ${expense.amount.toLocaleString()}
                        </td>
                        <td className="py-3 px-4">
                          <span 
                            className="px-2 py-1 rounded-md text-xs font-600"
                            style={expense.approved 
                              ? { background: 'var(--success-light)', color: 'var(--success)' }
                              : { background: 'var(--warning-light)', color: 'var(--warning-dark)' }
                            }
                          >
                            {expense.approved ? 'Approved' : 'Pending'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                  {Object.entries(groupedExpenses).map(([key, expenses]) => {
                    const groupTotal = expenses.reduce((sum, e) => sum + e.amount, 0);
                    return (
                      <div key={key} className="p-4">
                        <div className="flex justify-between items-center mb-3">
                          <h3 className="font-600" style={{ color: 'var(--text-primary)' }}>
                            {getGroupLabel(key)}
                          </h3>
                          <span className="font-display font-700" style={{ color: 'var(--text-primary)' }}>
                            ${groupTotal.toLocaleString()}
                          </span>
                        </div>
                        <div className="space-y-2">
                          {expenses.map(expense => (
                            <div 
                              key={expense.id}
                              className="flex items-center justify-between text-sm p-2 rounded-lg"
                              style={{ background: 'var(--neutral-50)' }}
                            >
                              <div className="flex items-center gap-4">
                                <span style={{ color: 'var(--text-muted)' }}>
                                  {new Date(expense.date).toLocaleDateString()}
                                </span>
                                <span style={{ color: 'var(--text-secondary)' }}>
                                  {expense.description}
                                </span>
                                <span 
                                  className="px-2 py-0.5 rounded text-xs"
                                  style={expense.approved 
                                    ? { background: 'var(--success-light)', color: 'var(--success)' }
                                    : { background: 'var(--warning-light)', color: 'var(--warning-dark)' }
                                  }
                                >
                                  {expense.approved ? 'Approved' : 'Pending'}
                                </span>
                              </div>
                              <span className="font-600" style={{ color: 'var(--text-primary)' }}>
                                ${expense.amount.toLocaleString()}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {filteredExpenses.length === 0 && (
              <div className="text-center py-12" style={{ color: 'var(--text-muted)' }}>
                No expenses found for selected filters
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
