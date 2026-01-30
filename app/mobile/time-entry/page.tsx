'use client';

import { useState, useEffect } from 'react';
import { mockEmployees, mockJobs, getEmployeeName, getJobNumber } from '@/lib/mockData';
import { getCurrentUserRole, getCurrentUserName, getCurrentUserId, getRolePermissions } from '@/lib/rolePermissions';
import MobileHeader from '@/components/MobileHeader';
import MobileNav from '@/components/MobileNav';
import PhoneMockup from '@/components/PhoneMockup';
import VoiceInput from '@/components/VoiceInput';

export default function MobileTimeEntry() {
  const [selectedJob, setSelectedJob] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [crewEntries, setCrewEntries] = useState<Array<{ employeeId: string; hours: number }>>([
    { employeeId: '', hours: 8 }
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [permissions, setPermissions] = useState({
    canSubmitCrewTime: false,
  });

  useEffect(() => {
    const role = getCurrentUserRole();
    const name = getCurrentUserName();
    const id = getCurrentUserId();
    setUserRole(role);
    setUserName(name);
    setUserId(id);

    if (role) {
      const perms = getRolePermissions(role);
      setPermissions({
        canSubmitCrewTime: perms.canSubmitCrewTime,
      });

      // For crew/contractor, pre-fill their own ID
      if ((role === 'crew' || role === 'contractor') && id) {
        setCrewEntries([{ employeeId: id, hours: 8 }]);
      }
    }
  }, []);

  const foremen = mockEmployees.filter(e => e.role === 'foreman');
  const contractors = mockEmployees.filter(e => e.role === 'contractor' || e.role === 'foreman');

  // For crew/contractor view, they can only enter their own time
  const isSimplifiedView = userRole === 'crew' || userRole === 'contractor';

  const addCrewMember = () => {
    setCrewEntries([...crewEntries, { employeeId: '', hours: 8 }]);
  };

  const updateCrewEntry = (index: number, field: 'employeeId' | 'hours', value: string | number) => {
    const updated = [...crewEntries];
    updated[index] = { ...updated[index], [field]: value };
    setCrewEntries(updated);
  };

  const removeCrewEntry = (index: number) => {
    setCrewEntries(crewEntries.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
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
          <h2 className="text-xl font-semibold mb-2">Time Entry Submitted</h2>
          <p className="text-gray-600">Sent to project manager for approval</p>
        </div>
      </div>
    );
  }

  return (
    <PhoneMockup>
      <div className="relative h-full bg-gray-50 flex flex-col">
        <MobileHeader title="Time Entry" />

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
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select a job</option>
            {mockJobs.filter(j => j.status === 'active').map(job => (
              <option key={job.id} value={job.id}>
                {getJobNumber(job.id)} - {job.name}
              </option>
            ))}
          </select>
        </div>

        {/* Date Selection */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Hours Entry - Simplified for Crew/Contractor, Full for Foreman/PM/Owner */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          {isSimplifiedView ? (
            // Simplified view for crew/contractor - no name selection
            <>
              <h2 className="text-lg font-semibold mb-4">My Hours</h2>
              <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm font-medium text-gray-700 mb-1">Submitting for:</p>
                <p className="text-base font-semibold text-gray-900">{userName}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Hours Worked</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    max="24"
                    value={crewEntries[0]?.hours || 8}
                    onChange={(e) => updateCrewEntry(0, 'hours', parseFloat(e.target.value) || 0)}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-2xl font-semibold text-center focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <VoiceInput
                    onTranscript={(text) => {
                      // Extract numbers from the transcribed text
                      const number = parseFloat(text.replace(/[^\d.]/g, ''));
                      if (!isNaN(number) && number >= 0 && number <= 24) {
                        updateCrewEntry(0, 'hours', number);
                      }
                    }}
                    className="flex-shrink-0"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">Tap the microphone to speak your hours</p>
              </div>
            </>
          ) : (
            // Full view for foreman/PM/owner - can enter for multiple crew members
            <>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Crew Hours</h2>
                <button
                  onClick={addCrewMember}
                  className="text-blue-600 text-sm font-medium"
                >
                  + Add Person
                </button>
              </div>

              {crewEntries.map((entry, index) => (
                <div key={index} className="mb-4 pb-4 border-b border-gray-200 last:border-0">
                  <div className="flex justify-between items-start mb-3">
                    <label className="block text-sm font-medium text-gray-700">
                      Person {index + 1}
                    </label>
                    {crewEntries.length > 1 && (
                      <button
                        onClick={() => removeCrewEntry(index)}
                        className="text-red-600 text-sm"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <select
                    value={entry.employeeId}
                    onChange={(e) => updateCrewEntry(index, 'employeeId', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select employee</option>
                    {contractors.map(emp => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name}
                      </option>
                    ))}
                  </select>

                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Hours Worked</label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        step="0.5"
                        min="0"
                        max="24"
                        value={entry.hours}
                        onChange={(e) => updateCrewEntry(index, 'hours', parseFloat(e.target.value) || 0)}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                      <VoiceInput
                        onTranscript={(text) => {
                          const number = parseFloat(text.replace(/[^\d.]/g, ''));
                          if (!isNaN(number) && number >= 0 && number <= 24) {
                            updateCrewEntry(index, 'hours', number);
                          }
                        }}
                        className="flex-shrink-0"
                      />
                    </div>
                  </div>
                </div>
              ))}

              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>Total Hours</span>
                  <span>{crewEntries.reduce((sum, e) => sum + (e.hours || 0), 0)}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={!selectedJob || crewEntries.some(e => !e.employeeId)}
          className="w-full bg-black text-white py-4 rounded-lg font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Submit for Approval
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Entries will be reviewed by your project manager
        </p>
      </div>
        </div>

        <MobileNav />
      </div>
    </PhoneMockup>
  );
}
