'use client';

import React, { useState, useEffect } from 'react';
import { MeetupLocationType, SafeSwapPointDto } from '@pcb/shared-types';
import { Calendar, Clock, MapPin, ShieldCheck, X } from 'lucide-react';

interface MeetupProposerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPropose: (details: {
    date: string;
    time: string;
    locationType: MeetupLocationType;
    locationName: string;
  }) => void;
}

export function MeetupProposerModal({
  isOpen,
  onClose,
  onPropose,
}: MeetupProposerModalProps) {
  const [date, setDate] = useState('2026-08-15');
  const [time, setTime] = useState('16:00');
  const [locationType, setLocationType] = useState<MeetupLocationType>('SAFE_SWAP_POINT');
  const [safeSwapPoints, setSafeSwapPoints] = useState<SafeSwapPointDto[]>([]);
  const [selectedSspId, setSelectedSspId] = useState<string>('');
  const [customLocationName, setCustomLocationName] = useState('Starbucks Indiranagar');

  useEffect(() => {
    if (isOpen) {
      // Fetch available Safe Swap Points from API
      fetch('/api/safe-swap-points')
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setSafeSwapPoints(data);
            if (data.length > 0) setSelectedSspId(data[0].id);
          }
        })
        .catch(() => {});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let locationName = customLocationName;

    if (locationType === 'SAFE_SWAP_POINT') {
      const ssp = safeSwapPoints.find((s) => s.id === selectedSspId);
      locationName = ssp ? ssp.name : 'Safe Swap Point Repair Shop';
    } else if (locationType === 'SELLER_SPOT') {
      locationName = "Seller's Spot (Address revealed after confirmation)";
    }

    onPropose({
      date,
      time,
      locationType,
      locationName,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-pcb-card border border-pcb-border rounded-xl p-6 shadow-2xl text-white space-y-5">
        <div className="flex items-center justify-between border-b border-pcb-border pb-4">
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-pcb-accent" />
            <h3 className="text-lg font-bold">Propose Local Meetup</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded-lg text-white text-xs font-mono"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">Time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded-lg text-white text-xs font-mono"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">Location Type</label>
            <select
              value={locationType}
              onChange={(e) => setLocationType(e.target.value as MeetupLocationType)}
              className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded-lg text-white text-xs font-semibold"
            >
              <option value="SAFE_SWAP_POINT">Official Safe Swap Point (Partner Shop)</option>
              <option value="NEUTRAL_CAFE">Neutral Public Location (Cafe / Mall)</option>
              <option value="SELLER_SPOT">Seller's Address / Workshop</option>
            </select>
          </div>

          {locationType === 'SAFE_SWAP_POINT' ? (
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">Select Partner Repair Hub</label>
              <select
                value={selectedSspId}
                onChange={(e) => setSelectedSspId(e.target.value)}
                className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded-lg text-white text-xs font-mono"
              >
                {safeSwapPoints.map((ssp) => (
                  <option key={ssp.id} value={ssp.id}>
                    {ssp.name} ({ssp.city})
                  </option>
                ))}
              </select>
            </div>
          ) : locationType === 'NEUTRAL_CAFE' ? (
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">Cafe / Public Location Name</label>
              <input
                type="text"
                value={customLocationName}
                onChange={(e) => setCustomLocationName(e.target.value)}
                className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded-lg text-white text-xs"
                required
              />
            </div>
          ) : (
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg text-xs text-gray-400">
              Exact seller home address will be revealed to the buyer only after the meetup is confirmed.
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-lg transition-colors text-sm"
          >
            Send Meetup Proposal
          </button>
        </form>
      </div>
    </div>
  );
}
