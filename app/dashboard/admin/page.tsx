'use client';

import Link from 'next/link';
import DashboardHeader from '@/components/DashboardHeader';
import { mockEmployees, mockJobApplications } from '@/lib/mockData';

// Mock open positions
const openPositions = [
  { id: 'pos1', title: 'Low Voltage Technician', department: 'Field Operations', status: 'active', applicants: 3 },
  { id: 'pos2', title: 'Project Manager', department: 'Operations', status: 'active', applicants: 0 },
];

export default function Admin() {
  const newApplications = mockJobApplications.filter(a => a.status === 'new').length;
  const interestedApplications = mockJobApplications.filter(a => a.status === 'interested').length;
  const activePositions = openPositions.filter(p => p.status === 'active').length;

  const sections = [
    {
      title: 'Team',
      description: 'Manage employees, roles, and hourly rates',
      href: '/dashboard/admin/team',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      stat: `${mockEmployees.length} employees`,
      statLabel: 'Active team members',
      color: 'var(--navy-600)',
      bg: 'var(--navy-50)',
      border: 'var(--navy-200)',
    },
    {
      title: 'Careers',
      description: 'Manage job postings for your website',
      href: '/dashboard/admin/careers',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      stat: `${activePositions} open`,
      statLabel: 'Active job postings',
      color: 'var(--orange-600)',
      bg: 'var(--orange-50)',
      border: 'var(--orange-200)',
    },
    {
      title: 'Applicants',
      description: 'Review and manage job applications',
      href: '/dashboard/admin/applicants',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      stat: `${newApplications} new`,
      statLabel: interestedApplications > 0 ? `${interestedApplications} marked interested` : 'Waiting for review',
      color: 'var(--success-dark)',
      bg: 'var(--success-light)',
      border: 'var(--success)',
      alert: newApplications > 0,
    },
    {
      title: 'Integrations',
      description: 'Connect external tools and services',
      href: '/dashboard/admin/integrations',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
        </svg>
      ),
      stat: '1 active',
      statLabel: 'Connected services',
      color: 'var(--purple-600)',
      bg: 'var(--purple-50)',
      border: 'var(--purple-200)',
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
              Admin
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Manage your team and business settings
            </p>
          </div>
        </div>

        {/* Quick stats row */}
        <div 
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 p-4 rounded-xl"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
        >
          <div className="flex items-center gap-4">
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--navy-100)' }}
            >
              <svg className="w-6 h-6" style={{ color: 'var(--navy-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Team size</p>
              <p className="font-display text-xl font-700" style={{ color: 'var(--text-primary)' }}>
                {mockEmployees.length}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--orange-100)' }}
            >
              <svg className="w-6 h-6" style={{ color: 'var(--orange-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Open positions</p>
              <p className="font-display text-xl font-700" style={{ color: 'var(--text-primary)' }}>
                {activePositions}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ background: newApplications > 0 ? 'var(--warning-light)' : 'var(--success-light)' }}
            >
              <svg className="w-6 h-6" style={{ color: newApplications > 0 ? 'var(--warning-dark)' : 'var(--success)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>New applicants</p>
              <p className="font-display text-xl font-700" style={{ color: 'var(--text-primary)' }}>
                {newApplications}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--purple-100)' }}
            >
              <svg className="w-6 h-6" style={{ color: 'var(--purple-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
              </svg>
            </div>
            <div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Integrations</p>
              <p className="font-display text-xl font-700" style={{ color: 'var(--text-primary)' }}>
                1 active
              </p>
            </div>
          </div>
        </div>

        {/* Section cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="group rounded-xl p-6 transition-all hover:shadow-lg"
              style={{ 
                background: section.bg, 
                border: `1px solid ${section.border}`,
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ background: 'white', color: section.color }}
                >
                  {section.icon}
                </div>
                <svg 
                  className="w-5 h-5 transition-transform group-hover:translate-x-1" 
                  style={{ color: section.color }}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              
              <h3 
                className="font-display text-lg font-600 mb-1"
                style={{ color: section.color }}
              >
                {section.title}
              </h3>
              <p 
                className="text-sm mb-4"
                style={{ color: section.color, opacity: 0.8 }}
              >
                {section.description}
              </p>
              
              <div 
                className="pt-4"
                style={{ borderTop: `1px solid ${section.border}` }}
              >
                <p 
                  className="font-display text-2xl font-700"
                  style={{ color: section.color }}
                >
                  {section.stat}
                </p>
                <p 
                  className="text-sm flex items-center gap-1"
                  style={{ color: section.color, opacity: 0.8 }}
                >
                  {section.alert && (
                    <span 
                      className="w-2 h-2 rounded-full animate-pulse"
                      style={{ background: section.color }}
                    />
                  )}
                  {section.statLabel}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
