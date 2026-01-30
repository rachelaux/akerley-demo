'use client';

import { useEffect } from 'react';
import BackToHomeButton from '@/components/BackToHomeButton';

export default function MobileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Hide body overflow for mobile routes
    document.body.style.overflow = 'hidden';

    return () => {
      // Restore overflow when leaving mobile routes
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <>
      <BackToHomeButton />
      {children}
    </>
  );
}
