'use client';

import { useState } from 'react';
import Link from 'next/link';
import DashboardHeader from '@/components/DashboardHeader';
import { mockJobApplications } from '@/lib/mockData';
import { toast } from 'sonner';

interface JobPosition {
  id: string;
  title: string;
  department: string;
  type: 'full-time' | 'part-time' | 'contract';
  location: string;
  description: string;
  requirements: string[];
  status: 'active' | 'paused' | 'closed';
  postedDate: string;
  applicants: number;
}

const initialPositions: JobPosition[] = [
  {
    id: 'pos1',
    title: 'Low Voltage Technician',
    department: 'Field Operations',
    type: 'full-time',
    location: 'Chester County, PA',
    description: 'Install and maintain low voltage systems including structured cabling, nurse call systems, and paging systems in healthcare facilities.',
    requirements: [
      'Valid driver\'s license',
      'Ability to lift 50+ lbs',
      'Experience with structured cabling preferred',
      'BICSI or manufacturer certifications a plus',
    ],
    status: 'active',
    postedDate: '2026-01-15',
    applicants: 3,
  },
  {
    id: 'pos2',
    title: 'Project Manager',
    department: 'Operations',
    type: 'full-time',
    location: 'Chester County, PA (Hybrid)',
    description: 'Manage low voltage installation projects from quote to completion. Coordinate field teams, track budgets, and ensure customer satisfaction.',
    requirements: [
      '3+ years project management experience',
      'Construction or low voltage industry background',
      'Strong communication skills',
      'PMP certification preferred',
    ],
    status: 'active',
    postedDate: '2026-01-20',
    applicants: 0,
  },
];

export default function CareersManagement() {
  const [positions, setPositions] = useState<JobPosition[]>(initialPositions);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingPosition, setEditingPosition] = useState<JobPosition | null>(null);
  const [expandedPosition, setExpandedPosition] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    department: 'Field Operations',
    type: 'full-time' as JobPosition['type'],
    location: 'Chester County, PA',
    description: '',
    requirements: '',
    status: 'active' as JobPosition['status'],
  });

  const typeLabels: Record<JobPosition['type'], string> = {
    'full-time': 'Full-time',
    'part-time': 'Part-time',
    'contract': 'Contract',
  };

  const statusColors: Record<JobPosition['status'], { bg: string; text: string; border: string }> = {
    active: { bg: 'var(--success-light)', text: 'var(--success-dark)', border: 'var(--success)' },
    paused: { bg: 'var(--warning-light)', text: 'var(--warning-dark)', border: 'var(--warning)' },
    closed: { bg: 'var(--surface-raised)', text: 'var(--text-muted)', border: 'var(--border-subtle)' },
  };

  const handleOpenAdd = () => {
    setFormData({
      title: '',
      department: 'Field Operations',
      type: 'full-time',
      location: 'Chester County, PA',
      description: '',
      requirements: '',
      status: 'active',
    });
    setEditingPosition(null);
    setShowAddModal(true);
  };

  const handleOpenEdit = (position: JobPosition) => {
    setFormData({
      title: position.title,
      department: position.department,
      type: position.type,
      location: position.location,
      description: position.description,
      requirements: position.requirements.join('\n'),
      status: position.status,
    });
    setEditingPosition(position);
    setShowAddModal(true);
  };

  const handleSave = () => {
    if (!formData.title.trim()) {
      toast.error('Please enter a job title');
      return;
    }

    const requirementsArray = formData.requirements
      .split('\n')
      .map(r => r.trim())
      .filter(r => r.length > 0);

    if (editingPosition) {
      setPositions(prev => prev.map(p => 
        p.id === editingPosition.id 
          ? { 
              ...p, 
              ...formData, 
              requirements: requirementsArray,
            }
          : p
      ));
      toast.success('Position updated');
    } else {
      const newPosition: JobPosition = {
        id: `pos${Date.now()}`,
        title: formData.title,
        department: formData.department,
        type: formData.type,
        location: formData.location,
        description: formData.description,
        requirements: requirementsArray,
        status: formData.status,
        postedDate: new Date().toISOString().split('T')[0],
        applicants: 0,
      };
      setPositions(prev => [...prev, newPosition]);
      toast.success('Position created');
    }
    setShowAddModal(false);
  };

  const handleToggleStatus = (position: JobPosition) => {
    const newStatus = position.status === 'active' ? 'paused' : 'active';
    setPositions(prev => prev.map(p => 
      p.id === position.id ? { ...p, status: newStatus } : p
    ));
    toast.success(`Position ${newStatus === 'active' ? 'activated' : 'paused'}`);
  };

  const handleClose = (position: JobPosition) => {
    setPositions(prev => prev.map(p => 
      p.id === position.id ? { ...p, status: 'closed' } : p
    ));
    toast.success('Position closed');
  };

  const activePositions = positions.filter(p => p.status === 'active');
  const pausedPositions = positions.filter(p => p.status === 'paused');
  const closedPositions = positions.filter(p => p.status === 'closed');

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  // Count applicants by position
  const applicantsByPosition = mockJobApplications.reduce((acc, app) => {
    acc[app.position] = (acc[app.position] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen" style={{ background: 'var(--surface-base)' }}>
      <DashboardHeader />

      <div className="max-w-7xl mx-auto py-8 px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-6">
          <Link 
            href="/dashboard/admin" 
            className="hover:underline"
            style={{ color: 'var(--navy-600)' }}
          >
            Admin
          </Link>
          <span style={{ color: 'var(--text-muted)' }}>/</span>
          <span style={{ color: 'var(--text-secondary)' }}>Careers</span>
        </div>

        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 
              className="font-display text-fluid-lg font-700 mb-1"
              style={{ color: 'var(--text-primary)' }}
            >
              Job Postings
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Manage open positions that appear on your website
            </p>
          </div>
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-500 transition-opacity hover:opacity-90"
            style={{ background: 'var(--navy-600)', color: 'white' }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create position
          </button>
        </div>

        {/* Summary */}
        <div 
          className="grid grid-cols-3 gap-4 mb-8 p-4 rounded-xl"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
        >
          <div>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Active postings</p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--success-dark)' }}>
              {activePositions.length}
            </p>
          </div>
          <div>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Total applicants</p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
              {mockJobApplications.length}
            </p>
          </div>
          <div>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Paused</p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--warning-dark)' }}>
              {pausedPositions.length}
            </p>
          </div>
        </div>

        {/* Website preview notice */}
        <div 
          className="flex items-center gap-3 p-4 rounded-xl mb-8"
          style={{ background: 'var(--navy-50)', border: '1px solid var(--navy-200)' }}
        >
          <svg className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--navy-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p style={{ color: 'var(--navy-700)' }}>
            Active positions are automatically displayed on your <Link href="/public" className="underline font-500">public website</Link> careers section.
          </p>
        </div>

        {/* Position lists */}
        <div className="space-y-8">
          {/* Active */}
          <div>
            <h2 
              className="font-display text-lg font-600 mb-4 flex items-center gap-2"
              style={{ color: 'var(--text-primary)' }}
            >
              <span 
                className="w-2 h-2 rounded-full"
                style={{ background: 'var(--success)' }}
              />
              Active positions
            </h2>
            <div className="space-y-3">
              {activePositions.map((position) => (
                <div
                  key={position.id}
                  className="rounded-xl overflow-hidden"
                  style={{ 
                    background: 'var(--surface-raised)', 
                    border: '1px solid var(--border-subtle)' 
                  }}
                >
                  <div 
                    className="flex items-center justify-between p-4 cursor-pointer"
                    onClick={() => setExpandedPosition(
                      expandedPosition === position.id ? null : position.id
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ background: 'var(--orange-100)' }}
                      >
                        <svg className="w-5 h-5" style={{ color: 'var(--orange-600)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p 
                          className="font-500"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {position.title}
                        </p>
                        <p 
                          className="text-sm"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {position.department} • {typeLabels[position.type]} • {position.location}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p 
                          className="font-display font-600"
                          style={{ color: applicantsByPosition[position.title] > 0 ? 'var(--navy-600)' : 'var(--text-muted)' }}
                        >
                          {applicantsByPosition[position.title] || 0} applicants
                        </p>
                        <p 
                          className="text-sm"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Posted {formatDate(position.postedDate)}
                        </p>
                      </div>
                      
                      <svg 
                        className={`w-5 h-5 transition-transform ${expandedPosition === position.id ? 'rotate-180' : ''}`}
                        style={{ color: 'var(--text-muted)' }}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                  
                  {expandedPosition === position.id && (
                    <div 
                      className="px-4 pb-4 pt-2"
                      style={{ borderTop: '1px solid var(--border-subtle)' }}
                    >
                      <p 
                        className="text-sm mb-4"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {position.description}
                      </p>
                      
                      {position.requirements.length > 0 && (
                        <div className="mb-4">
                          <p 
                            className="text-sm font-500 mb-2"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            Requirements
                          </p>
                          <ul className="list-disc list-inside space-y-1">
                            {position.requirements.map((req, i) => (
                              <li 
                                key={i}
                                className="text-sm"
                                style={{ color: 'var(--text-secondary)' }}
                              >
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenEdit(position);
                          }}
                          className="px-3 py-1.5 rounded-lg text-sm font-500"
                          style={{ 
                            background: 'var(--surface-base)', 
                            border: '1px solid var(--border-default)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleStatus(position);
                          }}
                          className="px-3 py-1.5 rounded-lg text-sm font-500"
                          style={{ 
                            background: 'var(--warning-light)', 
                            color: 'var(--warning-dark)',
                          }}
                        >
                          Pause
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleClose(position);
                          }}
                          className="px-3 py-1.5 rounded-lg text-sm font-500"
                          style={{ 
                            background: 'var(--error-light)', 
                            color: 'var(--error)',
                          }}
                        >
                          Close
                        </button>
                        {(applicantsByPosition[position.title] || 0) > 0 && (
                          <Link
                            href="/dashboard/admin/applicants"
                            onClick={(e) => e.stopPropagation()}
                            className="px-3 py-1.5 rounded-lg text-sm font-500 ml-auto"
                            style={{ 
                              background: 'var(--navy-600)', 
                              color: 'white',
                            }}
                          >
                            View applicants
                          </Link>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              {activePositions.length === 0 && (
                <div 
                  className="p-8 rounded-xl text-center"
                  style={{ 
                    background: 'var(--surface-raised)', 
                    border: '1px dashed var(--border-subtle)' 
                  }}
                >
                  <p style={{ color: 'var(--text-muted)' }}>No active positions</p>
                  <button
                    onClick={handleOpenAdd}
                    className="mt-2 text-sm font-500 hover:underline"
                    style={{ color: 'var(--navy-600)' }}
                  >
                    Create your first position
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Paused */}
          {pausedPositions.length > 0 && (
            <div>
              <h2 
                className="font-display text-lg font-600 mb-4 flex items-center gap-2"
                style={{ color: 'var(--text-primary)' }}
              >
                <span 
                  className="w-2 h-2 rounded-full"
                  style={{ background: 'var(--warning)' }}
                />
                Paused
              </h2>
              <div className="space-y-3">
                {pausedPositions.map((position) => (
                  <div
                    key={position.id}
                    className="flex items-center justify-between p-4 rounded-xl"
                    style={{ 
                      background: 'var(--surface-raised)', 
                      border: '1px solid var(--warning-light)',
                      opacity: 0.8,
                    }}
                  >
                    <div>
                      <p 
                        className="font-500"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {position.title}
                      </p>
                      <p 
                        className="text-sm"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {position.department}
                      </p>
                    </div>
                    <button
                      onClick={() => handleToggleStatus(position)}
                      className="px-3 py-1.5 rounded-lg text-sm font-500"
                      style={{ 
                        background: 'var(--success-light)', 
                        color: 'var(--success-dark)',
                      }}
                    >
                      Activate
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Closed */}
          {closedPositions.length > 0 && (
            <div>
              <h2 
                className="font-display text-lg font-600 mb-4 flex items-center gap-2"
                style={{ color: 'var(--text-muted)' }}
              >
                Closed positions
              </h2>
              <div className="space-y-3">
                {closedPositions.map((position) => (
                  <div
                    key={position.id}
                    className="flex items-center justify-between p-4 rounded-xl"
                    style={{ 
                      background: 'var(--surface-base)', 
                      border: '1px solid var(--border-subtle)',
                      opacity: 0.6,
                    }}
                  >
                    <div>
                      <p 
                        className="font-500"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {position.title}
                      </p>
                      <p 
                        className="text-sm"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Closed • {applicantsByPosition[position.title] || 0} total applicants
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setShowAddModal(false)}
        >
          <div 
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl p-6"
            style={{ background: 'var(--surface-raised)' }}
            onClick={e => e.stopPropagation()}
          >
            <h3 
              className="font-display text-xl font-600 mb-6"
              style={{ color: 'var(--text-primary)' }}
            >
              {editingPosition ? 'Edit position' : 'Create new position'}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label 
                  className="block text-sm font-500 mb-2"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Job title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg"
                  style={{ 
                    background: 'var(--surface-base)', 
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)',
                  }}
                  placeholder="e.g., Low Voltage Technician"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label 
                    className="block text-sm font-500 mb-2"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Department
                  </label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={e => setFormData(prev => ({ ...prev, department: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg"
                    style={{ 
                      background: 'var(--surface-base)', 
                      border: '1px solid var(--border-default)',
                      color: 'var(--text-primary)',
                    }}
                    placeholder="e.g., Field Operations"
                  />
                </div>
                
                <div>
                  <label 
                    className="block text-sm font-500 mb-2"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={e => setFormData(prev => ({ ...prev, type: e.target.value as JobPosition['type'] }))}
                    className="w-full px-4 py-3 rounded-lg"
                    style={{ 
                      background: 'var(--surface-base)', 
                      border: '1px solid var(--border-default)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <option value="full-time">Full-time</option>
                    <option value="part-time">Part-time</option>
                    <option value="contract">Contract</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label 
                  className="block text-sm font-500 mb-2"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Location
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={e => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg"
                  style={{ 
                    background: 'var(--surface-base)', 
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)',
                  }}
                  placeholder="e.g., Chester County, PA"
                />
              </div>
              
              <div>
                <label 
                  className="block text-sm font-500 mb-2"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg resize-none"
                  style={{ 
                    background: 'var(--surface-base)', 
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)',
                  }}
                  rows={3}
                  placeholder="Describe the role and responsibilities..."
                />
              </div>
              
              <div>
                <label 
                  className="block text-sm font-500 mb-2"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Requirements (one per line)
                </label>
                <textarea
                  value={formData.requirements}
                  onChange={e => setFormData(prev => ({ ...prev, requirements: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg resize-none"
                  style={{ 
                    background: 'var(--surface-base)', 
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)',
                  }}
                  rows={4}
                  placeholder="Valid driver's license&#10;Experience with structured cabling&#10;BICSI certification preferred"
                />
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-3 rounded-lg font-500"
                style={{ 
                  background: 'var(--surface-base)', 
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-primary)',
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 px-4 py-3 rounded-lg font-500 transition-opacity hover:opacity-90"
                style={{ background: 'var(--navy-600)', color: 'white' }}
              >
                {editingPosition ? 'Save changes' : 'Create position'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
