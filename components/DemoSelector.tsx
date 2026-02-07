'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDemoContext } from './DemoProvider';

export default function DemoSelector() {
  const router = useRouter();
  const { setView, setShowRoleModal } = useDemoContext();
  const [hoveredCard, setHoveredCard] = useState<'mobile' | 'desktop' | 'website' | null>(null);

  const handleMobileClick = () => {
    setShowRoleModal(true);
  };

  const handleDesktopClick = () => {
    setView('desktop');
  };

  const handleWebsiteClick = () => {
    router.push('/public');
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--surface-base)' }}>
      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-lg">
          {/* Logo */}
          <div className="mb-12 text-center">
            <img 
              src="/Akerley-Tech-Logo-Modern-Blue.svg" 
              alt="Akerley Technologies" 
              className="h-24 lg:h-32 mx-auto mb-8"
            />
            <h1 
              className="font-display text-fluid-lg font-700 tracking-tight mb-4"
              style={{ color: 'var(--navy-800)' }}
            >
              Field operations, streamlined.
            </h1>
            <p 
              className="text-lg max-w-md mx-auto"
              style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}
            >
              Coordinate billing, track time, and manage jobs from anywhere.
            </p>
          </div>

          {/* Entry options */}
          <div className="space-y-4">
            {/* Mobile app */}
            <button
              onClick={handleMobileClick}
              onMouseEnter={() => setHoveredCard('mobile')}
              onMouseLeave={() => setHoveredCard(null)}
              className="w-full group flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-200"
              style={{ 
                background: hoveredCard === 'mobile' ? 'var(--orange-50)' : 'var(--surface-raised)',
                border: `1px solid ${hoveredCard === 'mobile' ? 'var(--orange-200)' : 'var(--border-subtle)'}`,
              }}
            >
              <span 
                className="flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-200"
                style={{ 
                  background: hoveredCard === 'mobile' ? 'var(--orange-500)' : 'var(--navy-800)',
                }}
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </span>
              <span className="flex-1">
                <span 
                  className="block font-display text-base font-600 mb-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Mobile app
                </span>
                <span 
                  className="block text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Field teams & managers
                </span>
              </span>
              <svg 
                className="w-4 h-4 transition-transform duration-200"
                style={{ 
                  color: 'var(--text-muted)',
                  transform: hoveredCard === 'mobile' ? 'translateX(4px)' : 'translateX(0)'
                }}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Web dashboard */}
            <button
              onClick={handleDesktopClick}
              onMouseEnter={() => setHoveredCard('desktop')}
              onMouseLeave={() => setHoveredCard(null)}
              className="w-full group flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-200"
              style={{ 
                background: hoveredCard === 'desktop' ? 'var(--orange-50)' : 'var(--surface-raised)',
                border: `1px solid ${hoveredCard === 'desktop' ? 'var(--orange-200)' : 'var(--border-subtle)'}`,
              }}
            >
              <span 
                className="flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-200"
                style={{ 
                  background: hoveredCard === 'desktop' ? 'var(--orange-500)' : 'var(--navy-800)',
                }}
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              <span className="flex-1">
                <span 
                  className="block font-display text-base font-600 mb-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Web dashboard
                </span>
                <span 
                  className="block text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Office management & billing
                </span>
              </span>
              <svg 
                className="w-4 h-4 transition-transform duration-200"
                style={{ 
                  color: 'var(--text-muted)',
                  transform: hoveredCard === 'desktop' ? 'translateX(4px)' : 'translateX(0)'
                }}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Public website */}
            <button
              onClick={handleWebsiteClick}
              onMouseEnter={() => setHoveredCard('website')}
              onMouseLeave={() => setHoveredCard(null)}
              className="w-full group flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-200"
              style={{ 
                background: hoveredCard === 'website' ? 'var(--orange-50)' : 'var(--surface-raised)',
                border: `1px solid ${hoveredCard === 'website' ? 'var(--orange-200)' : 'var(--border-subtle)'}`,
              }}
            >
              <span 
                className="flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-200"
                style={{ 
                  background: hoveredCard === 'website' ? 'var(--orange-500)' : 'var(--navy-800)',
                }}
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </span>
              <span className="flex-1">
                <span 
                  className="block font-display text-base font-600 mb-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Public website
                </span>
                <span 
                  className="block text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  About, support & careers
                </span>
              </span>
              <svg 
                className="w-4 h-4 transition-transform duration-200"
                style={{ 
                  color: 'var(--text-muted)',
                  transform: hoveredCard === 'website' ? 'translateX(4px)' : 'translateX(0)'
                }}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Features */}
          <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm" style={{ color: 'var(--text-muted)' }}>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ background: 'var(--orange-500)' }} />
              Billing workflow
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ background: 'var(--navy-500)' }} />
              Fieldwire
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ background: 'var(--success)' }} />
              T&M tracking
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ background: 'var(--warning)' }} />
              Help desk
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
