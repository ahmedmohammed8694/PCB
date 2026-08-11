'use client';

import React from 'react';
import { ListingDto, FulfillmentTrack } from '@/types';
import { MapPin, ShieldCheck, Cpu, Truck, UserCheck } from 'lucide-react';

interface ListingCardProps {
  listing: ListingDto;
}

export function ListingCard({ listing }: ListingCardProps) {
  const isLocalPickup = listing.fulfillmentTracks.includes(FulfillmentTrack.LOCAL_PICKUP);
  const isEscrowCourier = listing.fulfillmentTracks.includes(FulfillmentTrack.COURIER_ESCROW);

  return (
    <div className="bg-pcb-card border border-pcb-border hover:border-pcb-accent/50 rounded-xl p-5 shadow-lg transition-all space-y-4">
      {/* Category Badge & Verification Status */}
      <div className="flex items-center justify-between">
        <span className="px-2.5 py-1 bg-pcb-dark border border-pcb-border text-pcb-accent font-mono text-xs uppercase font-bold rounded">
          {listing.category}
        </span>
        <div className="flex items-center space-x-2 text-xs">
          <span className="px-2 py-0.5 bg-slate-800 text-gray-300 rounded">
            {listing.condition.replace('_', ' ')}
          </span>
          {listing.securityMetadata.phone_verified_via_otp && (
            <span className="flex items-center space-x-1 text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>OTP Verified</span>
            </span>
          )}
        </div>
      </div>

      {/* Listing Title */}
      <h3 className="text-lg font-bold text-white hover:text-pcb-accent transition-colors line-clamp-2">
        {listing.title}
      </h3>

      {/* Hardware Specs Pills */}
      <div className="flex flex-wrap gap-2 text-xs text-gray-300">
        {(listing.technicalSpecs as any).socket && (
          <span className="flex items-center space-x-1 bg-slate-900 border border-slate-700 px-2.5 py-1 rounded">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Socket: {(listing.technicalSpecs as any).socket}</span>
          </span>
        )}
        {(listing.technicalSpecs as any).vram && (
          <span className="bg-slate-900 border border-slate-700 px-2.5 py-1 rounded">
            VRAM: {(listing.technicalSpecs as any).vram}
          </span>
        )}
        {(listing.technicalSpecs as any).ramGeneration && (
          <span className="bg-slate-900 border border-slate-700 px-2.5 py-1 rounded">
            Gen: {(listing.technicalSpecs as any).ramGeneration}
          </span>
        )}
        {(listing.technicalSpecs as any).hasInvoice && (
          <span className="bg-emerald-950/60 border border-emerald-700/50 text-emerald-300 px-2.5 py-1 rounded">
            GST Invoice Available
          </span>
        )}
      </div>


      {/* Price & Fulfillment Tracks */}
      <div className="pt-2 border-t border-pcb-border flex items-end justify-between">
        <div>
          <span className="text-xs text-gray-400 block">Asking Price</span>
          <span className="text-2xl font-black text-white">
            ₹{Number(listing.price).toLocaleString('en-IN')}
          </span>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          {isLocalPickup && (
            <span className="flex items-center space-x-1 bg-slate-800 text-gray-300 px-2 py-1 rounded" title="Local Self-Pickup & Inspection Available">
              <MapPin className="w-3.5 h-3.5 text-pcb-accent" />
              <span>Local Meetup</span>
            </span>
          )}
          {isEscrowCourier && (
            <span className="flex items-center space-x-1 bg-cyan-950 text-cyan-300 border border-cyan-800 px-2 py-1 rounded" title="Nationwide Courier with Digital Escrow Protection">
              <Truck className="w-3.5 h-3.5" />
              <span>Escrow Courier</span>
            </span>
          )}
        </div>
      </div>

      {/* Location */}
      <div className="flex items-center space-x-1 text-xs text-gray-400">
        <MapPin className="w-3.5 h-3.5 text-gray-500" />
        <span>{listing.location.city}, {listing.location.state} ({listing.location.pincode})</span>
      </div>
    </div>
  );
}
