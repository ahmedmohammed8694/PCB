'use client';

import React, { useState, useEffect } from 'react';
import { SafeSwapPointDto } from '@/types';
import { MapPin, Plus, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function AdminSafeSwapPointsPage() {
  const [points, setPoints] = useState<SafeSwapPointDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form State
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [pincode, setPincode] = useState('560002');
  const [state, setState] = useState('Karnataka');
  const [latitude, setLatitude] = useState('12.9658');
  const [longitude, setLongitude] = useState('77.5815');

  const fetchPoints = async () => {
    try {
      const res = await fetch('/api/safe-swap-points');
      const data = await res.json();
      if (Array.isArray(data)) setPoints(data);
    } catch (err) {}
  };

  useEffect(() => {
    fetchPoints();
  }, []);

  const handleAddPoint = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMsg('');

    try {
      const res = await fetch('/api/safe-swap-points', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          address,
          city,
          pincode,
          state,
          latitude,
          longitude,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add point');

      setSuccessMsg(`Successfully added "${data.name}" as a Safe Swap Point!`);
      setName('');
      setAddress('');
      fetchPoints();
    } catch (err: any) {
      setError(err?.message || 'Error creating Safe Swap Point');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8 text-white">
      <div className="flex items-center justify-between border-b border-pcb-border pb-4">
        <div>
          <h1 className="text-2xl font-bold">Admin: Partner Safe Swap Points</h1>
          <p className="text-xs text-gray-400">Manage verified offline repair shops & cafes for local meetups</p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
          <ShieldCheck className="w-4 h-4" />
          <span>Admin Portal Active</span>
        </div>
      </div>

      {successMsg && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-300 text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successMsg}</span>
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form to add partner shop */}
        <div className="bg-pcb-card border border-pcb-border rounded-xl p-6 space-y-4">
          <h3 className="font-bold text-sm text-pcb-accent flex items-center space-x-1.5">
            <Plus className="w-4 h-4" />
            <span>Add Partner Repair Shop</span>
          </h3>

          <form onSubmit={handleAddPoint} className="space-y-3">
            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">Partner Shop Name</label>
              <input
                type="text"
                placeholder="e.g. FixIT Tech Lab - SP Road"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded text-xs text-white"
                required
              />
            </div>

            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">Street Address</label>
              <input
                type="text"
                placeholder="#42, SP Road Hardware Hub"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded text-xs text-white"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-gray-300 font-semibold mb-1">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-300 font-semibold mb-1">Pincode</label>
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-gray-300 font-semibold mb-1">Latitude</label>
                <input
                  type="text"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded text-xs font-mono text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-300 font-semibold mb-1">Longitude</label>
                <input
                  type="text"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded text-xs font-mono text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded text-xs transition-colors"
            >
              {loading ? 'Adding...' : 'Register Safe Swap Point'}
            </button>
          </form>
        </div>

        {/* List of active Safe Swap Points */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-bold text-sm text-white">Active Safe Swap Points ({points.length})</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {points.map((pt) => (
              <div key={pt.id} className="bg-pcb-card border border-pcb-border rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-white">{pt.name}</span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    VERIFIED
                  </span>
                </div>
                <p className="text-xs text-gray-400 flex items-start space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-pcb-accent flex-shrink-0 mt-0.5" />
                  <span>{pt.addressLine || (pt as any).address}, {pt.city} - {pt.pincode}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
