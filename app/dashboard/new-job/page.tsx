'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import SmartVoiceInput from '@/components/SmartVoiceInput';
import { parseJobVoiceInput } from '@/lib/voiceParser';
import { JobType, getJobTypeLabel } from '@/lib/mockData';

// Job number generation based on type
const generateJobNumber = (jobType: JobType, customNumber?: string): string => {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  
  switch (jobType) {
    case 'tm':
      // Help desk tickets: HD-YYYY-XXX
      return `HD-${year}-${random}`;
    case 'quoted':
      // Hill-Rom style: QWAQ-XXXXXX (6 digits)
      if (customNumber) return customNumber; // Allow manual entry of customer's quote number
      return `QWAQ-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`;
    case 'budgetary':
      // Same as T&M for budgetary estimates
      return `HD-${year}-${random}`;
    default:
      return `AT-${year}-${random}`;
  }
};

export default function NewJob() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);

  // Job type and automatic numbering
  const [jobType, setJobType] = useState<JobType>('quoted');
  const [jobNumber, setJobNumber] = useState('');
  const [useAutoNumber, setUseAutoNumber] = useState(true);
  const [jobName, setJobName] = useState('');
  
  // Type-specific fields
  const [quotedAmount, setQuotedAmount] = useState('');
  const [purchaseOrderNumber, setPurchaseOrderNumber] = useState('');
  const [budgetaryAmount, setBudgetaryAmount] = useState('');

  // Auto-generate job number when type changes
  useEffect(() => {
    if (useAutoNumber) {
      setJobNumber(generateJobNumber(jobType));
    }
  }, [jobType, useAutoNumber]);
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
            
            {/* Job type selection */}
            <div className="mb-6">
              <label className="block text-sm font-500 mb-3" style={labelStyle}>
                Job type <span style={{ color: 'var(--error)' }}>*</span>
              </label>
              <div className="flex gap-4">
                {(['quoted', 'tm', 'budgetary'] as JobType[]).map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setJobType(type)}
                    className="flex-1 py-4 px-4 rounded-xl text-left transition-all"
                    style={{ 
                      background: jobType === type ? 'var(--orange-50)' : 'var(--neutral-100)',
                      border: `2px solid ${jobType === type ? 'var(--orange-500)' : 'var(--border-subtle)'}`,
                    }}
                  >
                    <p className="font-600" style={{ color: jobType === type ? 'var(--orange-700)' : 'var(--text-primary)' }}>
                      {getJobTypeLabel(type)}
                    </p>
                    <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                      {type === 'quoted' && 'Fixed price with 50%/final billing'}
                      {type === 'tm' && 'Time & materials, single bill'}
                      {type === 'budgetary' && 'T&M with "not to exceed"'}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-500 mb-2" style={labelStyle}>
                  Job number <span style={{ color: 'var(--error)' }}>*</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={jobNumber}
                    onChange={(e) => {
                      setJobNumber(e.target.value);
                      setUseAutoNumber(false);
                    }}
                    placeholder={jobType === 'quoted' ? 'QWAQ-XXXXXX' : 'HD-YYYY-XXX'}
                    className="flex-1 px-4 py-3 rounded-lg font-500"
                    style={inputStyle}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setUseAutoNumber(true);
                      setJobNumber(generateJobNumber(jobType));
                    }}
                    className="px-4 rounded-lg transition-colors"
                    style={{ background: 'var(--navy-100)', color: 'var(--navy-700)' }}
                    title="Generate new number"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
                <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                  {jobType === 'quoted' && 'Use customer quote number (e.g., QWAQ-847291) or auto-generate'}
                  {jobType === 'tm' && 'Help desk jobs use HD-YYYY-XXX format'}
                  {jobType === 'budgetary' && 'Uses HD format for budgetary estimates'}
                </p>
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
                  placeholder={jobType === 'quoted' ? 'Site name - Description' : 'Brief job description'}
                  className="w-full px-4 py-3 rounded-lg font-500"
                  style={inputStyle}
                />
              </div>

              {/* Type-specific fields */}
              {jobType === 'quoted' && (
                <>
                  <div>
                    <label className="block text-sm font-500 mb-2" style={labelStyle}>
                      Quoted amount <span style={{ color: 'var(--error)' }}>*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }}>$</span>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={quotedAmount}
                        onChange={(e) => setQuotedAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full pl-8 pr-4 py-3 rounded-lg font-500"
                        style={inputStyle}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-500 mb-2" style={labelStyle}>
                      Customer PO number
                    </label>
                    <input
                      type="text"
                      value={purchaseOrderNumber}
                      onChange={(e) => setPurchaseOrderNumber(e.target.value)}
                      placeholder="PO-XXX-XXXX"
                      className="w-full px-4 py-3 rounded-lg font-500"
                      style={inputStyle}
                    />
                  </div>
                </>
              )}

              {jobType === 'budgetary' && (
                <div className="md:col-span-2">
                  <label className="block text-sm font-500 mb-2" style={labelStyle}>
                    Budgetary amount (not to exceed)
                  </label>
                  <div className="relative max-w-xs">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }}>$</span>
                    <input
                      type="number"
                      step="0.01"
                      value={budgetaryAmount}
                      onChange={(e) => setBudgetaryAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full pl-8 pr-4 py-3 rounded-lg font-500"
                      style={inputStyle}
                    />
                  </div>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                    This is the "do not exceed" amount you quoted to the customer.
                  </p>
                </div>
              )}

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
