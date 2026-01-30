'use client';

import { useState } from 'react';
import { useDemoContext } from './DemoProvider';

export default function DemoSelector() {
  const { setView, setShowRoleModal } = useDemoContext();
  const [hoveredCard, setHoveredCard] = useState<'mobile' | 'desktop' | null>(null);

  const handleMobileClick = () => {
    setShowRoleModal(true);
  };

  const handleDesktopClick = () => {
    setView('desktop');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Compact Header */}
      <div className="bg-[#1e3a5f] border-b-2 border-[#15293f] px-6 py-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center">
            <img 
              src="/akerley-logo.png" 
              alt="Akerley Technologies" 
              className="h-12"
            />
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
            <div className="relative h-48 bg-gradient-to-br from-[#ea580c] to-[#c2410c] flex items-center justify-center p-6">
              <svg className="w-20 h-20 opacity-90 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>

            {/* Content Section - Compact */}
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2">Mobile App</h2>
              <p className="text-gray-600 mb-4 text-sm">
                For field teams and project managers
              </p>

              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#ea580c] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm">Time tracking and T&M tickets</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#ea580c] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm">View projects and Fieldwire docs</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#ea580c] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm">Mark billing milestones from the field</span>
                </div>
              </div>

              <button
                onClick={handleMobileClick}
                className="w-full bg-[#ea580c] text-white py-3 rounded-lg font-semibold hover:bg-[#c2410c] transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Enter mobile demo</span>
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
            <div className="relative h-48 bg-gradient-to-br from-[#1e3a5f] to-[#15293f] flex items-center justify-center p-6">
              <svg className="w-20 h-20 opacity-90 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>

            {/* Content Section - Compact */}
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2">Web Dashboard</h2>
              <p className="text-gray-600 mb-4 text-sm">
                For office management and administration
              </p>

              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#ea580c] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm">Job dashboard and budget monitoring</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#ea580c] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm">Approval workflows</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#ea580c] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm">Billing workflow and project archiving</span>
                </div>
              </div>

              <button
                onClick={handleDesktopClick}
                className="w-full bg-[#1e3a5f] text-white py-3 rounded-lg font-semibold hover:bg-[#15293f] transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Enter desktop demo</span>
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
                <svg className="w-5 h-5 text-[#ea580c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <h4 className="font-semibold">Role-based access</h4>
              </div>
              <p className="text-xs text-gray-600">
                Features adapt by role: Owner, Office Manager, Project Manager, or Field Staff
              </p>
            </div>

            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <svg className="w-5 h-5 text-[#ea580c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
                <h4 className="font-semibold">Billing handoffs</h4>
              </div>
              <p className="text-xs text-gray-600">
                Field-to-office coordination for 50% and final billing milestones
              </p>
            </div>

            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <svg className="w-5 h-5 text-[#ea580c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                <h4 className="font-semibold">Fieldwire integration</h4>
              </div>
              <p className="text-xs text-gray-600">
                Quick access to project documents from the mobile app
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
