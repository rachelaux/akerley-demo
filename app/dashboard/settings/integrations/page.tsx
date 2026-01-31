'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function IntegrationsPage() {
  const [emailConnected, setEmailConnected] = useState(false);

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface-base)' }}>
      {/* Header */}
      <header 
        className="sticky top-0 z-40 px-8 py-4"
        style={{ 
          background: 'var(--surface-raised)',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/dashboard">
            <img src="/akerley-logo.png" alt="Akerley Technologies" className="h-14" />
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/dashboard/settings/integrations"
              className="text-sm font-600 transition-colors"
              style={{ color: 'var(--orange-500)' }}
            >
              Integrations
            </Link>
          </nav>
        </div>
      </header>

      <div className="max-w-7xl mx-auto py-8 px-6">
        {/* Back navigation */}
        <Link 
          href="/dashboard" 
          className="inline-flex items-center text-sm font-500 mb-6 transition-colors"
          style={{ color: 'var(--text-secondary)' }}
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to dashboard
        </Link>

        <div className="mb-8">
          <h1 
            className="font-display text-fluid-lg font-700 mb-1"
            style={{ color: 'var(--text-primary)' }}
          >
            Integrations
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Connect your external tools and services
          </p>
        </div>

        {/* Integrations grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email integration */}
          <div 
            className="rounded-xl p-6"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--navy-100)' }}
                >
                  <svg 
                    className="w-6 h-6" 
                    style={{ color: 'var(--navy-600)' }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display text-base font-600" style={{ color: 'var(--text-primary)' }}>
                    Email
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Gmail, Outlook, or IMAP
                  </p>
                </div>
              </div>
              {emailConnected && (
                <span 
                  className="px-3 py-1 text-xs font-600 rounded-lg"
                  style={{ background: 'var(--success-light)', color: 'var(--success)' }}
                >
                  Connected
                </span>
              )}
            </div>
            <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
              Connect your email to automatically import time sheets, expense receipts, and client communications.
            </p>
            {!emailConnected ? (
              <button
                onClick={() => setEmailConnected(true)}
                className="w-full px-4 py-2 rounded-lg font-600 text-sm text-white transition-colors"
                style={{ background: 'var(--navy-600)' }}
              >
                Connect email
              </button>
            ) : (
              <div className="space-y-3">
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <span className="font-500">Connected:</span> user@company.com
                </div>
                <button
                  onClick={() => setEmailConnected(false)}
                  className="w-full px-4 py-2 rounded-lg font-600 text-sm transition-colors"
                  style={{ background: 'var(--neutral-100)', color: 'var(--text-primary)' }}
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>

          {/* Fieldwire integration - coming soon */}
          <div 
            className="rounded-xl p-6"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--orange-100)' }}
                >
                  <svg 
                    className="w-6 h-6" 
                    style={{ color: 'var(--orange-600)' }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display text-base font-600" style={{ color: 'var(--text-primary)' }}>
                    Fieldwire
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Plans & documents
                  </p>
                </div>
              </div>
              <span 
                className="px-3 py-1 text-xs font-600 rounded-lg"
                style={{ background: 'var(--neutral-100)', color: 'var(--text-muted)' }}
              >
                Coming soon
              </span>
            </div>
            <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
              Access job plans, drawings, and documents directly from Fieldwire within the app.
            </p>
            <button
              disabled
              className="w-full px-4 py-2 rounded-lg font-600 text-sm transition-colors cursor-not-allowed"
              style={{ background: 'var(--neutral-100)', color: 'var(--text-muted)' }}
            >
              Coming soon
            </button>
          </div>

          {/* Procore integration - coming soon */}
          <div 
            className="rounded-xl p-6"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--neutral-100)' }}
                >
                  <svg 
                    className="w-6 h-6" 
                    style={{ color: 'var(--text-muted)' }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display text-base font-600" style={{ color: 'var(--text-primary)' }}>
                    Procore
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Job management
                  </p>
                </div>
              </div>
              <span 
                className="px-3 py-1 text-xs font-600 rounded-lg"
                style={{ background: 'var(--neutral-100)', color: 'var(--text-muted)' }}
              >
                Coming soon
              </span>
            </div>
            <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
              Sync job data and construction workflows with Procore.
            </p>
            <button
              disabled
              className="w-full px-4 py-2 rounded-lg font-600 text-sm transition-colors cursor-not-allowed"
              style={{ background: 'var(--neutral-100)', color: 'var(--text-muted)' }}
            >
              Coming soon
            </button>
          </div>

          {/* Google Calendar integration - coming soon */}
          <div 
            className="rounded-xl p-6"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--neutral-100)' }}
                >
                  <svg 
                    className="w-6 h-6" 
                    style={{ color: 'var(--text-muted)' }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display text-base font-600" style={{ color: 'var(--text-primary)' }}>
                    Google Calendar
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Scheduling
                  </p>
                </div>
              </div>
              <span 
                className="px-3 py-1 text-xs font-600 rounded-lg"
                style={{ background: 'var(--neutral-100)', color: 'var(--text-muted)' }}
              >
                Coming soon
              </span>
            </div>
            <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
              Sync job schedules and deadlines with your calendar.
            </p>
            <button
              disabled
              className="w-full px-4 py-2 rounded-lg font-600 text-sm transition-colors cursor-not-allowed"
              style={{ background: 'var(--neutral-100)', color: 'var(--text-muted)' }}
            >
              Coming soon
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
