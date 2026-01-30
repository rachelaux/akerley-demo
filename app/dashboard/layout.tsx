'use client';

import BackToHomeButton from '@/components/BackToHomeButton';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BackToHomeButton />
      {children}
    </>
  );
}
