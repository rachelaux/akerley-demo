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
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold mb-2">Expense submitted</h2>
          <p className="text-gray-600">Awaiting approval</p>
        </div>
      </div>
    );
  }

  return (
    <PhoneMockup>
      <div className="relative h-full bg-gray-50 flex flex-col">
        <MobileHeader title="Expense Tracking" />

        <div className="flex-1 overflow-y-auto pb-20 phone-content">
        <div className="p-6">
        {/* Job Selection */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Job
          </label>
          <select
            value={selectedJob}
            onChange={(e) => setSelectedJob(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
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
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
          />
        </div>

        {/* Category */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
          >
            <option value="">Select category</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Amount */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
              />
            </div>
            <VoiceInput
              onTranscript={(text) => {
                // Extract numbers from the transcribed text (handles "fifty dollars", "25.50", etc.)
                const number = parseFloat(text.replace(/[^\d.]/g, ''));
                if (!isNaN(number) && number >= 0) {
                  setAmount(number.toFixed(2));
                }
              }}
              className="flex-shrink-0"
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">Speak the dollar amount (e.g., "25.50")</p>
        </div>

        {/* Description */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <div className="flex gap-2">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What was this expense for?"
              rows={3}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c] resize-none"
            />
            <VoiceInput
              onTranscript={(text) => {
                setDescription(text);
              }}
              className="flex-shrink-0 self-start"
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">Tap the microphone to dictate your description</p>
        </div>

        {/* Receipt Upload */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Receipt (optional)
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            {receipt ? (
              <div className="flex items-center justify-center gap-2">
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm">{receipt}</span>
              </div>
            ) : (
              <>
                <svg className="w-12 h-12 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="text-sm text-gray-600 mb-2">Take a photo of your receipt</p>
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
              className="inline-block px-4 py-2 bg-gray-100 text-sm font-medium rounded-lg cursor-pointer hover:bg-gray-200"
            >
              {receipt ? 'Change photo' : 'Take photo'}
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={!selectedJob || !amount || !category || !description}
          className="w-full bg-[#ea580c] text-white py-4 rounded-lg font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-[#c2410c] transition-colors"
        >
          Submit expense
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Your expense will be reviewed and approved
        </p>
      </div>
        </div>

        <MobileNav />
      </div>
    </PhoneMockup>
  );
}
