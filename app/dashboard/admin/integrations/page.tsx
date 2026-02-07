'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import DashboardHeader from '@/components/DashboardHeader';

export default function IntegrationsPage() {
  const [emailConnected, setEmailConnected] = useState(false);
  const [smsEnabled, setSmsEnabled] = useState(false);
  const [smsSettings, setSmsSettings] = useState({
    helpDeskTickets: true,
    approvalRequests: true,
    jobUpdates: false,
    timeReminders: true,
  });

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface-base)' }}>
      <DashboardHeader />

      <div className="max-w-7xl mx-auto py-8 px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-6">
          <Link 
            href="/dashboard/admin" 
            className="hover:underline"
            style={{ color: 'var(--navy-600)' }}
          >
            Admin
          </Link>
          <span style={{ color: 'var(--text-muted)' }}>/</span>
          <span style={{ color: 'var(--text-secondary)' }}>Integrations</span>
        </div>

        <div className="mb-8">
          <h1 
            className="font-display text-fluid-lg font-700 mb-1"
            style={{ color: 'var(--text-primary)' }}
          >
            Integrations
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Connect external tools and services
          </p>
        </div>

        {/* Built-in replacements banner */}
        <div 
          className="mb-6 p-4 rounded-xl flex items-start gap-4"
          style={{ 
            background: 'var(--success-light)',
            border: '1px solid var(--success)'
          }}
        >
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ background: 'var(--success)' }}
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="font-600 mb-1" style={{ color: 'var(--success-dark)' }}>
              Built-in features that replace external tools
            </p>
            <div className="flex flex-wrap gap-4 text-sm" style={{ color: 'var(--success)' }}>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ background: 'var(--success)' }} />
                <span><strong>Time tracking</strong> – replaces Harvest</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ background: 'var(--success)' }} />
                <span><strong>Help desk</strong> – replaces Zendesk</span>
              </div>
            </div>
          </div>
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

          {/* QuickBooks integration */}
          <div 
            className="rounded-xl p-6"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--success-light)' }}
                >
                  <svg 
                    className="w-6 h-6" 
                    style={{ color: 'var(--success)' }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display text-base font-600" style={{ color: 'var(--text-primary)' }}>
                    QuickBooks
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Accounting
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
              Sync invoices, expenses, and billing data with QuickBooks for seamless accounting.
            </p>
            <button
              disabled
              className="w-full px-4 py-2 rounded-lg font-600 text-sm transition-colors cursor-not-allowed"
              style={{ background: 'var(--neutral-100)', color: 'var(--text-muted)' }}
            >
              Coming soon
            </button>
          </div>

          {/* SMS Notifications */}
          <div 
            className="rounded-xl p-6"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ background: smsEnabled ? 'var(--success-light)' : 'var(--neutral-100)' }}
                >
                  <svg 
                    className="w-6 h-6" 
                    style={{ color: smsEnabled ? 'var(--success)' : 'var(--text-muted)' }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display text-base font-600" style={{ color: 'var(--text-primary)' }}>
                    SMS notifications
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Text alerts
                  </p>
                </div>
              </div>
              {smsEnabled && (
                <span 
                  className="px-3 py-1 text-xs font-600 rounded-lg"
                  style={{ background: 'var(--success-light)', color: 'var(--success)' }}
                >
                  Enabled
                </span>
              )}
            </div>
            <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
              Send text message alerts for help desk tickets, approval requests, and job updates.
            </p>
            
            {!smsEnabled ? (
              <button
                onClick={() => {
                  setSmsEnabled(true);
                  toast.success('SMS notifications enabled', {
                    description: 'Configure which alerts to receive below.',
                  });
                }}
                className="w-full px-4 py-2 rounded-lg font-600 text-sm text-white transition-colors"
                style={{ background: 'var(--success)' }}
              >
                Enable SMS alerts
              </button>
            ) : (
              <div className="space-y-3">
                <div 
                  className="p-3 rounded-lg"
                  style={{ background: 'var(--surface-base)' }}
                >
                  <div className="space-y-3">
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-sm" style={{ color: 'var(--text-primary)' }}>Help desk tickets</span>
                      <button
                        onClick={() => setSmsSettings(s => ({ ...s, helpDeskTickets: !s.helpDeskTickets }))}
                        className="w-11 h-6 rounded-full transition-colors relative"
                        style={{ background: smsSettings.helpDeskTickets ? 'var(--success)' : 'var(--neutral-300)' }}
                      >
                        <div 
                          className="w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all shadow-sm"
                          style={{ left: smsSettings.helpDeskTickets ? '22px' : '2px' }}
                        />
                      </button>
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-sm" style={{ color: 'var(--text-primary)' }}>Approval requests</span>
                      <button
                        onClick={() => setSmsSettings(s => ({ ...s, approvalRequests: !s.approvalRequests }))}
                        className="w-11 h-6 rounded-full transition-colors relative"
                        style={{ background: smsSettings.approvalRequests ? 'var(--success)' : 'var(--neutral-300)' }}
                      >
                        <div 
                          className="w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all shadow-sm"
                          style={{ left: smsSettings.approvalRequests ? '22px' : '2px' }}
                        />
                      </button>
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-sm" style={{ color: 'var(--text-primary)' }}>Job updates</span>
                      <button
                        onClick={() => setSmsSettings(s => ({ ...s, jobUpdates: !s.jobUpdates }))}
                        className="w-11 h-6 rounded-full transition-colors relative"
                        style={{ background: smsSettings.jobUpdates ? 'var(--success)' : 'var(--neutral-300)' }}
                      >
                        <div 
                          className="w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all shadow-sm"
                          style={{ left: smsSettings.jobUpdates ? '22px' : '2px' }}
                        />
                      </button>
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-sm" style={{ color: 'var(--text-primary)' }}>Time reminders</span>
                      <button
                        onClick={() => setSmsSettings(s => ({ ...s, timeReminders: !s.timeReminders }))}
                        className="w-11 h-6 rounded-full transition-colors relative"
                        style={{ background: smsSettings.timeReminders ? 'var(--success)' : 'var(--neutral-300)' }}
                      >
                        <div 
                          className="w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all shadow-sm"
                          style={{ left: smsSettings.timeReminders ? '22px' : '2px' }}
                        />
                      </button>
                    </label>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSmsEnabled(false);
                    toast.info('SMS notifications disabled');
                  }}
                  className="w-full px-4 py-2 rounded-lg font-600 text-sm transition-colors"
                  style={{ background: 'var(--neutral-100)', color: 'var(--text-primary)' }}
                >
                  Disable SMS
                </button>
              </div>
            )}
          </div>

          {/* Webhook API */}
          <div 
            className="rounded-xl p-6"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ background: 'var(--purple-100)' }}
                >
                  <svg 
                    className="w-6 h-6" 
                    style={{ color: 'var(--purple-600)' }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display text-base font-600" style={{ color: 'var(--text-primary)' }}>
                    Webhooks & API
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Custom integrations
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
              Build custom integrations with webhooks and a REST API for advanced automation.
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
