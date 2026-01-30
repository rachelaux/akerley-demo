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
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold mb-2">T&M ticket submitted</h2>
          <p className="text-gray-600">Sent for approval</p>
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
            className="mt-6 px-6 py-2 bg-[#ea580c] text-white rounded-lg hover:bg-[#c2410c] transition-colors"
          >
            Create another
          </button>
        </div>
      </div>
    );
  }

  return (
    <PhoneMockup>
      <div className="relative h-full bg-gray-50 flex flex-col">
        <MobileHeader title="Time & Materials" />

      <div className="flex-1 overflow-y-auto pb-20 phone-content">
      {/* Progress Indicator */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <div className={`flex-1 ${step >= 1 ? 'text-[#1e3a5f]' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 ${step >= 1 ? 'bg-[#1e3a5f] text-white' : 'bg-gray-200'}`}>
              1
            </div>
            <p className="text-xs text-center">Details</p>
          </div>
          <div className={`flex-1 ${step >= 2 ? 'text-[#1e3a5f]' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 ${step >= 2 ? 'bg-[#1e3a5f] text-white' : 'bg-gray-200'}`}>
              2
            </div>
            <p className="text-xs text-center">Materials</p>
          </div>
          <div className={`flex-1 ${step >= 3 ? 'text-[#1e3a5f]' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-1 ${step >= 3 ? 'bg-[#1e3a5f] text-white' : 'bg-gray-200'}`}>
              3
            </div>
            <p className="text-xs text-center">Signature</p>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-2xl mx-auto">
        {/* Step 1: Details */}
        {step === 1 && (
          <>
            <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Job</label>
              <select
                value={selectedJob}
                onChange={(e) => setSelectedJob(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
              >
                <option value="">Select a job</option>
                {mockJobs.filter(j => j.status === 'active' && j.type === 'T&M' && j.billingStatus !== 'archived').map(job => (
                  <option key={job.id} value={job.id}>
                    {getJobNumber(job.id)} - {job.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
              />
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Labor hours</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  value={laborHours}
                  onChange={(e) => setLaborHours(e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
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

            <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
              <div className="flex gap-2">
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Description of work performed"
                  rows={4}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c] resize-none"
                />
                <VoiceInput
                  onTranscript={(text) => {
                    setNotes(text);
                  }}
                  className="flex-shrink-0 self-start"
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">Tap the microphone to dictate your notes</p>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!selectedJob}
              className="w-full bg-[#ea580c] text-white py-4 rounded-lg font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-[#c2410c] transition-colors"
            >
              Next: Materials
            </button>
          </>
        )}

        {/* Step 2: Materials */}
        {step === 2 && (
          <>
            <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Materials used</h2>
                <button onClick={addMaterial} className="text-[#ea580c] text-sm font-medium">
                  + Add material
                </button>
              </div>

              {materials.map((material, index) => (
                <div key={index} className="mb-4 pb-4 border-b border-gray-200 last:border-0">
                  <div className="flex justify-between items-start mb-3">
                    <label className="block text-sm font-medium text-gray-700">
                      Material {index + 1}
                    </label>
                    {materials.length > 1 && (
                      <button
                        onClick={() => removeMaterial(index)}
                        className="text-red-600 text-sm"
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
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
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
                      <label className="block text-xs text-gray-600 mb-2">Quantity</label>
                      <div className="flex gap-1">
                        <input
                          type="number"
                          min="1"
                          value={material.quantity}
                          onChange={(e) => updateMaterial(index, 'quantity', parseFloat(e.target.value) || 1)}
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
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
                      <label className="block text-xs text-gray-600 mb-2">Unit cost</label>
                      <div className="flex gap-1">
                        <div className="relative flex-1">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={material.cost}
                            onChange={(e) => updateMaterial(index, 'cost', parseFloat(e.target.value) || 0)}
                            className="w-full pl-7 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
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
                    <div className="mt-2 text-sm text-gray-600">
                      Total: ${(material.quantity * material.cost).toFixed(2)}
                    </div>
                  )}
                </div>
              ))}

              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>Total material cost</span>
                  <span>${totalMaterialCost.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 bg-gray-200 text-black py-4 rounded-lg font-semibold"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 bg-[#ea580c] text-white py-4 rounded-lg font-semibold hover:bg-[#c2410c] transition-colors"
              >
                Next: Signature
              </button>
            </div>
          </>
        )}

        {/* Step 3: Signature */}
        {step === 3 && (
          <>
            <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Supervisor name
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={signedBy}
                  onChange={(e) => setSignedBy(e.target.value)}
                  placeholder="Full name and title"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ea580c] focus:border-[#ea580c]"
                />
                <VoiceInput
                  onTranscript={(text) => {
                    setSignedBy(text);
                  }}
                  className="flex-shrink-0"
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">Speak the supervisor's name</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Signature
              </label>
              <div className="border-2 border-gray-300 rounded-lg overflow-hidden">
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
                  style={{ maxHeight: '200px' }}
                />
              </div>
              <button
                onClick={clearSignature}
                className="mt-2 text-sm text-red-600"
              >
                Clear signature
              </button>
            </div>

            {/* Summary */}
            <div className="bg-gray-100 rounded-lg p-6 mb-4">
              <h3 className="font-semibold mb-3">Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Labor hours:</span>
                  <span>{laborHours} hrs</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Materials:</span>
                  <span>${totalMaterialCost.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 bg-gray-200 text-black py-4 rounded-lg font-semibold"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={!signedBy || !signature}
                className="flex-1 bg-[#ea580c] text-white py-4 rounded-lg font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-[#c2410c] transition-colors"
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
