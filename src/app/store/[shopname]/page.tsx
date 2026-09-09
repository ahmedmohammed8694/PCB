'use client';

export const runtime = 'edge';

import React from 'react';
import { ListingCard } from '@/components/listings/ListingCard';
import { ListingCategory, ListingCondition, FulfillmentTrack, ListingDto } from '@/types';
import { ShieldCheck, MapPin, Phone, Store, Award } from 'lucide-react';

const MOCK_RETAILER_LISTINGS: ListingDto[] = [
  {
    id: 'IND-PC-88201',
    sellerId: 'usr_retailer_1',
    title: 'Intel Core i9-14900K Processor (LGA1700, Brand New Sealed)',
    description: 'Brand new sealed unit from authorized Intel distributor. 3 Years Warranty with Official GST Bill.',
    price: 49500,
    category: ListingCategory.CPU,
    condition: ListingCondition.NEW,
    technicalSpecs: {
      socket: 'LGA1700',
      tdp: '125W',
      coresThreads: '24C/32T',
      hasInvoice: true,
      hasOriginalBox: true,
      warrantyExpiry: '2029-08-01',
    },
    contactPreferences: {
      phone_call_enabled: true,
      whatsapp_enabled: true,
      in_app_chat_enabled: true,
      use_masked_calling: false,
      call_available_hours: { start: '10:00', end: '20:30' },
    },
    securityMetadata: {
      phone_verified_via_otp: true,
      daily_reveal_count: 12,
    },
    fulfillmentTracks: [FulfillmentTrack.LOCAL_PICKUP, FulfillmentTrack.COURIER_ESCROW],
    location: {
      latitude: 12.9658,
      longitude: 77.5815,
      city: 'Bengaluru',
      pincode: '560002',
      state: 'Karnataka',
    },
    status: 'ACTIVE' as any,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'IND-PC-88202',
    sellerId: 'usr_retailer_1',
    title: 'G.Skill Trident Z5 RGB 32GB (2x16GB) DDR5 6000MHz RAM',
    description: 'Fresh stock DDR5 RAM kit with GST Invoice.',
    price: 11200,
    category: ListingCategory.RAM,
    condition: ListingCondition.NEW,
    technicalSpecs: {
      ramGeneration: 'DDR5',
      hasInvoice: true,
      hasOriginalBox: true,
    },
    contactPreferences: {
      phone_call_enabled: true,
      whatsapp_enabled: true,
      in_app_chat_enabled: true,
      use_masked_calling: false,
      call_available_hours: { start: '10:00', end: '20:30' },
    },
    securityMetadata: {
      phone_verified_via_otp: true,
      daily_reveal_count: 5,
    },
    fulfillmentTracks: [FulfillmentTrack.LOCAL_PICKUP, FulfillmentTrack.COURIER_ESCROW],
    location: {
      latitude: 12.9658,
      longitude: 77.5815,
      city: 'Bengaluru',
      pincode: '560002',
      state: 'Karnataka',
    },
    status: 'ACTIVE' as any,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export default function StorefrontPage({ params }: { params: { shopname: string } }) {
  const storeName = params.shopname.replace(/-/g, ' ').toUpperCase();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-white">
      {/* Storefront Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-pcb-card to-slate-900 border border-pcb-border rounded-2xl p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-pcb-accent text-slate-950 rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg">
            <Store className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-black text-white">{storeName || 'FIXIT TECH LABS'}</h1>
              <span className="flex items-center space-x-1 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified IT Hub Retailer</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 flex items-center space-x-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-pcb-accent" />
              <span>Shop #42, SP Road Hardware Hub, Bengaluru - 560002</span>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-center space-y-0.5">
            <span className="text-gray-400 block">Active Stock</span>
            <span className="font-bold text-white text-base">48 Parts</span>
          </div>
          <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-center space-y-0.5">
            <span className="text-gray-400 block">Trust Rating</span>
            <span className="font-bold text-emerald-400 text-base flex items-center justify-center space-x-1">
              <Award className="w-4 h-4" />
              <span>4.9 / 5</span>
            </span>
          </div>
        </div>
      </div>

      {/* Store Catalog */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white">Store Inventory ({MOCK_RETAILER_LISTINGS.length} Items)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_RETAILER_LISTINGS.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </div>
    </div>
  );
}
