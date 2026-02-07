'use client';

import Link from 'next/link';

export default function PublicAbout() {
  return (
    <>
      {/* Hero section */}
      <section 
        className="px-6 py-24"
        style={{ 
          background: 'linear-gradient(to bottom, var(--navy-800), var(--navy-700))'
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p 
            className="text-sm font-600 tracking-wider uppercase mb-4"
            style={{ color: 'var(--orange-400)' }}
          >
            Keeping you connected since 2005
          </p>
          <h1 
            className="font-display text-5xl font-700 mb-6 text-white"
          >
            Your experts in technology, specializing in healthcare
          </h1>
          <p 
            className="text-xl mb-8"
            style={{ color: 'rgba(255,255,255,0.8)' }}
          >
            Full-service design, installation, and maintenance of voice and data networks.<br />Hill-Rom certified. HIPAA compliant.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/public/support"
              className="px-6 py-3 rounded-lg font-600 text-white transition-colors"
              style={{ background: 'var(--orange-500)' }}
            >
              Request service
            </Link>
            <Link
              href="/public/careers"
              className="px-6 py-3 rounded-lg font-600 transition-colors"
              style={{ 
                background: 'rgba(255,255,255,0.1)',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              Join our team
            </Link>
          </div>
        </div>
      </section>

      {/* Services section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 
            className="font-display text-3xl font-700 mb-4 text-center"
            style={{ color: 'var(--text-primary)' }}
          >
            What we do
          </h2>
          <p 
            className="text-center mb-12 max-w-2xl mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            Expert design, installation, and maintenance of voice and data networks. We listen to your needs and customize solutions for your specific requirements.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Structured Cabling & Fiber */}
            <div 
              className="p-8 rounded-2xl"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ background: 'var(--navy-100)' }}
              >
                <svg className="w-7 h-7" style={{ color: 'var(--navy-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-600 mb-3" style={{ color: 'var(--text-primary)' }}>
                Structured cabling & fiber
              </h3>
              <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                Voice and data network design, installation, and certification. Single and multi-mode fiber optic systems for short runs or multi-building connections.
              </p>
              <ul className="space-y-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                <li>• Cat 6/6A networks</li>
                <li>• Fiber optics</li>
                <li>• Data centers</li>
                <li>• Cable testing & certification</li>
              </ul>
            </div>

            {/* Nurse Call Systems */}
            <div 
              className="p-8 rounded-2xl"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ background: 'var(--orange-100)' }}
              >
                <svg className="w-7 h-7" style={{ color: 'var(--orange-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-600 mb-3" style={{ color: 'var(--text-primary)' }}>
                Nurse call systems
              </h3>
              <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                As a Hill-Rom Certified Installer, we handle large-scale nurse call installations while ensuring patient care flow is never interrupted. ICRA equipment and procedures provided.
              </p>
              <ul className="space-y-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                <li>• Hill-Rom certified</li>
                <li>• HIPAA compliant team</li>
                <li>• Large & small scale systems</li>
                <li>• Healthcare specialists</li>
              </ul>
            </div>

            {/* Paging & Sound */}
            <div 
              className="p-8 rounded-2xl"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ background: 'var(--success-light)' }}
              >
                <svg className="w-7 h-7" style={{ color: 'var(--success)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-600 mb-3" style={{ color: 'var(--text-primary)' }}>
                Paging & sound systems
              </h3>
              <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                Complete solutions for overhead paging, background music, and privacy systems tailored to your facility's specific needs.
              </p>
              <ul className="space-y-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                <li>• Overhead paging</li>
                <li>• Background music</li>
                <li>• White noise & sound masking</li>
                <li>• School intercoms</li>
              </ul>
            </div>

            {/* Security & Infrastructure */}
            <div 
              className="p-8 rounded-2xl"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ background: 'var(--neutral-200)' }}
              >
                <svg className="w-7 h-7" style={{ color: 'var(--neutral-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-600 mb-3" style={{ color: 'var(--text-primary)' }}>
                Security & infrastructure
              </h3>
              <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                Protect your physical assets with camera systems, secure enclosures, and proper rack infrastructure for your equipment.
              </p>
              <ul className="space-y-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                <li>• Security cameras</li>
                <li>• Remote viewing setup</li>
                <li>• Racks & enclosures</li>
                <li>• Server rooms</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section 
        className="px-6 py-20"
        style={{ background: 'var(--neutral-100)' }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 
            className="font-display text-3xl font-700 mb-4 text-center"
            style={{ color: 'var(--text-primary)' }}
          >
            Our process
          </h2>
          <p 
            className="text-center mb-12 max-w-2xl mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            From initial consultation to final implementation, we partner with you at every step.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: 'var(--orange-500)' }}
              >
                <span className="text-white font-700 text-xl">1</span>
              </div>
              <h3 className="font-display text-lg font-600 mb-2" style={{ color: 'var(--text-primary)' }}>
                Listen
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                We take time to understand your specific needs. Being a good listener builds trust and confidence.
              </p>
            </div>

            <div className="text-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: 'var(--navy-600)' }}
              >
                <span className="text-white font-700 text-xl">2</span>
              </div>
              <h3 className="font-display text-lg font-600 mb-2" style={{ color: 'var(--text-primary)' }}>
                Design
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Our staff partners with you to create a solution that meets your voice and data requirements.
              </p>
            </div>

            <div className="text-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: 'var(--success)' }}
              >
                <span className="text-white font-700 text-xl">3</span>
              </div>
              <h3 className="font-display text-lg font-600 mb-2" style={{ color: 'var(--text-primary)' }}>
                Install
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Our skilled technicians are trained to the highest standard, leaving behind an orderly workspace.
              </p>
            </div>

            <div className="text-center">
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: 'var(--orange-600)' }}
              >
                <span className="text-white font-700 text-xl">4</span>
              </div>
              <h3 className="font-display text-lg font-600 mb-2" style={{ color: 'var(--text-primary)' }}>
                Implement
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                We ensure manageability and infrastructure requirements are met to improve your overall performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About / Founder */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <div 
            className="p-8 md:p-12 rounded-2xl"
            style={{ background: 'var(--navy-50)', border: '1px solid var(--navy-200)' }}
          >
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div 
                className="w-24 h-24 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--navy-600)' }}
              >
                <span className="text-white font-700 text-3xl">BA</span>
              </div>
              <div>
                <h3 className="font-display text-2xl font-600 mb-2" style={{ color: 'var(--text-primary)' }}>
                  Founded by Bruce Akerley
                </h3>
                <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                  With over 30 years of experience in technology and telecommunications, Bruce has developed relationships with leading vendors in healthcare and commercial sectors. His ability to coordinate with multiple contractors and manage complex projects makes Akerley Technologies unique in the industry.
                </p>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  Serving clients throughout Pennsylvania since 2005
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact Banner */}
      <section className="px-6 py-8">
        <div 
          className="max-w-4xl mx-auto p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ background: 'var(--navy-800)', border: '2px solid var(--navy-600)' }}
        >
          <div className="flex items-center gap-4">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'var(--orange-500)' }}
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-600 text-white opacity-80">Emergency service line</p>
              <p className="text-2xl font-700 text-white tracking-wide">(717) 786-4185</p>
            </div>
          </div>
          <p className="text-sm text-center md:text-right" style={{ color: 'rgba(255,255,255,0.7)' }}>
            Available 24/7 for urgent issues<br />
            <span style={{ color: 'var(--orange-400)' }}>Healthcare facilities prioritized</span>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-16">
        <div 
          className="max-w-4xl mx-auto p-12 rounded-2xl text-center"
          style={{ background: 'var(--orange-500)' }}
        >
          <h2 className="font-display text-3xl font-700 mb-4 text-white">
            Need help with a project?
          </h2>
          <p className="text-lg mb-8" style={{ color: 'rgba(255,255,255,0.9)' }}>
            Whether it's a new installation or a service call, we're here to help. Submit a request and we'll get back to you within one business day.
          </p>
          <Link
            href="/public/support"
            className="inline-flex items-center px-8 py-4 rounded-xl font-600 text-lg transition-colors"
            style={{ background: 'white', color: 'var(--orange-600)' }}
          >
            Submit a request
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
