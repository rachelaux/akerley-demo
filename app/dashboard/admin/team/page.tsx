'use client';

import { useState } from 'react';
import Link from 'next/link';
import DashboardHeader from '@/components/DashboardHeader';
import { mockEmployees, Employee } from '@/lib/mockData';
import { toast } from 'sonner';

export default function TeamManagement() {
  const [employees, setEmployees] = useState<Employee[]>(mockEmployees);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    role: 'field_staff' as Employee['role'],
    hourlyRate: 42,
  });

  const roleLabels: Record<Employee['role'], string> = {
    owner: 'Owner',
    office_manager: 'Office Manager',
    project_manager: 'Project Manager',
    field_staff: 'Field Technician',
  };

  const roleColors: Record<Employee['role'], { bg: string; text: string; border: string }> = {
    owner: { bg: 'var(--purple-50)', text: 'var(--purple-700)', border: 'var(--purple-200)' },
    office_manager: { bg: 'var(--navy-50)', text: 'var(--navy-600)', border: 'var(--navy-200)' },
    project_manager: { bg: 'var(--orange-50)', text: 'var(--orange-700)', border: 'var(--orange-200)' },
    field_staff: { bg: 'var(--success-light)', text: 'var(--success-dark)', border: 'var(--success)' },
  };

  const handleOpenAdd = () => {
    setFormData({ name: '', role: 'field_staff', hourlyRate: 42 });
    setEditingEmployee(null);
    setShowAddModal(true);
  };

  const handleOpenEdit = (employee: Employee) => {
    setFormData({ 
      name: employee.name, 
      role: employee.role, 
      hourlyRate: employee.hourlyRate 
    });
    setEditingEmployee(employee);
    setShowAddModal(true);
  };

  const handleSave = () => {
    if (!formData.name.trim()) {
      toast.error('Please enter a name');
      return;
    }

    if (editingEmployee) {
      setEmployees(prev => prev.map(e => 
        e.id === editingEmployee.id 
          ? { ...e, name: formData.name, role: formData.role, hourlyRate: formData.hourlyRate }
          : e
      ));
      toast.success('Employee updated');
    } else {
      const newEmployee: Employee = {
        id: `e${Date.now()}`,
        name: formData.name,
        role: formData.role,
        hourlyRate: formData.hourlyRate,
      };
      setEmployees(prev => [...prev, newEmployee]);
      toast.success('Employee added');
    }
    setShowAddModal(false);
  };

  const handleRemove = (employee: Employee) => {
    if (employee.role === 'owner') {
      toast.error('Cannot remove owner');
      return;
    }
    setEmployees(prev => prev.filter(e => e.id !== employee.id));
    toast.success('Employee removed');
  };

  // Group employees by role
  const grouped = {
    owner: employees.filter(e => e.role === 'owner'),
    office_manager: employees.filter(e => e.role === 'office_manager'),
    project_manager: employees.filter(e => e.role === 'project_manager'),
    field_staff: employees.filter(e => e.role === 'field_staff'),
  };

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
          <span style={{ color: 'var(--text-secondary)' }}>Team</span>
        </div>

        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 
              className="font-display text-fluid-lg font-700 mb-1"
              style={{ color: 'var(--text-primary)' }}
            >
              Team Management
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Manage employees, roles, and billing rates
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
            Add employee
          </button>
        </div>

        {/* Team summary */}
        <div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 p-4 rounded-xl"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
        >
          <div>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Total team</p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
              {employees.length}
            </p>
          </div>
          <div>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Field technicians</p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
              {grouped.field_staff.length}
            </p>
          </div>
          <div>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Management</p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
              {grouped.owner.length + grouped.office_manager.length + grouped.project_manager.length}
            </p>
          </div>
          <div>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Avg. rate</p>
            <p className="font-display text-2xl font-700" style={{ color: 'var(--text-primary)' }}>
              ${Math.round(employees.reduce((s, e) => s + e.hourlyRate, 0) / employees.length)}/hr
            </p>
          </div>
        </div>

        {/* Employee list by role */}
        <div className="space-y-8">
          {(Object.keys(grouped) as Employee['role'][]).map((role) => (
            <div key={role}>
              <div className="flex items-center gap-3 mb-4">
                <h2 
                  className="font-display text-lg font-600"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {roleLabels[role]}
                </h2>
                <span 
                  className="px-2 py-0.5 text-sm rounded-full"
                  style={{ 
                    background: roleColors[role].bg, 
                    color: roleColors[role].text,
                    border: `1px solid ${roleColors[role].border}`,
                  }}
                >
                  {grouped[role].length}
                </span>
              </div>
              
              <div className="grid gap-3">
                {grouped[role].map((employee) => (
                  <div
                    key={employee.id}
                    className="flex items-center justify-between p-4 rounded-xl transition-shadow hover:shadow-md"
                    style={{ 
                      background: 'var(--surface-raised)', 
                      border: '1px solid var(--border-subtle)' 
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center font-600 text-lg"
                        style={{ 
                          background: roleColors[role].bg, 
                          color: roleColors[role].text,
                        }}
                      >
                        {employee.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p 
                          className="font-500"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {employee.name}
                        </p>
                        <p 
                          className="text-sm"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {roleLabels[role]}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p 
                          className="font-display font-600"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          ${employee.hourlyRate}/hr
                        </p>
                        <p 
                          className="text-sm"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Billing rate
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleOpenEdit(employee)}
                          className="p-2 rounded-lg transition-colors hover:bg-[var(--surface-base)]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        {role !== 'owner' && (
                          <button
                            onClick={() => handleRemove(employee)}
                            className="p-2 rounded-lg transition-colors hover:bg-[var(--error-light)]"
                            style={{ color: 'var(--error)' }}
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                
                {grouped[role].length === 0 && (
                  <div 
                    className="p-6 rounded-xl text-center"
                    style={{ 
                      background: 'var(--surface-raised)', 
                      border: '1px dashed var(--border-subtle)' 
                    }}
                  >
                    <p style={{ color: 'var(--text-muted)' }}>No employees in this role</p>
                  </div>
                )}
              </div>
            </div>
          ))}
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
            className="w-full max-w-md rounded-2xl p-6"
            style={{ background: 'var(--surface-raised)' }}
            onClick={e => e.stopPropagation()}
          >
            <h3 
              className="font-display text-xl font-600 mb-6"
              style={{ color: 'var(--text-primary)' }}
            >
              {editingEmployee ? 'Edit employee' : 'Add new employee'}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label 
                  className="block text-sm font-500 mb-2"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Full name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg"
                  style={{ 
                    background: 'var(--surface-base)', 
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)',
                  }}
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label 
                  className="block text-sm font-500 mb-2"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Role
                </label>
                <select
                  value={formData.role}
                  onChange={e => setFormData(prev => ({ ...prev, role: e.target.value as Employee['role'] }))}
                  className="w-full px-4 py-3 rounded-lg"
                  style={{ 
                    background: 'var(--surface-base)', 
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <option value="field_staff">Field Technician</option>
                  <option value="project_manager">Project Manager</option>
                  <option value="office_manager">Office Manager</option>
                  <option value="owner">Owner</option>
                </select>
              </div>
              
              <div>
                <label 
                  className="block text-sm font-500 mb-2"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Billing rate ($/hr)
                </label>
                <input
                  type="number"
                  value={formData.hourlyRate}
                  onChange={e => setFormData(prev => ({ ...prev, hourlyRate: Number(e.target.value) }))}
                  className="w-full px-4 py-3 rounded-lg"
                  style={{ 
                    background: 'var(--surface-base)', 
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)',
                  }}
                  min={0}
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
                {editingEmployee ? 'Save changes' : 'Add employee'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
