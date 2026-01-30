'use client';

import { useState, useEffect } from 'react';
import { mockJobs, getJobNumber, getBillingStatusLabel, getBillingStatusColor, BillingStatus } from '@/lib/mockData';
import { getCurrentUserRole, getRolePermissions } from '@/lib/rolePermissions';
import MobileHeader from '@/components/MobileHeader';
import MobileNav from '@/components/MobileNav';
import PhoneMockup from '@/components/PhoneMockup';
import { toast } from 'sonner';

export default function MobileProjects() {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [permissions, setPermissions] = useState({
    canMarkBillingReady: false,
    canViewJobs: true,
  });
  const [jobs, setJobs] = useState(mockJobs);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);

  useEffect(() => {
    const role = getCurrentUserRole();
    setUserRole(role);

    if (role) {
      const perms = getRolePermissions(role);
      setPermissions({
        canMarkBillingReady: perms.canMarkBillingReady,
        canViewJobs: perms.canViewJobs,
      });
    }
  }, []);

  const handleFieldwireClick = (jobName: string) => {
    toast.success('Link to Fieldwire for project documents', {
      description: `Opening ${jobName} in Fieldwire...`,
      duration: 3000,
    });
  };

  const handleMarkReady50 = (jobId: string, jobName: string) => {
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'ready_for_50' as BillingStatus } : j
    ));
    toast.success('Project marked ready for 50% billing', {
      description: `Notification sent to Lesley Shaw (Office Manager) for ${jobName}`,
      duration: 4000,
    });
  };

  const handleMarkReadyFinal = (jobId: string, jobName: string) => {
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, billingStatus: 'ready_for_final' as BillingStatus } : j
    ));
    toast.success('Project marked ready for final billing', {
      description: `Notification sent to Lesley Shaw (Office Manager) for ${jobName}`,
      duration: 4000,
    });
  };

  // Filter out archived projects
  const activeJobs = jobs.filter(j => j.billingStatus !== 'archived');

  return (
    <PhoneMockup>
      <div className="relative h-full bg-gray-50 flex flex-col">
        <MobileHeader title="Projects" />

        <div className="flex-1 overflow-y-auto pb-20 phone-content">
          <div className="p-6">
            <p className="text-sm text-gray-600 mb-4">
              View project details and access Fieldwire documents
            </p>

            {/* Projects List */}
            <div className="space-y-3">
              {activeJobs.map((job) => (
                <div 
                  key={job.id} 
                  className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
                >
                  {/* Job Header - Always visible */}
                  <button
                    onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
                    className="w-full text-left p-4"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-gray-500">{getJobNumber(job.id)}</span>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${getBillingStatusColor(job.billingStatus)}`}>
                            {getBillingStatusLabel(job.billingStatus)}
                          </span>
                        </div>
                        <h3 className="font-semibold text-gray-900 text-sm">{job.name}</h3>
                        <p className="text-xs text-gray-500 mt-1">{job.client}</p>
                      </div>
                      <svg 
                        className={`w-5 h-5 text-gray-400 transition-transform ${expandedJob === job.id ? 'rotate-180' : ''}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </button>

                  {/* Expanded Content */}
                  {expandedJob === job.id && (
                    <div className="border-t border-gray-100 p-4 bg-gray-50">
                      {/* Job Details */}
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div>
                          <p className="text-xs text-gray-500">Budget</p>
                          <p className="font-semibold text-sm">${job.budget.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Type</p>
                          <p className="font-semibold text-sm">{job.type}</p>
                        </div>
                      </div>

                      {/* Fieldwire Link */}
                      <button
                        onClick={() => handleFieldwireClick(job.name)}
                        className="w-full flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg mb-3 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </div>
                          <div className="text-left">
                            <p className="text-sm font-medium text-gray-900">Fieldwire documents</p>
                            <p className="text-xs text-gray-500">View plans, photos & tasks</p>
                          </div>
                        </div>
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </button>

                      {/* Billing Actions - Only for users with permission */}
                      {permissions.canMarkBillingReady && (
                        <div className="space-y-2">
                          {job.billingStatus === 'not_started' && (
                            <button
                              onClick={() => handleMarkReady50(job.id, job.name)}
                              className="w-full py-2.5 px-4 bg-[#ea580c] text-white rounded-lg font-medium text-sm hover:bg-[#c2410c] transition-colors flex items-center justify-center gap-2"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                              </svg>
                              Mark ready for 50% billing
                            </button>
                          )}
                          {job.billingStatus === 'billed_50' && (
                            <button
                              onClick={() => handleMarkReadyFinal(job.id, job.name)}
                              className="w-full py-2.5 px-4 bg-[#ea580c] text-white rounded-lg font-medium text-sm hover:bg-[#c2410c] transition-colors flex items-center justify-center gap-2"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                              </svg>
                              Mark ready for final billing
                            </button>
                          )}
                          {(job.billingStatus === 'ready_for_50' || job.billingStatus === 'ready_for_final') && (
                            <p className="text-xs text-center text-gray-500 py-2">
                              Waiting for office to complete billing
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {activeJobs.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No active projects</h3>
                <p className="text-sm text-gray-600">All projects have been completed and archived</p>
              </div>
            )}
          </div>
        </div>

        <MobileNav />
      </div>
    </PhoneMockup>
  );
}
