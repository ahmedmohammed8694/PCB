'use client';

import React from 'react';
import { MapPin, ShieldCheck } from 'lucide-react';

interface FuzzyMapProps {
  listingId: string;
  city: string;
  pincode: string;
  fuzzyLatitude: number;
  fuzzyLongitude: number;
  radiusMeters?: number;
}

export function FuzzyMap({
  city,
  pincode,
  fuzzyLatitude,
  fuzzyLongitude,
  radiusMeters = 500,
}: FuzzyMapProps) {
  return (
    <div className="bg-pcb-card border border-pcb-border rounded-xl p-5 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <MapPin className="w-5 h-5 text-pcb-accent" />
          <h4 className="font-bold text-sm text-white">Item Approximate Location</h4>
        </div>
        <span className="flex items-center space-x-1 text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>500m Privacy Protected</span>
        </span>
      </div>

      {/* Map Graphic Canvas / Radius Circle Box */}
      <div className="relative w-full h-56 bg-slate-950 border border-slate-800 rounded-lg overflow-hidden flex flex-col items-center justify-center p-4 text-center">
        {/* Map grid lines overlay background */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#06B6D4_1px,transparent_1px)] [background-size:16px_16px]"></div>

        {/* 500m Fuzzy Radius Circle */}
        <div className="relative z-10 w-36 h-36 rounded-full border-2 border-dashed border-pcb-accent bg-pcb-accent/10 flex items-center justify-center animate-pulse">
          <div className="w-4 h-4 bg-pcb-accent rounded-full shadow-[0_0_15px_#06B6D4]"></div>
        </div>

        <div className="relative z-10 mt-3 space-y-0.5">
          <span className="font-bold text-sm text-white block">{city}, Pin: {pincode}</span>
          <span className="text-[11px] text-gray-400 font-mono block">
            Coords (~500m radius): {fuzzyLatitude.toFixed(4)}, {fuzzyLongitude.toFixed(4)}
          </span>
        </div>
      </div>

      <p className="text-xs text-gray-400 italic">
        <span className="font-bold text-gray-300">Seller Privacy Note:</span> Exact address is hidden to prevent harassment. The precise meetup address is revealed inside the in-app chat only after a meetup is confirmed.
      </p>
    </div>
  );
}
