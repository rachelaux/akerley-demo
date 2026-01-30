'use client';

import { useState } from 'react';
import { useDemoContext } from './DemoProvider';
import Image from 'next/image';

export default function DemoSelector() {
  const { setView, setShowRoleModal } = useDemoContext();
  const [hoveredCard, setHoveredCard] = useState<'mobile' | 'desktop' | null>(null);

  const handleMobileClick = () => {
    console.log('Mobile button clicked, setting showRoleModal to true');
    setShowRoleModal(true);
  };

  const handleDesktopClick = () => {
    setView('desktop');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Compact Header */}
      <div className="bg-white border-b-2 border-gray-200 px-6 py-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center">
            <img src="/logo.webp" alt="Spectra Electrical Construction" className="h-16" />
          </div>
        </div>
      </div>

      {/* Main Content - Compact and Above Fold */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Mobile Card - Compact */}
          <div
            className={`relative bg-white rounded-xl shadow-xl overflow-hidden transition-all duration-300 ${
              hoveredCard === 'mobile' ? 'transform scale-105 shadow-2xl' : ''
            }`}
            onMouseEnter={() => setHoveredCard('mobile')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Preview Image Section - Smaller */}
            <div className="relative h-48 bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center p-6">
              <svg className="w-20 h-20 opacity-90 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>

            {/* Content Section - Compact */}
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2">Mobile App</h2>
              <p className="text-gray-600 mb-4 text-sm">
                For field teams, foremen, and contractors
              </p>

              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm">Time tracking for individuals and crews</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm">T&M tickets with signatures</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm">Expense tracking with receipt attachment</span>
                </div>
              </div>

              <button
                onClick={handleMobileClick}
                className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Enter Mobile Demo</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Desktop Card - Compact */}
          <div
            className={`relative bg-white rounded-xl shadow-xl overflow-hidden transition-all duration-300 ${
              hoveredCard === 'desktop' ? 'transform scale-105 shadow-2xl' : ''
            }`}
            onMouseEnter={() => setHoveredCard('desktop')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Preview Image Section - Smaller */}
            <div className="relative h-48 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center p-6">
              <svg className="w-20 h-20 opacity-90 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>

            {/* Content Section - Compact */}
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2">Web Dashboard</h2>
              <p className="text-gray-600 mb-4 text-sm">
                For the business owner and project managers
              </p>

              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm">Job dashboard & budget monitoring</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm">Approval workflows</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm">Smart voice forms</span>
                </div>
              </div>

              <button
                onClick={handleDesktopClick}
                className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Enter Desktop Demo</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Info Section - More Compact */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <h4 className="font-semibold">Role-Based Access</h4>
              </div>
              <p className="text-xs text-gray-600">
                Mobile features adapt by role: Owner, PM, Foreman, Crew, or Contractor
              </p>
            </div>

            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                <h4 className="font-semibold">Easy Navigation</h4>
              </div>
              <p className="text-xs text-gray-600">
                Return to this page anytime to switch between mobile and desktop views
              </p>
            </div>

            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                <h4 className="font-semibold">Demo Data</h4>
              </div>
              <p className="text-xs text-gray-600">
                All data is simulated for demonstration purposes
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
