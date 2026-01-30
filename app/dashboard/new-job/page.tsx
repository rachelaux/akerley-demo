'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import SmartVoiceInput from '@/components/SmartVoiceInput';
import { parseJobVoiceInput } from '@/lib/voiceParser';

export default function NewJob() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);

  // Job Information
  const [jobNumber, setJobNumber] = useState('');
  const [jobName, setJobName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [completionDeadline, setCompletionDeadline] = useState('');
  const [siteAddress, setSiteAddress] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const [overhead, setOverhead] = useState('');
  const [markup, setMarkup] = useState('');

  // Akerley Info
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

  // Customer / GC Info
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

    // Populate fields with parsed data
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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold mb-2">Job created successfully</h2>
          <p className="text-gray-600">Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#1e3a5f] text-white px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold">Create new job</h1>
          <p className="text-blue-200 mt-1">Akerley Technologies</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="mb-6">
          <Link
            href="/dashboard"
            className="inline-flex items-center text-sm text-gray-600 hover:text-[#1e3a5f]"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to dashboard
          </Link>
        </div>

        {/* Smart Voice Input */}
        <SmartVoiceInput onTranscript={handleVoiceInput} />

        <form onSubmit={handleSubmit}>
          {/* Job Information Section */}
          <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
            <h2 className="text-xl font-bold mb-6 pb-3 border-b border-gray-200">Job information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Job number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={jobNumber}
                  onChange={(e) => setJobNumber(e.target.value)}
                  placeholder="AT-2024-XXX"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Job name <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={jobName}
                    onChange={(e) => setJobName(e.target.value)}
                    placeholder="Project name"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Completion deadline <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={completionDeadline}
                  onChange={(e) => setCompletionDeadline(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Site address <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-2">
                  <textarea
                    required
                    value={siteAddress}
                    onChange={(e) => setSiteAddress(e.target.value)}
                    rows={2}
                    placeholder="Full site address"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c] resize-none"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Billing address
                </label>
                <div className="flex gap-2">
                  <textarea
                    value={billingAddress}
                    onChange={(e) => setBillingAddress(e.target.value)}
                    rows={2}
                    placeholder="Billing address (if different from site)"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c] resize-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Overhead %
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={overhead}
                  onChange={(e) => setOverhead(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Markup %
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={markup}
                  onChange={(e) => setMarkup(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                />
              </div>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">
                <strong>Note:</strong> Fields marked with automatic calculation (like % of Bid Billed, Invoice Numbers, etc.) will auto-populate as data is entered throughout the project lifecycle.
              </p>
            </div>
          </div>

          {/* Akerley Info Section */}
          <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
            <h2 className="text-xl font-bold mb-6 pb-3 border-b border-gray-200">Akerley info</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project manager <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={projectManager}
                  onChange={(e) => setProjectManager(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                >
                  <option value="">Select PM</option>
                  <option value="Bruce Akerley">Bruce Akerley</option>
                  <option value="Rich Frampton">Rich Frampton</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Estimator
                </label>
                <input
                  type="text"
                  value={estimator}
                  onChange={(e) => setEstimator(e.target.value)}
                  placeholder="Estimator name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bid number
                </label>
                <input
                  type="text"
                  value={bidNumber}
                  onChange={(e) => setBidNumber(e.target.value)}
                  placeholder="Bid #"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date awarded
                </label>
                <input
                  type="date"
                  value={dateAwarded}
                  onChange={(e) => setDateAwarded(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Job status <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={jobStatus}
                  onChange={(e) => setJobStatus(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                >
                  <option value="">Select status</option>
                  <option value="active">Active</option>
                  <option value="on-hold">On hold</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project bid amount <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                  <input
                    type="number"
                    required
                    step="0.01"
                    value={projectBidAmt}
                    onChange={(e) => setProjectBidAmt(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  DB material & tools amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={dbMaterialToolsAmt}
                    onChange={(e) => setDbMaterialToolsAmt(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Labor amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={laborAmt}
                    onChange={(e) => setLaborAmt(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quoted material & subs amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={quotedMaterialSubsAmt}
                    onChange={(e) => setQuotedMaterialSubsAmt(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rental amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={rentalAmt}
                    onChange={(e) => setRentalAmt(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  General Ex & equipment amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={generalExEquiptAmt}
                    onChange={(e) => setGeneralExEquiptAmt(e.target.value)}
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Customer / GC Info Section */}
          <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
            <h2 className="text-xl font-bold mb-6 pb-3 border-b border-gray-200">Customer / general contractor info</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Customer <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={customer}
                    onChange={(e) => setCustomer(e.target.value)}
                    placeholder="Customer name"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Customer contact
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customerContact}
                    onChange={(e) => setCustomerContact(e.target.value)}
                    placeholder="Contact name"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Customer PO number
                </label>
                <input
                  type="text"
                  value={customerPO}
                  onChange={(e) => setCustomerPO(e.target.value)}
                  placeholder="PO #"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Customer contact #
                </label>
                <input
                  type="tel"
                  value={customerContactNum}
                  onChange={(e) => setCustomerContactNum(e.target.value)}
                  placeholder="(XXX) XXX-XXXX"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  General contractor
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={generalContractor}
                    onChange={(e) => setGeneralContractor(e.target.value)}
                    placeholder="GC company name"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GC job number
                </label>
                <input
                  type="text"
                  value={gcJobNumber}
                  onChange={(e) => setGcJobNumber(e.target.value)}
                  placeholder="GC Job #"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GC office phone
                </label>
                <input
                  type="tel"
                  value={gcOfficePhone}
                  onChange={(e) => setGcOfficePhone(e.target.value)}
                  placeholder="(XXX) XXX-XXXX"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GC project manager
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={gcPM}
                    onChange={(e) => setGcPM(e.target.value)}
                    placeholder="PM name"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GC PM cell #
                </label>
                <input
                  type="tel"
                  value={gcPMCell}
                  onChange={(e) => setGcPMCell(e.target.value)}
                  placeholder="(XXX) XXX-XXXX"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GC superintendent
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={gcSuper}
                    onChange={(e) => setGcSuper(e.target.value)}
                    placeholder="Superintendent name"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GC superintendent cell #
                </label>
                <input
                  type="tel"
                  value={gcSuperCell}
                  onChange={(e) => setGcSuperCell(e.target.value)}
                  placeholder="(XXX) XXX-XXXX"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                />
              </div>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-4">
            <Link
              href="/dashboard"
              className="flex-1 px-6 py-4 bg-gray-200 text-black rounded-lg font-semibold text-center hover:bg-gray-300 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="flex-1 px-6 py-4 bg-[#ea580c] text-white rounded-lg font-semibold hover:bg-[#c2410c] transition-colors"
            >
              Create job
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
