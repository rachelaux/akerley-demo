'use client';

import { useDemoContext } from './DemoProvider';
import { usePathname } from 'next/navigation';

interface ViewToggleProps {
  className?: string;
}

export default function ViewToggle({ className = '' }: ViewToggleProps) {
  const { currentView, setView } = useDemoContext();
  const pathname = usePathname();

  // Hide on landing page
  if (pathname === '/') {
    return null;
  }

  return (
    <div className={`fixed top-4 right-4 z-[100] inline-flex rounded-lg bg-gray-200 p-0.5 shadow-lg ${className}`}>
      <button
        onClick={() => setView('mobile')}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          currentView === 'mobile'
            ? 'bg-black text-white shadow-sm'
            : 'text-gray-700 hover:text-gray-900'
        }`}
        aria-label="Switch to mobile view"
        aria-pressed={currentView === 'mobile'}
      >
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          <span className="hidden sm:inline">Mobile</span>
        </span>
      </button>

      <button
        onClick={() => setView('desktop')}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          currentView === 'desktop'
            ? 'bg-black text-white shadow-sm'
            : 'text-gray-700 hover:text-gray-900'
        }`}
        aria-label="Switch to desktop view"
        aria-pressed={currentView === 'desktop'}
      >
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span className="hidden sm:inline">Desktop</span>
        </span>
      </button>
    </div>
  );
}
