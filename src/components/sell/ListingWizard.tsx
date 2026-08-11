'use client';

import React, { useState } from 'react';
import { CpuSocket, GpuVram, GpuPowerPins, ListingCategory, ListingCondition, FulfillmentTrack } from '@/types';
import { Cpu, HardDrive, ShieldCheck, CheckCircle2, ChevronRight, AlertCircle, Clock } from 'lucide-react';

export function ListingWizard() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<'CPU' | 'GPU'>('CPU');
  const [condition, setCondition] = useState('PRE_OWNED');
  const [city, setCity] = useState('Bengaluru');
  const [pincode, setPincode] = useState('560001');

  // Category Tech Specs - CPU
  const [cpuSocket, setCpuSocket] = useState<CpuSocket>(CpuSocket.AM4);
  const [cpuTdp, setCpuTdp] = useState('105W');
  const [cpuCores, setCpuCores] = useState('8C/16T');

  // Category Tech Specs - GPU
  const [gpuVram, setGpuVram] = useState<GpuVram>(GpuVram.VRAM_16GB_GDDR6X);
  const [gpuTdp, setGpuTdp] = useState('285W');
  const [gpuPowerPins, setGpuPowerPins] = useState<GpuPowerPins>(GpuPowerPins.PIN_12VHPWR);
  const [gpuLengthMm, setGpuLengthMm] = useState('304');

  // General Specs (GST Invoice, Box)
  const [hasInvoice, setHasInvoice] = useState(true);
  const [hasOriginalBox, setHasOriginalBox] = useState(true);

  // Seller Privacy & Preferences
  const [phoneCallEnabled, setPhoneCallEnabled] = useState(true);
  const [whatsappEnabled, setWhatsappEnabled] = useState(true);
  const [inAppChatEnabled, setInAppChatEnabled] = useState(true);
  const [callStart, setCallStart] = useState('10:00');
  const [callEnd, setCallEnd] = useState('20:00');

  // Fulfillment Tracks
  const [enableLocalPickup, setEnableLocalPickup] = useState(true);
  const [enableCourierEscrow, setEnableCourierEscrow] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const technicalSpecs =
      category === 'CPU'
        ? {
            socket: cpuSocket,
            tdp: cpuTdp,
            coresThreads: cpuCores,
            hasInvoice,
            hasOriginalBox,
          }
        : {
            vram: gpuVram,
            tdp: gpuTdp,
            powerPins: gpuPowerPins,
            lengthMm: Number(gpuLengthMm),
            hasInvoice,
            hasOriginalBox,
          };

    const fulfillmentTracks = [];
    if (enableLocalPickup) fulfillmentTracks.push('LOCAL_PICKUP');
    if (enableCourierEscrow) fulfillmentTracks.push('COURIER_ESCROW');

    try {
      const res = await fetch('/api/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          price: Number(price),
          category,
          condition,
          technicalSpecs,
          contactPreferences: {
            phone_call_enabled: phoneCallEnabled,
            whatsapp_enabled: whatsappEnabled,
            in_app_chat_enabled: inAppChatEnabled,
            use_masked_calling: false,
            call_available_hours: { start: callStart, end: callEnd },
          },
          fulfillmentTracks,
          location: {
            latitude: 12.9716,
            longitude: 77.5946,
            city,
            pincode,
            state: 'Karnataka',
          },
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create listing');

      setSuccess(true);
    } catch (err: any) {
      setError(err?.message || 'Failed to submit listing');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-pcb-card border border-pcb-border rounded-xl p-8 text-center space-y-4 max-w-lg mx-auto">
        <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-white">Listing Published!</h3>
        <p className="text-gray-400 text-sm">
          Your PC hardware listing is live on PCB with technical specs and seller privacy controls.
        </p>
        <a
          href="/"
          className="inline-block px-6 py-3 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-lg transition-colors text-sm"
        >
          View Marketplace
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-pcb-card border border-pcb-border rounded-xl p-6 sm:p-8 space-y-6 shadow-2xl">
      <div className="border-b border-pcb-border pb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Smart Hardware Listing Wizard</h2>
          <p className="text-xs text-gray-400">Step {step} of 3 — Technical Specifications & Seller Privacy</p>
        </div>
        <div className="flex space-x-1.5 font-mono text-xs">
          <span className={`px-2.5 py-1 rounded ${step === 1 ? 'bg-pcb-accent text-slate-950 font-bold' : 'bg-slate-800 text-gray-400'}`}>1</span>
          <span className={`px-2.5 py-1 rounded ${step === 2 ? 'bg-pcb-accent text-slate-950 font-bold' : 'bg-slate-800 text-gray-400'}`}>2</span>
          <span className={`px-2.5 py-1 rounded ${step === 3 ? 'bg-pcb-accent text-slate-950 font-bold' : 'bg-slate-800 text-gray-400'}`}>3</span>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* STEP 1: Basic Information */}
      {step === 1 && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">Listing Title</label>
            <input
              type="text"
              placeholder="e.g. AMD Ryzen 7 5800X3D Processor (AM4 Socket)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 bg-pcb-dark border border-pcb-border rounded-lg text-white text-sm focus:outline-none focus:border-pcb-accent"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">Asking Price (₹ INR)</label>
              <input
                type="number"
                placeholder="19500"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-2.5 bg-pcb-dark border border-pcb-border rounded-lg text-white text-sm focus:outline-none focus:border-pcb-accent"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">Hardware Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as 'CPU' | 'GPU')}
                className="w-full px-4 py-2.5 bg-pcb-dark border border-pcb-border rounded-lg text-white text-sm focus:outline-none focus:border-pcb-accent font-semibold"
              >
                <option value="CPU">CPU (Processor)</option>
                <option value="GPU">GPU (Graphics Card)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full px-4 py-2.5 bg-pcb-dark border border-pcb-border rounded-lg text-white text-sm focus:outline-none focus:border-pcb-accent"
              >
                <option value="PRE_OWNED">Pre-Owned</option>
                <option value="OPEN_BOX">Open-Box</option>
                <option value="REFURBISHED">Refurbished</option>
                <option value="NEW">Brand New</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-4 py-2.5 bg-pcb-dark border border-pcb-border rounded-lg text-white text-sm focus:outline-none focus:border-pcb-accent"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">Pincode</label>
              <input
                type="text"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="w-full px-4 py-2.5 bg-pcb-dark border border-pcb-border rounded-lg text-white text-sm focus:outline-none focus:border-pcb-accent"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">Description & Warranty Info</label>
            <textarea
              rows={3}
              placeholder="Describe condition, benchmarks, usage history, and invoice status..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2.5 bg-pcb-dark border border-pcb-border rounded-lg text-white text-sm focus:outline-none focus:border-pcb-accent"
            />
          </div>

          <button
            onClick={() => {
              if (!title || !price) {
                setError('Title and Asking Price are required.');
                return;
              }
              setError('');
              setStep(2);
            }}
            className="w-full py-3 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-lg transition-colors text-sm flex items-center justify-center space-x-2"
          >
            <span>Continue to Technical Specs</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* STEP 2: Category-Specific Technical Dropdowns */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="p-3 bg-pcb-dark border border-pcb-border rounded-lg flex items-center space-x-2 text-xs text-pcb-accent font-mono font-bold">
            <Cpu className="w-4 h-4" />
            <span>Category Specs Mode: {category}</span>
          </div>

          {category === 'CPU' ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">Socket Type</label>
                <select
                  value={cpuSocket}
                  onChange={(e) => setCpuSocket(e.target.value as CpuSocket)}
                  className="w-full px-4 py-2.5 bg-pcb-dark border border-pcb-border rounded-lg text-white text-sm focus:outline-none focus:border-pcb-accent font-mono"
                >
                  <option value={CpuSocket.AM4}>AM4</option>
                  <option value={CpuSocket.AM5}>AM5</option>
                  <option value={CpuSocket.LGA1700}>LGA1700</option>
                  <option value={CpuSocket.LGA1200}>LGA1200</option>
                  <option value={CpuSocket.LGA1151}>LGA1151</option>
                  <option value={CpuSocket.TR4}>TR4</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">TDP Wattage</label>
                <select
                  value={cpuTdp}
                  onChange={(e) => setCpuTdp(e.target.value)}
                  className="w-full px-4 py-2.5 bg-pcb-dark border border-pcb-border rounded-lg text-white text-sm focus:outline-none focus:border-pcb-accent"
                >
                  <option value="65W">65W</option>
                  <option value="105W">105W</option>
                  <option value="125W">125W</option>
                  <option value="170W">170W</option>
                </select>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">VRAM Capacity</label>
                <select
                  value={gpuVram}
                  onChange={(e) => setGpuVram(e.target.value as GpuVram)}
                  className="w-full px-4 py-2.5 bg-pcb-dark border border-pcb-border rounded-lg text-white text-sm focus:outline-none focus:border-pcb-accent font-mono"
                >
                  <option value={GpuVram.VRAM_8GB_GDDR6}>8GB GDDR6</option>
                  <option value={GpuVram.VRAM_12GB_GDDR6X}>12GB GDDR6X</option>
                  <option value={GpuVram.VRAM_16GB_GDDR6X}>16GB GDDR6X</option>
                  <option value={GpuVram.VRAM_24GB_GDDR6X}>24GB GDDR6X</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">Power Pin Connectors</label>
                <select
                  value={gpuPowerPins}
                  onChange={(e) => setGpuPowerPins(e.target.value as GpuPowerPins)}
                  className="w-full px-4 py-2.5 bg-pcb-dark border border-pcb-border rounded-lg text-white text-sm focus:outline-none focus:border-pcb-accent"
                >
                  <option value={GpuPowerPins.PIN_8}>1x 8-pin</option>
                  <option value={GpuPowerPins.PIN_8_8}>2x 8-pin</option>
                  <option value={GpuPowerPins.PIN_8_8_8}>3x 8-pin</option>
                  <option value={GpuPowerPins.PIN_12VHPWR}>12VHPWR 16-pin</option>
                </select>
              </div>
            </div>
          )}

          <div className="flex items-center space-x-6 pt-2">
            <label className="flex items-center space-x-2 text-xs text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={hasInvoice}
                onChange={(e) => setHasInvoice(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-900 border-gray-700 text-pcb-accent focus:ring-0"
              />
              <span>Original GST Invoice Available</span>
            </label>
            <label className="flex items-center space-x-2 text-xs text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={hasOriginalBox}
                onChange={(e) => setHasOriginalBox(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-900 border-gray-700 text-pcb-accent focus:ring-0"
              />
              <span>Original Box Available</span>
            </label>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              onClick={() => setStep(1)}
              className="w-1/2 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg transition-colors text-sm"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              className="w-1/2 py-3 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-lg transition-colors text-sm flex items-center justify-center space-x-2"
            >
              <span>Continue to Privacy Controls</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Seller Privacy & Preference Controls */}
      {step === 3 && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg space-y-1">
            <h4 className="text-xs font-bold text-white uppercase flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Seller Privacy & Contact Preference Controls</span>
            </h4>
            <p className="text-[11px] text-gray-400">Control how buyers can reach out to you for this hardware item.</p>
          </div>

          <div className="space-y-2 text-xs text-gray-300">
            <label className="flex items-center space-x-2 cursor-pointer p-2.5 bg-pcb-dark rounded border border-pcb-border">
              <input
                type="checkbox"
                checked={phoneCallEnabled}
                onChange={(e) => setPhoneCallEnabled(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-900 border-gray-700 text-pcb-accent"
              />
              <span>Display my phone number for direct calls (Behind OTP Wall)</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer p-2.5 bg-pcb-dark rounded border border-pcb-border">
              <input
                type="checkbox"
                checked={whatsappEnabled}
                onChange={(e) => setWhatsappEnabled(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-900 border-gray-700 text-pcb-accent"
              />
              <span>Allow buyers to contact me directly on WhatsApp (wa.me link)</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer p-2.5 bg-pcb-dark rounded border border-pcb-border">
              <input
                type="checkbox"
                checked={inAppChatEnabled}
                onChange={(e) => setInAppChatEnabled(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-900 border-gray-700 text-pcb-accent"
              />
              <span>Allow in-app real-time chat</span>
            </label>
          </div>

          {/* Preferred Call Window Pickers */}
          {phoneCallEnabled && (
            <div className="p-3 bg-pcb-dark border border-pcb-border rounded-lg space-y-2">
              <label className="block text-xs font-semibold text-gray-300 uppercase flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-pcb-accent" />
                <span>Preferred Call Window</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-[10px] text-gray-400 block">Call Start Time</span>
                  <input
                    type="time"
                    value={callStart}
                    onChange={(e) => setCallStart(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded text-white text-xs font-mono"
                  />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block">Call End Time</span>
                  <input
                    type="time"
                    value={callEnd}
                    onChange={(e) => setCallEnd(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded text-white text-xs font-mono"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-1/2 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg transition-colors text-sm"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={loading}
              className="w-1/2 py-3 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-lg transition-colors text-sm flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? 'Publishing...' : 'Publish Listing'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
