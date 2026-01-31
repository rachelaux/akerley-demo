'use client';

import { useState } from 'react';
import { toast } from 'sonner';

const jobListings = [
  {
    id: '1',
    title: 'Low Voltage Technician',
    type: 'Full-time',
    location: 'Chester County, PA',
    description: 'Install and service nurse call systems, structured cabling, and paging systems in healthcare and commercial facilities.',
    requirements: [
      '2+ years experience in low voltage installation',
      'Knowledge of Cat 5e/Cat 6/6A cabling',
      'Clean driving record',
      'Ability to pass background check',
    ],
  },
  {
    id: '2',
    title: 'Project Manager',
    type: 'Full-time',
    location: 'Chester County, PA',
    description: 'Manage installation projects from start to finish, coordinate with clients, and oversee field crews.',
    requirements: [
      '5+ years experience in low voltage or construction',
      'Strong project management skills',
      'Experience with Fieldwire or similar PM tools',
      'Excellent communication skills',
    ],
  },
  {
    id: '3',
    title: 'Apprentice Technician',
    type: 'Full-time',
    location: 'Chester County, PA',
    description: 'Entry-level position to learn low voltage installation under experienced technicians. Training provided.',
    requirements: [
      'High school diploma or equivalent',
      'Mechanical aptitude',
      'Willingness to learn',
      'Reliable transportation',
    ],
  },
];

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [showApplication, setShowApplication] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    availability: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;

    setSubmitting(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));
    
    setSubmitting(false);
    setSubmitted(true);
    
    toast.success('Application submitted', {
      description: 'Check your email for a copy of the employee handbook.',
    });
  };

  const job = selectedJob ? jobListings.find(j => j.id === selectedJob) : null;

  if (submitted) {
    return (
      <div className="px-6 py-20">
        <div className="max-w-xl mx-auto text-center">
          <div 
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8"
            style={{ background: 'var(--success-light)' }}
          >
            <svg className="w-10 h-10" style={{ color: 'var(--success)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 
            className="font-display text-3xl font-700 mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            Application submitted!
          </h1>
          <p className="text-lg mb-2" style={{ color: 'var(--text-secondary)' }}>
            Thank you for your interest in joining Akerley Technologies.
          </p>
          <p className="mb-4" style={{ color: 'var(--text-muted)' }}>
            We've sent a copy of our employee handbook to <strong>{formData.email}</strong>.
          </p>
          <div 
            className="p-4 rounded-xl mb-8"
            style={{ background: 'var(--navy-50)' }}
          >
            <p className="text-sm" style={{ color: 'var(--navy-700)' }}>
              <strong>What's next?</strong> Our hiring team will review your application and contact you within 5 business days if your qualifications match our needs.
            </p>
          </div>
          <button
            onClick={() => {
              setSubmitted(false);
              setShowApplication(false);
              setSelectedJob(null);
              setFormData({ name: '', email: '', phone: '', experience: '', availability: '', message: '' });
            }}
            className="px-6 py-3 rounded-lg font-600 transition-colors"
            style={{ 
              background: 'var(--neutral-100)',
              color: 'var(--text-primary)'
            }}
          >
            View other positions
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero */}
      <section 
        className="px-6 py-16"
        style={{ background: 'var(--navy-800)' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-display text-4xl font-700 mb-4 text-white">
            Join our team
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)' }}>
            We're always looking for skilled technicians and project managers to help us deliver excellent service to our clients.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          {!showApplication ? (
            <>
              <div className="mb-8">
                <h2 
                  className="font-display text-2xl font-600 mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Open positions
                </h2>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Click on a position to learn more and apply.
                </p>
              </div>

              <div className="space-y-4">
                {jobListings.map(listing => (
                  <div key={listing.id}>
                    <button
                      onClick={() => setSelectedJob(selectedJob === listing.id ? null : listing.id)}
                      className="w-full text-left p-6 rounded-xl transition-all"
                      style={{ 
                        background: 'var(--surface-raised)', 
                        border: `1px solid ${selectedJob === listing.id ? 'var(--orange-300)' : 'var(--border-subtle)'}`
                      }}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 
                            className="font-display text-lg font-600 mb-1"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {listing.title}
                          </h3>
                          <div className="flex items-center gap-4">
                            <span 
                              className="text-sm px-3 py-1 rounded-full"
                              style={{ background: 'var(--navy-100)', color: 'var(--navy-700)' }}
                            >
                              {listing.type}
                            </span>
                            <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                              {listing.location}
                            </span>
                          </div>
                        </div>
                        <svg 
                          className="w-5 h-5 transition-transform flex-shrink-0"
                          style={{ 
                            color: 'var(--text-muted)',
                            transform: selectedJob === listing.id ? 'rotate(180deg)' : 'rotate(0deg)'
                          }}
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </button>

                    {selectedJob === listing.id && (
                      <div 
                        className="mt-2 p-6 rounded-xl"
                        style={{ background: 'var(--neutral-50)', border: '1px solid var(--border-subtle)' }}
                      >
                        <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                          {listing.description}
                        </p>
                        <h4 className="font-600 mb-2" style={{ color: 'var(--text-primary)' }}>
                          Requirements:
                        </h4>
                        <ul className="space-y-1 mb-6">
                          {listing.requirements.map((req, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                              <svg className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--success)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {req}
                            </li>
                          ))}
                        </ul>
                        <button
                          onClick={() => setShowApplication(true)}
                          className="px-6 py-3 rounded-lg font-600 text-white transition-colors"
                          style={{ background: 'var(--orange-500)' }}
                        >
                          Apply for this position
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Why work with us */}
              <div className="mt-16">
                <h2 
                  className="font-display text-2xl font-600 mb-8 text-center"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Why work at Akerley Technologies
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div 
                    className="p-6 rounded-xl text-center"
                    style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
                  >
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                      style={{ background: 'var(--success-light)' }}
                    >
                      <svg className="w-6 h-6" style={{ color: 'var(--success)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="font-600 mb-2" style={{ color: 'var(--text-primary)' }}>Competitive pay</h3>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Industry-leading wages with regular performance reviews.</p>
                  </div>
                  <div 
                    className="p-6 rounded-xl text-center"
                    style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
                  >
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                      style={{ background: 'var(--orange-100)' }}
                    >
                      <svg className="w-6 h-6" style={{ color: 'var(--orange-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                    </div>
                    <h3 className="font-600 mb-2" style={{ color: 'var(--text-primary)' }}>Training & growth</h3>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Field training, certifications, and career advancement.</p>
                  </div>
                  <div 
                    className="p-6 rounded-xl text-center"
                    style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
                  >
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                      style={{ background: 'var(--navy-100)' }}
                    >
                      <svg className="w-6 h-6" style={{ color: 'var(--navy-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <h3 className="font-600 mb-2" style={{ color: 'var(--text-primary)' }}>Team culture</h3>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Family-owned company with a supportive team environment.</p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <button
                onClick={() => setShowApplication(false)}
                className="flex items-center gap-2 text-sm font-500 mb-8"
                style={{ color: 'var(--text-secondary)' }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to listings
              </button>

              <div 
                className="p-8 rounded-2xl"
                style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
              >
                <h2 
                  className="font-display text-xl font-600 mb-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Apply for: {job?.title}
                </h2>
                <p className="mb-6" style={{ color: 'var(--text-muted)' }}>
                  Fill out the form below and we'll be in touch.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label 
                        className="block text-sm font-500 mb-2"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Full name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg"
                        style={{ 
                          background: 'var(--neutral-100)', 
                          border: '1px solid var(--border-default)',
                          color: 'var(--text-primary)'
                        }}
                      />
                    </div>
                    <div>
                      <label 
                        className="block text-sm font-500 mb-2"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg"
                        style={{ 
                          background: 'var(--neutral-100)', 
                          border: '1px solid var(--border-default)',
                          color: 'var(--text-primary)'
                        }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label 
                        className="block text-sm font-500 mb-2"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg"
                        style={{ 
                          background: 'var(--neutral-100)', 
                          border: '1px solid var(--border-default)',
                          color: 'var(--text-primary)'
                        }}
                      />
                    </div>
                    <div>
                      <label 
                        className="block text-sm font-500 mb-2"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Years of experience
                      </label>
                      <select
                        value={formData.experience}
                        onChange={e => setFormData({ ...formData, experience: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg"
                        style={{ 
                          background: 'var(--neutral-100)', 
                          border: '1px solid var(--border-default)',
                          color: 'var(--text-primary)'
                        }}
                      >
                        <option value="">Select</option>
                        <option value="0-1">0-1 years</option>
                        <option value="1-3">1-3 years</option>
                        <option value="3-5">3-5 years</option>
                        <option value="5+">5+ years</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label 
                      className="block text-sm font-500 mb-2"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Availability
                    </label>
                    <input
                      type="text"
                      value={formData.availability}
                      onChange={e => setFormData({ ...formData, availability: e.target.value })}
                      placeholder="When can you start?"
                      className="w-full px-4 py-3 rounded-lg"
                      style={{ 
                        background: 'var(--neutral-100)', 
                        border: '1px solid var(--border-default)',
                        color: 'var(--text-primary)'
                      }}
                    />
                  </div>

                  <div>
                    <label 
                      className="block text-sm font-500 mb-2"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Tell us about yourself
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe your relevant experience and why you're interested in this position."
                      className="w-full px-4 py-3 rounded-lg resize-none"
                      style={{ 
                        background: 'var(--neutral-100)', 
                        border: '1px solid var(--border-default)',
                        color: 'var(--text-primary)'
                      }}
                    />
                  </div>

                  <div 
                    className="p-4 rounded-lg"
                    style={{ background: 'var(--neutral-100)' }}
                  >
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                      </svg>
                      <div>
                        <p className="text-sm font-500" style={{ color: 'var(--text-secondary)' }}>
                          Resume upload coming soon
                        </p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                          For now, please email your resume to jobs@akerley.net.
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-xl font-600 text-white transition-colors flex items-center justify-center gap-2"
                    style={{ 
                      background: submitting ? 'var(--neutral-400)' : 'var(--orange-500)',
                      cursor: submitting ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {submitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: 'white', borderTopColor: 'transparent' }} />
                        Submitting...
                      </>
                    ) : (
                      'Submit application'
                    )}
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
