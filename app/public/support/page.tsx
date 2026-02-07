'use client';

import { useState, useRef } from 'react';
import { toast } from 'sonner';

interface Attachment {
  name: string;
  size: number;
  type: string;
}

export default function SupportPage() {
  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    description: '',
    urgency: 'normal',
  });
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');
  const [jobNumber, setJobNumber] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newAttachments: Attachment[] = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        // Limit file size to 10MB
        if (file.size <= 10 * 1024 * 1024) {
          newAttachments.push({
            name: file.name,
            size: file.size,
            type: file.type,
          });
        } else {
          toast.error('File too large', {
            description: `${file.name} exceeds the 10MB limit.`,
          });
        }
      }
      setAttachments([...attachments, ...newAttachments]);
    }
    // Reset input so the same file can be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.subject || !formData.description) return;

    setSubmitting(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));
    
    // Generate mock ticket number
    const ticketNum = `HD-2026-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;
    setTicketNumber(ticketNum);
    
    // Auto-generate job number (QWAQ format like Bruce mentioned)
    const jobNum = `QWAQ-${String(Date.now()).slice(-6)}`;
    setJobNumber(jobNum);
    
    setSubmitting(false);
    setSubmitted(true);
    
    toast.success('Support ticket submitted', {
      description: `Ticket ${ticketNum} has been created with job ${jobNum}. Check your email for confirmation.`,
    });
  };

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
            Request submitted
          </h1>
          
          {/* Ticket and Job Numbers */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <div className="text-center">
              <p className="text-sm mb-1" style={{ color: 'var(--text-muted)' }}>Ticket Number</p>
              <p 
                className="font-display text-xl font-700 px-5 py-2 rounded-xl"
                style={{ background: 'var(--navy-100)', color: 'var(--navy-700)' }}
              >
                {ticketNumber}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm mb-1" style={{ color: 'var(--text-muted)' }}>Job Number</p>
              <p 
                className="font-display text-xl font-700 px-5 py-2 rounded-xl"
                style={{ background: 'var(--orange-100)', color: 'var(--orange-700)' }}
              >
                {jobNumber}
              </p>
            </div>
          </div>

          {/* Auto-created job badge */}
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: 'var(--success-light)', color: 'var(--success)' }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-sm font-600">Service job automatically created</span>
          </div>

          {/* Email confirmation sent */}
          <div 
            className="p-4 rounded-xl mb-8 text-left"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-start gap-3">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--navy-100)' }}
              >
                <svg className="w-5 h-5" style={{ color: 'var(--navy-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="font-600 mb-1" style={{ color: 'var(--text-primary)' }}>Confirmation email sent</p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  We've sent a confirmation to <strong>{formData.email}</strong> with your ticket and job numbers.
                </p>
              </div>
            </div>
          </div>

          {/* What happens next */}
          <div 
            className="p-5 rounded-xl mb-8 text-left"
            style={{ background: 'var(--neutral-50)', border: '1px solid var(--border-subtle)' }}
          >
            <p className="font-600 mb-3" style={{ color: 'var(--text-primary)' }}>What happens next:</p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div 
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-700 text-white"
                  style={{ background: 'var(--orange-500)' }}
                >
                  1
                </div>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Our office manager is notified and will review your request
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div 
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-700 text-white"
                  style={{ background: 'var(--orange-500)' }}
                >
                  2
                </div>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  A technician will be assigned to your service job
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div 
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-700 text-white"
                  style={{ background: 'var(--orange-500)' }}
                >
                  3
                </div>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  You'll receive an email when the technician is scheduled
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setSubmitted(false);
              setFormData({ email: '', subject: '', description: '', urgency: 'normal' });
              setAttachments([]);
              setJobNumber('');
              setTicketNumber('');
            }}
            className="px-6 py-3 rounded-lg font-600 transition-colors"
            style={{ 
              background: 'var(--neutral-100)',
              color: 'var(--text-primary)'
            }}
          >
            Submit another request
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
            Let us resolve your issue
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)' }}>
            Submit a service request and our team will respond within one business day.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="px-6 py-16">
        <div className="max-w-xl mx-auto">
          <div 
            className="p-8 rounded-2xl"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <h2 
              className="font-display text-xl font-600 mb-6"
              style={{ color: 'var(--text-primary)' }}
            >
              Submit a support request
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label 
                  className="block text-sm font-500 mb-2"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Email address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-lg"
                  style={{ 
                    background: 'var(--neutral-100)', 
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)'
                  }}
                />
                <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                  We'll use this to send updates about your request.
                </p>
              </div>

              <div>
                <label 
                  className="block text-sm font-500 mb-2"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Subject *
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={e => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Brief description of the issue"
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
                  Description *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Please describe the issue in detail. Include any relevant information such as location, system type, and when the problem started."
                  className="w-full px-4 py-3 rounded-lg resize-none"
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
                  Urgency
                </label>
                <select
                  value={formData.urgency}
                  onChange={e => setFormData({ ...formData, urgency: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg"
                  style={{ 
                    background: 'var(--neutral-100)', 
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)'
                  }}
                >
                  <option value="low">Low - General inquiry or scheduled maintenance</option>
                  <option value="normal">Normal - System issue but not critical</option>
                  <option value="high">High - System down or severely impacted</option>
                  <option value="emergency">Emergency - Patient safety or critical system failure</option>
                </select>
              </div>

              {/* Attachments */}
              <div>
                <label 
                  className="block text-sm font-500 mb-2"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Attachments
                </label>
                
                {/* Attachment list */}
                {attachments.length > 0 && (
                  <div className="mb-3 space-y-2">
                    {attachments.map((file, index) => (
                      <div 
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg"
                        style={{ background: 'var(--neutral-100)', border: '1px solid var(--border-subtle)' }}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <svg className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--navy-500)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <div className="min-w-0">
                            <p className="text-sm font-500 truncate" style={{ color: 'var(--text-primary)' }}>
                              {file.name}
                            </p>
                            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeAttachment(index)}
                          className="p-1 rounded transition-colors"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Upload button */}
                <div 
                  className="p-4 rounded-lg text-center cursor-pointer transition-colors"
                  style={{ 
                    background: 'var(--neutral-50)', 
                    border: '2px dashed var(--border-default)'
                  }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.dwg"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <svg className="w-8 h-8 mx-auto mb-2" style={{ color: 'var(--text-muted)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="text-sm font-500 mb-1" style={{ color: 'var(--text-secondary)' }}>
                    Click to upload files
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Photos, drawings, documents (max 10MB each)
                  </p>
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
                  <>
                    Submit request
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* FAQ */}
          <div className="mt-12">
            <h3 
              className="font-display text-lg font-600 mb-6"
              style={{ color: 'var(--text-primary)' }}
            >
              Frequently asked questions
            </h3>
            <div className="space-y-4">
              <div 
                className="p-4 rounded-xl"
                style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
              >
                <p className="font-600 mb-1" style={{ color: 'var(--text-primary)' }}>
                  What is your response time?
                </p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  We aim to respond to all requests within one business day. Emergency requests are prioritized and typically receive a response within 4 hours during business hours.
                </p>
              </div>
              <div 
                className="p-4 rounded-xl"
                style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
              >
                <p className="font-600 mb-1" style={{ color: 'var(--text-primary)' }}>
                  How will I be updated on my request?
                </p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  You'll receive email updates at each stage: when we receive your request, when a technician is assigned, and when the work is completed.
                </p>
              </div>
              <div 
                className="p-4 rounded-xl"
                style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
              >
                <p className="font-600 mb-1" style={{ color: 'var(--text-primary)' }}>
                  What if I need emergency service?
                </p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  For emergencies, please call us directly at 717-786-4185. Mark your request as "Emergency" and we'll prioritize it immediately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
