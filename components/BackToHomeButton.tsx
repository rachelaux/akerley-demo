'use client';

import { useDemoContext } from './DemoProvider';

export default function BackToHomeButton() {
  const { clearRole } = useDemoContext();

  return (
    <button
      onClick={clearRole}
      className="fixed top-4 left-4 z-50 flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700"
      title="Exit demo"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
      </svg>
      <span>Exit</span>
    </button>
  );
}
