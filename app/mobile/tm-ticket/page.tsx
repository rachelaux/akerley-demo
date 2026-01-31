'use client';

import { useState, useRef } from 'react';
import { mockJobs, getJobNumber } from '@/lib/mockData';
import MobileHeader from '@/components/MobileHeader';
import MobileNav from '@/components/MobileNav';
import PhoneMockup from '@/components/PhoneMockup';
import VoiceInput from '@/components/VoiceInput';

interface Material {
  item: string;
  quantity: number;
  cost: number;
}

export default function MobileTMTicket() {
  const [step, setStep] = useState(1);
  const [selectedJob, setSelectedJob] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [laborHours, setLaborHours] = useState('8');
  const [materials, setMaterials] = useState<Material[]>([
    { item: '', quantity: 1, cost: 0 }
  ]);
  const [notes, setNotes] = useState('');
  const [signedBy, setSignedBy] = useState('');
  const [signature, setSignature] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const addMaterial = () => {
    setMaterials([...materials, { item: '', quantity: 1, cost: 0 }]);
  };

  const updateMaterial = (index: number, field: keyof Material, value: string | number) => {
    const updated = [...materials];
    updated[index] = { ...updated[index], [field]: value };
    setMaterials(updated);
  };

  const removeMaterial = (index: number) => {
    setMaterials(materials.filter((_, i) => i !== index));
  };

  const totalMaterialCost = materials.reduce((sum, m) => sum + (m.quantity * m.cost), 0);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      setIsDrawing(true);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.lineTo(x, y);
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas) {
      setSignature(canvas.toDataURL());
    }
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setSignature('');
      }
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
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
            T&M ticket submitted
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>Sent for approval</p>
          <button
            onClick={() => {
              setSubmitted(false);
              setStep(1);
              setSelectedJob('');
              setMaterials([{ item: '', quantity: 1, cost: 0 }]);
              setNotes('');
              setSignedBy('');
              setSignature('');
              clearSignature();
            }}
            className="mt-6 px-6 py-2 rounded-lg font-600 text-white transition-colors"
            style={{ background: 'var(--orange-500)' }}
          >
            Create another
          </button>
        </div>
      </div>
    );
  }

  return (
    <PhoneMockup>
      <div className="relative h-full flex flex-col" style={{ background: 'var(--surface-base)' }}>
        <MobileHeader title="Time & materials" />

        <div className="flex-1 overflow-y-auto pb-20 phone-content">
          {/* Progress indicator */}
          <div 
            className="px-4 py-4"
            style={{ background: 'var(--surface-raised)', borderBottom: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-center justify-between max-w-2xl mx-auto">
              <div className="flex-1 text-center">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 text-sm font-600"
                  style={{ 
                    background: step >= 1 ? 'var(--navy-700)' : 'var(--neutral-200)',
                    color: step >= 1 ? 'white' : 'var(--text-muted)'
                  }}
                >
                  1
                </div>
                <p className="text-xs" style={{ color: step >= 1 ? 'var(--navy-700)' : 'var(--text-muted)' }}>
                  Details
                </p>
              </div>
              <div className="flex-1 text-center">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 text-sm font-600"
                  style={{ 
                    background: step >= 2 ? 'var(--navy-700)' : 'var(--neutral-200)',
                    color: step >= 2 ? 'white' : 'var(--text-muted)'
                  }}
                >
                  2
                </div>
                <p className="text-xs" style={{ color: step >= 2 ? 'var(--navy-700)' : 'var(--text-muted)' }}>
                  Materials
                </p>
              </div>
              <div className="flex-1 text-center">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 text-sm font-600"
                  style={{ 
                    background: step >= 3 ? 'var(--navy-700)' : 'var(--neutral-200)',
                    color: step >= 3 ? 'white' : 'var(--text-muted)'
                  }}
                >
                  3
                </div>
                <p className="text-xs" style={{ color: step >= 3 ? 'var(--navy-700)' : 'var(--text-muted)' }}>
                  Signature
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 max-w-2xl mx-auto">
            {/* Step 1: Details */}
            {step === 1 && (
              <>
                <div 
                  className="rounded-xl p-4 mb-4"
                  style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
                >
                  <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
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
                    {mockJobs.filter(j => j.status === 'active' && j.type === 'T&M' && j.billingStatus !== 'archived').map(job => (
                      <option key={job.id} value={job.id}>
                        {getJobNumber(job.id)} - {job.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div 
                  className="rounded-xl p-4 mb-4"
                  style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
                >
                  <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg font-500"
                    style={{ 
                      background: 'var(--neutral-100)',
                      border: '1px solid var(--border-default)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>

                <div 
                  className="rounded-xl p-4 mb-4"
                  style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
                >
                  <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Labor hours
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      value={laborHours}
                      onChange={(e) => setLaborHours(e.target.value)}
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
                        if (!isNaN(number) && number >= 0) {
                          setLaborHours(number.toString());
                        }
                      }}
                      className="flex-shrink-0"
                    />
                  </div>
                </div>

                <div 
                  className="rounded-xl p-4 mb-4"
                  style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
                >
                  <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Notes
                  </label>
                  <div className="flex gap-2">
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Description of work performed"
                      rows={4}
                      className="flex-1 px-4 py-3 rounded-lg font-500 resize-none"
                      style={{ 
                        background: 'var(--neutral-100)',
                        border: '1px solid var(--border-default)',
                        color: 'var(--text-primary)'
                      }}
                    />
                    <VoiceInput
                      onTranscript={(text) => {
                        setNotes(text);
                      }}
                      className="flex-shrink-0 self-start"
                    />
                  </div>
                  <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                    Tap the microphone to dictate
                  </p>
                </div>

                <button
                  onClick={() => setStep(2)}
                  disabled={!selectedJob}
                  className="w-full py-3 rounded-xl font-600 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  style={{ background: 'var(--orange-500)' }}
                >
                  Next: Materials
                </button>
              </>
            )}

            {/* Step 2: Materials */}
            {step === 2 && (
              <>
                <div 
                  className="rounded-xl p-4 mb-4"
                  style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
                >
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="font-display font-600" style={{ color: 'var(--text-primary)' }}>
                      Materials used
                    </h2>
                    <button 
                      onClick={addMaterial} 
                      className="text-sm font-600"
                      style={{ color: 'var(--orange-500)' }}
                    >
                      + Add material
                    </button>
                  </div>

                  {materials.map((material, index) => (
                    <div 
                      key={index} 
                      className="mb-4 pb-4 last:mb-0 last:pb-0"
                      style={{ borderBottom: index < materials.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <label className="block text-sm font-500" style={{ color: 'var(--text-secondary)' }}>
                          Material {index + 1}
                        </label>
                        {materials.length > 1 && (
                          <button
                            onClick={() => removeMaterial(index)}
                            className="text-sm"
                            style={{ color: 'var(--error)' }}
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      <div className="flex gap-2 mb-3">
                        <input
                          type="text"
                          value={material.item}
                          onChange={(e) => updateMaterial(index, 'item', e.target.value)}
                          placeholder="Item description"
                          className="flex-1 px-4 py-3 rounded-lg font-500"
                          style={{ 
                            background: 'var(--neutral-100)',
                            border: '1px solid var(--border-default)',
                            color: 'var(--text-primary)'
                          }}
                        />
                        <VoiceInput
                          onTranscript={(text) => {
                            updateMaterial(index, 'item', text);
                          }}
                          className="flex-shrink-0"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs mb-2" style={{ color: 'var(--text-muted)' }}>
                            Quantity
                          </label>
                          <div className="flex gap-1">
                            <input
                              type="number"
                              min="1"
                              value={material.quantity}
                              onChange={(e) => updateMaterial(index, 'quantity', parseFloat(e.target.value) || 1)}
                              className="flex-1 px-3 py-2 rounded-lg font-500"
                              style={{ 
                                background: 'var(--neutral-100)',
                                border: '1px solid var(--border-default)',
                                color: 'var(--text-primary)'
                              }}
                            />
                            <VoiceInput
                              onTranscript={(text) => {
                                const number = parseFloat(text.replace(/[^\d.]/g, ''));
                                if (!isNaN(number) && number >= 1) {
                                  updateMaterial(index, 'quantity', number);
                                }
                              }}
                              className="flex-shrink-0"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs mb-2" style={{ color: 'var(--text-muted)' }}>
                            Unit cost
                          </label>
                          <div className="flex gap-1">
                            <div className="relative flex-1">
                              <span 
                                className="absolute left-3 top-1/2 -translate-y-1/2"
                                style={{ color: 'var(--text-muted)' }}
                              >$</span>
                              <input
                                type="number"
                                step="0.01"
                                min="0"
                                value={material.cost}
                                onChange={(e) => updateMaterial(index, 'cost', parseFloat(e.target.value) || 0)}
                                className="w-full pl-6 pr-3 py-2 rounded-lg font-500"
                                style={{ 
                                  background: 'var(--neutral-100)',
                                  border: '1px solid var(--border-default)',
                                  color: 'var(--text-primary)'
                                }}
                              />
                            </div>
                            <VoiceInput
                              onTranscript={(text) => {
                                const number = parseFloat(text.replace(/[^\d.]/g, ''));
                                if (!isNaN(number) && number >= 0) {
                                  updateMaterial(index, 'cost', number);
                                }
                              }}
                              className="flex-shrink-0"
                            />
                          </div>
                        </div>
                      </div>

                      {material.item && material.quantity > 0 && material.cost > 0 && (
                        <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                          Total: ${(material.quantity * material.cost).toFixed(2)}
                        </p>
                      )}
                    </div>
                  ))}

                  <div 
                    className="mt-4 pt-4"
                    style={{ borderTop: '1px solid var(--border-subtle)' }}
                  >
                    <div className="flex justify-between items-center font-display font-600">
                      <span style={{ color: 'var(--text-primary)' }}>Total material cost</span>
                      <span style={{ color: 'var(--text-primary)' }}>${totalMaterialCost.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 rounded-xl font-600 transition-colors"
                    style={{ background: 'var(--neutral-200)', color: 'var(--text-primary)' }}
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 py-3 rounded-xl font-600 text-white transition-colors"
                    style={{ background: 'var(--orange-500)' }}
                  >
                    Next: Signature
                  </button>
                </div>
              </>
            )}

            {/* Step 3: Signature */}
            {step === 3 && (
              <>
                <div 
                  className="rounded-xl p-4 mb-4"
                  style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
                >
                  <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Supervisor name
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={signedBy}
                      onChange={(e) => setSignedBy(e.target.value)}
                      placeholder="Full name and title"
                      className="flex-1 px-4 py-3 rounded-lg font-500"
                      style={{ 
                        background: 'var(--neutral-100)',
                        border: '1px solid var(--border-default)',
                        color: 'var(--text-primary)'
                      }}
                    />
                    <VoiceInput
                      onTranscript={(text) => {
                        setSignedBy(text);
                      }}
                      className="flex-shrink-0"
                    />
                  </div>
                  <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                    Speak the supervisor's name
                  </p>
                </div>

                <div 
                  className="rounded-xl p-4 mb-4"
                  style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
                >
                  <label className="block text-sm font-500 mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Signature
                  </label>
                  <div 
                    className="rounded-lg overflow-hidden"
                    style={{ border: '2px solid var(--border-default)' }}
                  >
                    <canvas
                      ref={canvasRef}
                      width={400}
                      height={200}
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                      className="w-full touch-none"
                      style={{ maxHeight: '200px', background: 'white' }}
                    />
                  </div>
                  <button
                    onClick={clearSignature}
                    className="mt-2 text-sm"
                    style={{ color: 'var(--error)' }}
                  >
                    Clear signature
                  </button>
                </div>

                {/* Summary */}
                <div 
                  className="rounded-xl p-4 mb-4"
                  style={{ background: 'var(--neutral-100)' }}
                >
                  <h3 className="font-display font-600 mb-3" style={{ color: 'var(--text-primary)' }}>
                    Summary
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--text-secondary)' }}>Labor hours:</span>
                      <span style={{ color: 'var(--text-primary)' }}>{laborHours} hrs</span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--text-secondary)' }}>Materials:</span>
                      <span style={{ color: 'var(--text-primary)' }}>${totalMaterialCost.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-3 rounded-xl font-600 transition-colors"
                    style={{ background: 'var(--neutral-200)', color: 'var(--text-primary)' }}
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={!signedBy || !signature}
                    className="flex-1 py-3 rounded-xl font-600 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    style={{ background: 'var(--orange-500)' }}
                  >
                    Submit ticket
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        <MobileNav />
      </div>
    </PhoneMockup>
  );
}
