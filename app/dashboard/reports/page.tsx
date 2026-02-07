'use client';

import Link from 'next/link';
import DashboardHeader from '@/components/DashboardHeader';
import { mockTimeEntries, mockExpenses, mockJobs, mockEmployees } from '@/lib/mockData';

export default function Reports() {
  // Calculate quick stats for cards
  const totalHours = mockTimeEntries.reduce((sum, e) => sum + e.hours, 0);
  const totalWages = mockTimeEntries.reduce((sum, e) => {
    const employee = mockEmployees.find(emp => emp.id === e.employeeId);
    return sum + (e.hours * (employee?.hourlyRate || 0));
  }, 0);
  
  const totalExpenses = mockExpenses.reduce((sum, e) => sum + e.amount, 0);
  const pendingExpenses = mockExpenses.filter(e => !e.approved).length;
  
  const activeJobs = mockJobs.filter(j => j.status === 'active').length;
  const overBudgetJobs = mockJobs.filter(j => {
    if (j.jobType !== 'budgetary' || !j.budgetaryAmount) return false;
    const jobExpenses = mockExpenses.filter(e => e.jobId === j.id).reduce((sum, e) => sum + e.amount, 0);
    const jobLabor = mockTimeEntries.filter(t => t.jobId === j.id).reduce((sum, t) => {
      const emp = mockEmployees.find(e => e.id === t.employeeId);
      return sum + (t.hours * (emp?.hourlyRate || 0));
    }, 0);
    return (jobExpenses + jobLabor) > j.budgetaryAmount;
  }).length;

  const reports = [
    {
      title: 'Labor Analysis',
      description: 'Track hours and wages across your team',
      href: '/dashboard/reports/labor',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      stat: `${totalHours} hours`,
      statLabel: 'Total tracked',
      color: 'var(--navy-600)',
      bg: 'var(--navy-50)',
      border: 'var(--navy-200)',
    },
    {
      title: 'Job Profitability',
      description: 'Cost breakdown and margin analysis by job',
      href: '/dashboard/reports/jobs',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      stat: `${activeJobs} active`,
      statLabel: overBudgetJobs > 0 ? `${overBudgetJobs} over budget` : 'All on track',
      color: 'var(--orange-600)',
      bg: 'var(--orange-50)',
      border: 'var(--orange-200)',
      alert: overBudgetJobs > 0,
    },
    {
      title: 'Expense Summary',
      description: 'Expenses by category, job, and employee',
      href: '/dashboard/reports/expenses',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      stat: `$${totalExpenses.toLocaleString()}`,
      statLabel: pendingExpenses > 0 ? `${pendingExpenses} pending approval` : 'All approved',
      color: 'var(--success-dark)',
      bg: 'var(--success-light)',
      border: 'var(--success)',
    },
  ];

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
              Reports
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Analytics and insights for your business
            </p>
          </div>
          <button
            className="inline-flex items-center px-4 py-2 rounded-lg font-600 transition-all"
            style={{ background: 'var(--neutral-100)', color: 'var(--text-primary)', border: '1px solid var(--border-default)' }}
            onClick={() => {}}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export all
          </button>
        </div>

        {/* Quick stats row */}
        <div 
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 p-4 rounded-xl"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
        >
          <div className="flex items-center gap-4">
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--navy-100)' }}
            >
              <svg className="w-6 h-6" style={{ color: 'var(--navy-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Total labor cost</p>
              <p className="font-display text-xl font-700" style={{ color: 'var(--text-primary)' }}>
                ${totalWages.toLocaleString()}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--success-light)' }}
            >
              <svg className="w-6 h-6" style={{ color: 'var(--success)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Total expenses</p>
              <p className="font-display text-xl font-700" style={{ color: 'var(--text-primary)' }}>
                ${totalExpenses.toLocaleString()}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--orange-100)' }}
            >
              <svg className="w-6 h-6" style={{ color: 'var(--orange-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Active jobs</p>
              <p className="font-display text-xl font-700" style={{ color: 'var(--text-primary)' }}>
                {activeJobs}
              </p>
            </div>
          </div>
        </div>

        {/* Report cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reports.map((report) => (
            <Link
              key={report.href}
              href={report.href}
              className="group rounded-xl p-6 transition-all hover:shadow-lg"
              style={{ 
                background: report.bg, 
                border: `1px solid ${report.border}`,
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ background: 'white', color: report.color }}
                >
                  {report.icon}
                </div>
                <svg 
                  className="w-5 h-5 transition-transform group-hover:translate-x-1" 
                  style={{ color: report.color }}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              
              <h3 
                className="font-display text-lg font-600 mb-1"
                style={{ color: report.color }}
              >
                {report.title}
              </h3>
              <p 
                className="text-sm mb-4"
                style={{ color: report.color, opacity: 0.8 }}
              >
                {report.description}
              </p>
              
              <div 
                className="pt-4"
                style={{ borderTop: `1px solid ${report.border}` }}
              >
                <p 
                  className="font-display text-2xl font-700"
                  style={{ color: report.color }}
                >
                  {report.stat}
                </p>
                <p 
                  className="text-sm flex items-center gap-1"
                  style={{ color: report.color, opacity: 0.8 }}
                >
                  {report.alert && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  )}
                  {report.statLabel}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
