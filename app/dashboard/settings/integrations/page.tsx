'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function IntegrationsPage() {
  const [emailConnected, setEmailConnected] = useState(false);
  const [clearstoryConnected, setClearstoryConnected] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <img src="/logo.webp" alt="Spectra Electrical Construction" className="h-12 cursor-pointer" />
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard/settings/integrations"
              className="text-sm font-semibold text-gray-900"
            >
              Integrations
            </Link>
            <button className="text-sm font-medium text-gray-700 hover:text-gray-900">
              Settings
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Back Navigation */}
        <Link href="/dashboard" className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-6">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </Link>

        <h1 className="text-3xl font-bold text-gray-900 mb-2">Integrations</h1>
        <p className="text-gray-600 mb-8">Connect your external tools and services</p>

        {/* Integrations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email Integration */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Email</h3>
                  <p className="text-sm text-gray-500">Gmail, Outlook, or IMAP</p>
                </div>
              </div>
              {emailConnected && (
                <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                  Connected
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Connect your email to automatically import time sheets, expense receipts, and client communications.
            </p>
            {!emailConnected ? (
              <button
                onClick={() => setEmailConnected(true)}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Connect Email
              </button>
            ) : (
              <div className="space-y-2">
                <div className="text-sm text-gray-700">
                  <span className="font-medium">Connected:</span> user@company.com
                </div>
                <button
                  onClick={() => setEmailConnected(false)}
                  className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>

          {/* ClearStory Integration */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#03cd0c20' }}>
                  <svg className="w-6 h-6" style={{ color: '#03cd0c' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">ClearStory</h3>
                  <p className="text-sm text-gray-500">T&M integration</p>
                </div>
              </div>
              {clearstoryConnected && (
                <span className="px-3 py-1 text-xs font-medium rounded-full" style={{ backgroundColor: '#03cd0c20', color: '#03cd0c' }}>
                  Connected
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Sync time & materials tickets, labor hours, and billing data directly with ClearStory for accurate job costing.
            </p>
            {!clearstoryConnected ? (
              <button
                onClick={() => setClearstoryConnected(true)}
                className="w-full px-4 py-2 text-white rounded-lg font-medium transition-colors"
                style={{ backgroundColor: '#03cd0c' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#02b50a'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#03cd0c'}
              >
                Connect ClearStory
              </button>
            ) : (
              <div className="space-y-2">
                <div className="text-sm text-gray-700">
                  <span className="font-medium">Connected:</span> Company Account
                </div>
                <button
                  onClick={() => setClearstoryConnected(false)}
                  className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>

          {/* Coming Soon Integrations */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 border-dashed p-6 opacity-60">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-700">Procore</h3>
                <p className="text-sm text-gray-500">Coming soon</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Project management integration for construction workflows.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 border-dashed p-6 opacity-60">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-700">Google Calendar</h3>
                <p className="text-sm text-gray-500">Coming soon</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Sync job schedules and deadlines with your calendar.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
