'use client';

import { useState } from 'react';
import { mockJobs, getJobNumber } from '@/lib/mockData';
import MobileHeader from '@/components/MobileHeader';
import MobileNav from '@/components/MobileNav';
import PhoneMockup from '@/components/PhoneMockup';
import VoiceInput from '@/components/VoiceInput';

export default function MobileExpenses() {
  const [selectedJob, setSelectedJob] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [receipt, setReceipt] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const categories = ['Tools', 'Materials', 'Fuel', 'Parking', 'Meals', 'Other'];

  const handleReceiptUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setReceipt(file.name);
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSelectedJob('');
      setAmount('');
      setCategory('');
      setDescription('');
      setReceipt(null);
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ background: 'var(--surface-raised)' }}>
        <div className="text-center">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: 'var(--success)' }}
          >
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="font-display text-xl font-600 mb-2" style={{ color: 'var(--text-primary)' }}>
            Expense submitted
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>Awaiting approval</p>
        </div>
      </div>
    );
  }

  return (
    <PhoneMockup>
      <div className="relative h-full flex flex-col" style={{ background: 'var(--surface-base)' }}>
        <MobileHeader title="Expenses" />

        <div className="flex-1 overflow-y-auto pb-20 phone-content">
          <div className="p-4">
            {/* Job selection */}
            <div 
              className="rounded-xl p-4 mb-4"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                Job
              </label>
              <select
                value={selectedJob}
                onChange={(e) => setSelectedJob(e.target.value)}
                className="w-full px-4 py-3 rounded-lg font-500"
                style={{ 
                  background: 'var(--neutral-100)',
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-primary)'
                }}
              >
                <option value="">Select a job</option>
                {mockJobs.filter(j => j.status === 'active' && j.billingStatus !== 'archived').map(job => (
                  <option key={job.id} value={job.id}>
                    {getJobNumber(job.id)} - {job.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div 
              className="rounded-xl p-4 mb-4"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 rounded-lg font-500"
                style={{ 
                  background: 'var(--neutral-100)',
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-primary)'
                }}
              />
            </div>

            {/* Category */}
            <div 
              className="rounded-xl p-4 mb-4"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-lg font-500"
                style={{ 
                  background: 'var(--neutral-100)',
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-primary)'
                }}
              >
                <option value="">Select category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Amount */}
            <div 
              className="rounded-xl p-4 mb-4"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                Amount
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <span 
                    className="absolute left-4 top-1/2 -translate-y-1/2"
                    style={{ color: 'var(--text-muted)' }}
                  >$</span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 rounded-lg font-500"
                    style={{ 
                      background: 'var(--neutral-100)',
                      border: '1px solid var(--border-default)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
                <VoiceInput
                  onTranscript={(text) => {
                    const number = parseFloat(text.replace(/[^\d.]/g, ''));
                    if (!isNaN(number) && number >= 0) {
                      setAmount(number.toFixed(2));
                    }
                  }}
                  className="flex-shrink-0"
                />
              </div>
              <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                Speak the dollar amount (e.g., "25.50")
              </p>
            </div>

            {/* Description */}
            <div 
              className="rounded-xl p-4 mb-4"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                Description
              </label>
              <div className="flex gap-2">
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What was this expense for?"
                  rows={3}
                  className="flex-1 px-4 py-3 rounded-lg font-500 resize-none"
                  style={{ 
                    background: 'var(--neutral-100)',
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)'
                  }}
                />
                <VoiceInput
                  onTranscript={(text) => {
                    setDescription(text);
                  }}
                  className="flex-shrink-0 self-start"
                />
              </div>
              <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                Tap the microphone to dictate
              </p>
            </div>

            {/* Receipt upload */}
            <div 
              className="rounded-xl p-4 mb-4"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                Receipt (optional)
              </label>
              <div 
                className="rounded-lg p-6 text-center"
                style={{ border: '2px dashed var(--border-default)' }}
              >
                {receipt ? (
                  <div className="flex items-center justify-center gap-2">
                    <svg className="w-6 h-6" style={{ color: 'var(--success)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{receipt}</span>
                  </div>
                ) : (
                  <>
                    <svg 
                      className="w-12 h-12 mx-auto mb-2" 
                      style={{ color: 'var(--text-muted)' }}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Take a photo of your receipt
                    </p>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleReceiptUpload}
                  className="hidden"
                  id="receipt-upload"
                />
                <label
                  htmlFor="receipt-upload"
                  className="inline-block px-4 py-2 text-sm font-500 rounded-lg cursor-pointer transition-colors"
                  style={{ background: 'var(--neutral-100)', color: 'var(--text-primary)' }}
                >
                  {receipt ? 'Change photo' : 'Take photo'}
                </label>
              </div>
            </div>

            {/* Submit button */}
            <button
              onClick={handleSubmit}
              disabled={!selectedJob || !amount || !category || !description}
              className="w-full py-3 rounded-xl font-600 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              style={{ background: 'var(--orange-500)' }}
            >
              Submit expense
            </button>

            <p className="text-center text-sm mt-4" style={{ color: 'var(--text-muted)' }}>
              Your expense will be reviewed and approved
            </p>
          </div>
        </div>

        <MobileNav />
      </div>
    </PhoneMockup>
  );
}
