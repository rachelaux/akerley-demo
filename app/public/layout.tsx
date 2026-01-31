'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--surface-base)' }}>
      {/* Demo banner */}
      <div 
        className="px-4 py-2 text-center text-xs font-500"
        style={{ background: 'var(--orange-500)', color: 'white' }}
      >
        <span style={{ opacity: 0.9 }}>Demo mode: </span>
        <Link href="/" className="underline font-600 hover:opacity-80 transition-opacity">
          ← Back to demo selector
        </Link>
      </div>

      {/* Public site header */}
      <header 
        className="sticky top-0 z-40 px-6 py-4"
        style={{ 
          background: 'var(--navy-800)',
        }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/public" className="flex items-center gap-3">
            <img 
              src="/akerley-logo.png" 
              alt="Akerley Technologies" 
              className="h-10"
            />
          </Link>
          <nav className="flex items-center gap-8">
            <Link
              href="/public"
              className="text-sm font-500 transition-colors"
              style={{ color: pathname === '/public' ? 'var(--orange-400)' : 'rgba(255,255,255,0.8)' }}
            >
              About
            </Link>
            <Link
              href="/public/support"
              className="text-sm font-500 transition-colors"
              style={{ color: pathname === '/public/support' ? 'var(--orange-400)' : 'rgba(255,255,255,0.8)' }}
            >
              Support
            </Link>
            <Link
              href="/public/careers"
              className="text-sm font-500 transition-colors"
              style={{ color: pathname === '/public/careers' ? 'var(--orange-400)' : 'rgba(255,255,255,0.8)' }}
            >
              Careers
            </Link>
            <Link
              href="/"
              className="px-4 py-2 rounded-lg font-600 text-sm text-white transition-colors"
              style={{ background: 'var(--orange-500)' }}
            >
              Employee login
            </Link>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer 
        className="px-6 py-8"
        style={{ background: 'var(--navy-900)' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <img 
                src="/akerley-logo.png" 
                alt="Akerley Technologies" 
                className="h-8 mb-4"
              />
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Low voltage cabling, nurse call systems, paging systems, and structured data networks for healthcare, education, and commercial facilities.
              </p>
            </div>
            <div>
              <h4 className="font-600 mb-4 text-white">Contact</h4>
              <div className="space-y-2 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                <p>PO Box 402</p>
                <p>Quarryville, PA 17566</p>
                <p>info@akerley.net</p>
                <p>717-786-4185</p>
              </div>
            </div>
            <div>
              <h4 className="font-600 mb-4 text-white">Quick links</h4>
              <div className="space-y-2 text-sm">
                <Link href="/public/support" style={{ color: 'rgba(255,255,255,0.6)' }} className="block hover:text-white transition-colors">
                  Submit a support ticket
                </Link>
                <Link href="/public/careers" style={{ color: 'rgba(255,255,255,0.6)' }} className="block hover:text-white transition-colors">
                  Job opportunities
                </Link>
              </div>
            </div>
          </div>
          <div 
            className="pt-6 text-sm text-center"
            style={{ borderTop: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.4)' }}
          >
            © {new Date().getFullYear()} Akerley Technologies. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
