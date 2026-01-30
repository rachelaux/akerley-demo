'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentUserRole } from '@/lib/rolePermissions';

export default function MobilePage() {
  const router = useRouter();

  useEffect(() => {
    // Check if user has a role
    const role = getCurrentUserRole();

    if (role) {
      // User has role, redirect to time entry
      router.push('/mobile/time-entry');
    } else {
      // No role, redirect back to homepage for role selection
      router.push('/');
    }
  }, [router]);

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#2563eb',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div style={{
        textAlign: 'center',
        backgroundColor: 'white',
        borderRadius: '0.5rem',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        padding: '2rem',
        maxWidth: '28rem',
        width: '100%'
      }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', marginBottom: '1rem' }}>
          Spectra Mobile
        </h1>
        <p style={{ color: '#4b5563', marginBottom: '1rem' }}>
          Loading...
        </p>
      </div>
    </div>
  );
}
