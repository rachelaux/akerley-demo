'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import SmartVoiceInput from '@/components/SmartVoiceInput';
import { parseJobVoiceInput } from '@/lib/voiceParser';

export default function NewJob() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);

  // Job information
  const [jobNumber, setJobNumber] = useState('');
  const [jobName, setJobName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [completionDeadline, setCompletionDeadline] = useState('');
  const [siteAddress, setSiteAddress] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const [overhead, setOverhead] = useState('');
  const [markup, setMarkup] = useState('');

  // Akerley info
  const [projectManager, setProjectManager] = useState('');
  const [bidNumber, setBidNumber] = useState('');
  const [estimator, setEstimator] = useState('');
  const [dateAwarded, setDateAwarded] = useState('');
  const [jobStatus, setJobStatus] = useState('');
  const [projectBidAmt, setProjectBidAmt] = useState('');
  const [dbMaterialToolsAmt, setDbMaterialToolsAmt] = useState('');
  const [laborAmt, setLaborAmt] = useState('');
  const [quotedMaterialSubsAmt, setQuotedMaterialSubsAmt] = useState('');
  const [rentalAmt, setRentalAmt] = useState('');
  const [generalExEquiptAmt, setGeneralExEquiptAmt] = useState('');

  // Customer / GC info
  const [customer, setCustomer] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [customerPO, setCustomerPO] = useState('');
  const [customerContactNum, setCustomerContactNum] = useState('');
  const [generalContractor, setGeneralContractor] = useState('');
  const [gcJobNumber, setGcJobNumber] = useState('');
  const [gcOfficePhone, setGcOfficePhone] = useState('');
  const [gcPM, setGcPM] = useState('');
  const [gcPMCell, setGcPMCell] = useState('');
  const [gcSuper, setGcSuper] = useState('');
  const [gcSuperCell, setGcSuperCell] = useState('');

  const handleVoiceInput = (transcript: string) => {
    const parsed = parseJobVoiceInput(transcript);
    if (parsed.jobName) setJobName(parsed.jobName);
    if (parsed.customer) setCustomer(parsed.customer);
    if (parsed.customerContact) setCustomerContact(parsed.customerContact);
    if (parsed.siteAddress) setSiteAddress(parsed.siteAddress);
    if (parsed.billingAddress) setBillingAddress(parsed.billingAddress);
    if (parsed.generalContractor) setGeneralContractor(parsed.generalContractor);
    if (parsed.gcPM) setGcPM(parsed.gcPM);
    if (parsed.gcSuper) setGcSuper(parsed.gcSuper);
    if (parsed.projectManager) setProjectManager(parsed.projectManager);
    if (parsed.estimator) setEstimator(parsed.estimator);
    if (parsed.projectBidAmt) setProjectBidAmt(parsed.projectBidAmt);
    if (parsed.laborAmt) setLaborAmt(parsed.laborAmt);
    if (parsed.overhead) setOverhead(parsed.overhead);
    if (parsed.markup) setMarkup(parsed.markup);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      router.push('/dashboard');
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--surface-base)' }}>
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
            Job created successfully
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  const inputStyle = {
    background: 'var(--neutral-100)',
    border: '1px solid var(--border-default)',
    color: 'var(--text-primary)'
  };

  const labelStyle = { color: 'var(--text-secondary)' };

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface-base)' }}>
      {/* Header */}
      <div className="px-8 py-6" style={{ background: 'var(--navy-800)' }}>
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display text-2xl font-700 text-white">Create new job</h1>
          <p className="mt-1" style={{ color: 'var(--navy-300)' }}>Akerley Technologies</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="mb-6">
          <Link
            href="/dashboard"
            className="inline-flex items-center text-sm transition-colors"
            style={{ color: 'var(--text-secondary)' }}
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to dashboard
          </Link>
        </div>

        {/* Smart voice input */}
        <SmartVoiceInput onTranscript={handleVoiceInput} />

        <form onSubmit={handleSubmit}>
          {/* Job information section */}
          <div 
            className="rounded-xl p-8 mb-6"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <h2 
              className="font-display text-xl font-600 mb-6 pb-3"
              style={{ color: 'var(--text-primary)', borderBottom: '1px solid var(--border-subtle)' }}
            >
              Job information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Job number <span style={{ color: 'var(--error)' }}>*</span>
                </label>
                <input
                  type="text"
                  required
                  value={jobNumber}
                  onChange={(e) => setJobNumber(e.target.value)}
                  placeholder="AT-2024-XXX"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Job name <span style={{ color: 'var(--error)' }}>*</span>
                </label>
                <input
                  type="text"
                  required
                  value={jobName}
                  onChange={(e) => setJobName(e.target.value)}
                  placeholder="Project name"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Start date <span style={{ color: 'var(--error)' }}>*</span>
                </label>
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Completion deadline <span style={{ color: 'var(--error)' }}>*</span>
                </label>
                <input
                  type="date"
                  required
                  value={completionDeadline}
                  onChange={(e) => setCompletionDeadline(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Site address <span style={{ color: 'var(--error)' }}>*</span>
                </label>
                <textarea
                  required
                  value={siteAddress}
                  onChange={(e) => setSiteAddress(e.target.value)}
                  rows={2}
                  placeholder="Full site address"
                  className="w-full px-4 py-3 rounded-lg font-500 resize-none"
                  style={inputStyle}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Billing address
                </label>
                <textarea
                  value={billingAddress}
                  onChange={(e) => setBillingAddress(e.target.value)}
                  rows={2}
                  placeholder="Billing address (if different from site)"
                  className="w-full px-4 py-3 rounded-lg font-500 resize-none"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Overhead %
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={overhead}
                  onChange={(e) => setOverhead(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Markup %
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={markup}
                  onChange={(e) => setMarkup(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>
            </div>

            <div 
              className="mt-6 p-4 rounded-lg"
              style={{ background: 'var(--neutral-100)' }}
            >
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                <strong>Note:</strong> Fields marked with automatic calculation will auto-populate as data is entered throughout the project lifecycle.
              </p>
            </div>
          </div>

          {/* Akerley info section */}
          <div 
            className="rounded-xl p-8 mb-6"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <h2 
              className="font-display text-xl font-600 mb-6 pb-3"
              style={{ color: 'var(--text-primary)', borderBottom: '1px solid var(--border-subtle)' }}
            >
              Akerley info
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Project manager <span style={{ color: 'var(--error)' }}>*</span>
                </label>
                <select
                  required
                  value={projectManager}
                  onChange={(e) => setProjectManager(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                >
                  <option value="">Select PM</option>
                  <option value="Bruce Akerley">Bruce Akerley</option>
                  <option value="Rich Frampton">Rich Frampton</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Estimator
                </label>
                <input
                  type="text"
                  value={estimator}
                  onChange={(e) => setEstimator(e.target.value)}
                  placeholder="Estimator name"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Bid number
                </label>
                <input
                  type="text"
                  value={bidNumber}
                  onChange={(e) => setBidNumber(e.target.value)}
                  placeholder="Bid #"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Date awarded
                </label>
                <input
                  type="date"
                  value={dateAwarded}
                  onChange={(e) => setDateAwarded(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Job status <span style={{ color: 'var(--error)' }}>*</span>
                </label>
                <select
                  required
                  value={jobStatus}
                  onChange={(e) => setJobStatus(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                >
                  <option value="">Select status</option>
                  <option value="active">Active</option>
                  <option value="on-hold">On hold</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Project bid amount <span style={{ color: 'var(--error)' }}>*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }}>$</span>
                  <input
                    type="number"
                    required
                    step="0.01"
                    value={projectBidAmt}
                    onChange={(e) => setProjectBidAmt(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 rounded-lg font-500"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  DB material & tools amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }}>$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={dbMaterialToolsAmt}
                    onChange={(e) => setDbMaterialToolsAmt(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 rounded-lg font-500"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Labor amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }}>$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={laborAmt}
                    onChange={(e) => setLaborAmt(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 rounded-lg font-500"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Quoted material & subs amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }}>$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={quotedMaterialSubsAmt}
                    onChange={(e) => setQuotedMaterialSubsAmt(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 rounded-lg font-500"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Rental amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }}>$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={rentalAmt}
                    onChange={(e) => setRentalAmt(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 rounded-lg font-500"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  General Ex & equipment amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }}>$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={generalExEquiptAmt}
                    onChange={(e) => setGeneralExEquiptAmt(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 rounded-lg font-500"
                    style={inputStyle}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Customer / GC info section */}
          <div 
            className="rounded-xl p-8 mb-6"
            style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
          >
            <h2 
              className="font-display text-xl font-600 mb-6 pb-3"
              style={{ color: 'var(--text-primary)', borderBottom: '1px solid var(--border-subtle)' }}
            >
              Customer / general contractor info
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Customer <span style={{ color: 'var(--error)' }}>*</span>
                </label>
                <input
                  type="text"
                  required
                  value={customer}
                  onChange={(e) => setCustomer(e.target.value)}
                  placeholder="Customer name"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Customer contact
                </label>
                <input
                  type="text"
                  value={customerContact}
                  onChange={(e) => setCustomerContact(e.target.value)}
                  placeholder="Contact name"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Customer PO number
                </label>
                <input
                  type="text"
                  value={customerPO}
                  onChange={(e) => setCustomerPO(e.target.value)}
                  placeholder="PO #"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Customer contact #
                </label>
                <input
                  type="tel"
                  value={customerContactNum}
                  onChange={(e) => setCustomerContactNum(e.target.value)}
                  placeholder="(XXX) XXX-XXXX"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  General contractor
                </label>
                <input
                  type="text"
                  value={generalContractor}
                  onChange={(e) => setGeneralContractor(e.target.value)}
                  placeholder="GC company name"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  GC job number
                </label>
                <input
                  type="text"
                  value={gcJobNumber}
                  onChange={(e) => setGcJobNumber(e.target.value)}
                  placeholder="GC Job #"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  GC office phone
                </label>
                <input
                  type="tel"
                  value={gcOfficePhone}
                  onChange={(e) => setGcOfficePhone(e.target.value)}
                  placeholder="(XXX) XXX-XXXX"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  GC project manager
                </label>
                <input
                  type="text"
                  value={gcPM}
                  onChange={(e) => setGcPM(e.target.value)}
                  placeholder="PM name"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  GC PM cell #
                </label>
                <input
                  type="tel"
                  value={gcPMCell}
                  onChange={(e) => setGcPMCell(e.target.value)}
                  placeholder="(XXX) XXX-XXXX"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  GC superintendent
                </label>
                <input
                  type="text"
                  value={gcSuper}
                  onChange={(e) => setGcSuper(e.target.value)}
                  placeholder="Superintendent name"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  GC superintendent cell #
                </label>
                <input
                  type="tel"
                  value={gcSuperCell}
                  onChange={(e) => setGcSuperCell(e.target.value)}
                  placeholder="(XXX) XXX-XXXX"
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>
            </div>
          </div>

          {/* Submit buttons */}
          <div className="flex gap-4">
            <Link
              href="/dashboard"
              className="flex-1 px-6 py-3 rounded-xl font-600 text-center transition-colors"
              style={{ background: 'var(--neutral-200)', color: 'var(--text-primary)' }}
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="flex-1 px-6 py-3 rounded-xl font-600 text-white transition-colors"
              style={{ background: 'var(--orange-500)' }}
            >
              Create job
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
