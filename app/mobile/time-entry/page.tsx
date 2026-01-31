'use client';

import { useState, useEffect } from 'react';
import { mockEmployees, mockJobs, getJobNumber } from '@/lib/mockData';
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

      if (role === 'field_staff' && id) {
        setCrewEntries([{ employeeId: id, hours: 8 }]);
      }
    }
  }, []);

  const teamMembers = mockEmployees.filter(e => 
    e.role === 'project_manager' || e.role === 'field_staff'
  );

  const isSimplifiedView = userRole === 'field_staff';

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
            Time entry submitted
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>Sent for approval</p>
        </div>
      </div>
    );
  }

  return (
    <PhoneMockup>
      <div className="relative h-full flex flex-col" style={{ background: 'var(--surface-base)' }}>
        <MobileHeader title="Time entry" />

        <div className="flex-1 overflow-y-auto pb-20 phone-content">
          <div className="p-4">
            {/* Job selection */}
            <div 
              className="rounded-xl p-4 mb-4"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <label 
                className="block text-sm font-500 mb-2"
                style={{ color: 'var(--text-secondary)' }}
              >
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

            {/* Date selection */}
            <div 
              className="rounded-xl p-4 mb-4"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              <label 
                className="block text-sm font-500 mb-2"
                style={{ color: 'var(--text-secondary)' }}
              >
                Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 rounded-lg font-500"
                style={{ 
                  background: 'var(--neutral-100)',
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-primary)'
                }}
              />
            </div>

            {/* Hours entry */}
            <div 
              className="rounded-xl p-4 mb-4"
              style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
            >
              {isSimplifiedView ? (
                <>
                  <h2 className="font-display font-600 mb-4" style={{ color: 'var(--text-primary)' }}>
                    My hours
                  </h2>
                  <div 
                    className="mb-4 p-4 rounded-lg"
                    style={{ background: 'var(--orange-50)', border: '1px solid var(--orange-100)' }}
                  >
                    <p className="text-sm font-500 mb-1" style={{ color: 'var(--text-secondary)' }}>
                      Submitting for:
                    </p>
                    <p className="font-600" style={{ color: 'var(--text-primary)' }}>{userName}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Hours worked
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        step="0.5"
                        min="0"
                        max="24"
                        value={crewEntries[0]?.hours || 8}
                        onChange={(e) => updateCrewEntry(0, 'hours', parseFloat(e.target.value) || 0)}
                        className="flex-1 px-4 py-3 rounded-lg text-2xl font-600 text-center"
                        style={{ 
                          background: 'var(--neutral-100)',
                          border: '1px solid var(--border-default)',
                          color: 'var(--text-primary)'
                        }}
                      />
                      <VoiceInput
                        onTranscript={(text) => {
                          const number = parseFloat(text.replace(/[^\d.]/g, ''));
                          if (!isNaN(number) && number >= 0 && number <= 24) {
                            updateCrewEntry(0, 'hours', number);
                          }
                        }}
                        className="flex-shrink-0"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="font-display font-600" style={{ color: 'var(--text-primary)' }}>
                      Team hours
                    </h2>
                    <button
                      onClick={addCrewMember}
                      className="text-sm font-600"
                      style={{ color: 'var(--orange-500)' }}
                    >
                      + Add person
                    </button>
                  </div>

                  {crewEntries.map((entry, index) => (
                    <div 
                      key={index} 
                      className="mb-4 pb-4 last:mb-0 last:pb-0"
                      style={{ borderBottom: index < crewEntries.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <label className="text-sm font-500" style={{ color: 'var(--text-secondary)' }}>
                          Person {index + 1}
                        </label>
                        {crewEntries.length > 1 && (
                          <button
                            onClick={() => removeCrewEntry(index)}
                            className="text-sm"
                            style={{ color: 'var(--error)' }}
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      <select
                        value={entry.employeeId}
                        onChange={(e) => updateCrewEntry(index, 'employeeId', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg mb-3 font-500"
                        style={{ 
                          background: 'var(--neutral-100)',
                          border: '1px solid var(--border-default)',
                          color: 'var(--text-primary)'
                        }}
                      >
                        <option value="">Select team member</option>
                        {teamMembers.map(emp => (
                          <option key={emp.id} value={emp.id}>
                            {emp.name}
                          </option>
                        ))}
                      </select>

                      <div>
                        <label className="block text-sm mb-2" style={{ color: 'var(--text-muted)' }}>
                          Hours worked
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="number"
                            step="0.5"
                            min="0"
                            max="24"
                            value={entry.hours}
                            onChange={(e) => updateCrewEntry(index, 'hours', parseFloat(e.target.value) || 0)}
                            className="flex-1 px-4 py-3 rounded-lg font-500"
                            style={{ 
                              background: 'var(--neutral-100)',
                              border: '1px solid var(--border-default)',
                              color: 'var(--text-primary)'
                            }}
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

                  <div 
                    className="mt-4 pt-4"
                    style={{ borderTop: '1px solid var(--border-subtle)' }}
                  >
                    <div className="flex justify-between items-center font-display font-600">
                      <span style={{ color: 'var(--text-primary)' }}>Total hours</span>
                      <span style={{ color: 'var(--text-primary)' }}>
                        {crewEntries.reduce((sum, e) => sum + (e.hours || 0), 0)}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Submit button */}
            <button
              onClick={handleSubmit}
              disabled={!selectedJob || crewEntries.some(e => !e.employeeId)}
              className="w-full py-3 rounded-xl font-600 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              style={{ background: 'var(--orange-500)' }}
            >
              Submit for approval
            </button>

            <p 
              className="text-center text-sm mt-4"
              style={{ color: 'var(--text-muted)' }}
            >
              Entries will be reviewed and approved
            </p>
          </div>
        </div>

        <MobileNav />
      </div>
    </PhoneMockup>
  );
}
