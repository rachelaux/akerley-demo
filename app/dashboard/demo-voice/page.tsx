'use client';

import { useState } from 'react';
import Link from 'next/link';
import VoiceInput from '@/components/VoiceInput';

export default function VoiceDemo() {
  const [notes, setNotes] = useState('');
  const [hours, setHours] = useState('');
  const [description, setDescription] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <img src="/logo.webp" alt="Spectra Electrical Construction" className="h-12 cursor-pointer" />
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard/settings/integrations"
              className="text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              Integrations
            </Link>
            <Link
              href="/dashboard/settings"
              className="text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              Settings
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto py-8">
        {/* Back Navigation */}
        <Link href="/dashboard" className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-6">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Voice Input Demo</h1>
          <p className="text-gray-600">Use voice-to-text to quickly fill out forms and reduce manual data entry</p>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">How to use voice input:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Click the microphone icon next to any field</li>
                <li>Speak clearly into your microphone</li>
                <li>Your speech will be automatically transcribed</li>
                <li>Works best with Chrome, Edge, or Safari browsers</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Demo Form */}
        <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Time Entry Form</h2>

          {/* Hours Field with Voice */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hours Worked
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                placeholder="e.g., 8"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <VoiceInput
                onTranscript={(text) => {
                  // Try to extract numbers from the transcript
                  const numbers = text.match(/\d+\.?\d*/);
                  if (numbers) {
                    setHours(numbers[0]);
                  } else {
                    setHours(text);
                  }
                }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Try saying: "eight hours" or "8.5"</p>
          </div>

          {/* Description Field with Voice */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Work Description
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What work was completed?"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <VoiceInput onTranscript={setDescription} />
            </div>
            <p className="text-xs text-gray-500 mt-1">Try saying: "Installed electrical panels in the main building"</p>
          </div>

          {/* Notes Field with Voice */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Notes
            </label>
            <div className="flex gap-2 items-start">
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any additional details..."
                rows={4}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <VoiceInput onTranscript={(text) => setNotes(prev => prev ? `${prev} ${text}` : text)} />
            </div>
            <p className="text-xs text-gray-500 mt-1">Click multiple times to add more text</p>
          </div>

          <div className="flex gap-3 pt-4">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Submit Entry
            </button>
            <button
              onClick={() => {
                setHours('');
                setDescription('');
                setNotes('');
              }}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
            >
              Clear Form
            </button>
          </div>
        </div>

        {/* Preview Section */}
        {(hours || description || notes) && (
          <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Form Preview</h3>
            <div className="space-y-3 text-sm">
              {hours && (
                <div>
                  <span className="font-medium text-gray-700">Hours: </span>
                  <span className="text-gray-900">{hours}</span>
                </div>
              )}
              {description && (
                <div>
                  <span className="font-medium text-gray-700">Description: </span>
                  <span className="text-gray-900">{description}</span>
                </div>
              )}
              {notes && (
                <div>
                  <span className="font-medium text-gray-700">Notes: </span>
                  <span className="text-gray-900">{notes}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
