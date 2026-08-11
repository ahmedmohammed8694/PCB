'use client';

import React, { useState } from 'react';
import { ListingCard } from '@/components/listings/ListingCard';
import { ContactActionBar } from '@/components/listings/ContactActionBar';
import { FuzzyMap } from '@/components/map/FuzzyMap';
import { ChatDrawer } from '@/components/chat/ChatDrawer';
import { SafetyBanner } from '@/components/common/SafetyBanner';
import { EscrowCheckoutModal } from '@/components/escrow/EscrowCheckoutModal';
import { ListingCategory, ListingCondition, FulfillmentTrack, ListingDto } from '@pcb/shared-types';
import { Cpu, ShieldCheck, MapPin, Search, SlidersHorizontal, MessageSquare, CreditCard } from 'lucide-react';

const MOCK_LISTINGS: ListingDto[] = [
  {
    id: 'IND-PC-99104',
    sellerId: 'usr_441209',
    title: 'AMD Ryzen 7 5800X3D Processor (AM4 Socket, 3D V-Cache)',
    description: 'Mint condition CPU used in desktop for 6 months. Comes with original GST invoice from PrimeABGB.',
    price: 19500,
    category: ListingCategory.CPU,
    condition: ListingCondition.PRE_OWNED,
    technicalSpecs: {
      socket: 'AM4',
      tdp: '105W',
      coresThreads: '8C/16T',
      hasInvoice: true,
      hasOriginalBox: true,
      warrantyExpiry: '2027-02-15',
    },
    contactPreferences: {
      phone_call_enabled: true,
      whatsapp_enabled: true,
      in_app_chat_enabled: true,
      use_masked_calling: false,
      call_available_hours: { start: '10:00', end: '20:00' },
    },
    securityMetadata: {
      phone_verified_via_otp: true,
      daily_reveal_count: 4,
    },
    fulfillmentTracks: [FulfillmentTrack.LOCAL_PICKUP, FulfillmentTrack.COURIER_ESCROW],
    location: {
      latitude: 12.9716,
      longitude: 77.5946,
      city: 'Bengaluru',
      pincode: '560001',
      state: 'Karnataka',
    },
    status: 'ACTIVE' as any,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'IND-PC-99105',
    sellerId: 'usr_882103',
    title: 'NVIDIA RTX 4070 Ti Super 16GB GDDR6X (Open-Box)',
    description: 'Open-box unit tested for benchmarks only. 3 Years Brand Warranty.',
    price: 68500,
    category: ListingCategory.GPU,
    condition: ListingCondition.OPEN_BOX,
    technicalSpecs: {
      vram: '16GB GDDR6X',
      tdp: '285W',
      powerPins: '12VHPWR 16-pin',
      lengthMm: 304,
      slotWidth: '3-Slot',
      hasInvoice: true,
      hasOriginalBox: true,
    },
    contactPreferences: {
      phone_call_enabled: true,
      whatsapp_enabled: true,
      in_app_chat_enabled: true,
      use_masked_calling: false,
      call_available_hours: { start: '09:00', end: '21:00' },
    },
    securityMetadata: {
      phone_verified_via_otp: true,
      daily_reveal_count: 2,
    },
    fulfillmentTracks: [FulfillmentTrack.COURIER_ESCROW],
    location: {
      latitude: 19.0760,
      longitude: 72.8777,
      city: 'Mumbai',
      pincode: '400001',
      state: 'Maharashtra',
    },
    status: 'ACTIVE' as any,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [radiusKm, setRadiusKm] = useState<number>(15);
  const [activeListing, setActiveListing] = useState<ListingDto>(MOCK_LISTINGS[0]);
  const [showChatDrawer, setShowChatDrawer] = useState<boolean>(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState<boolean>(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 via-pcb-card to-slate-900 border border-pcb-border rounded-2xl p-8 shadow-2xl relative overflow-hidden">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-pcb-accent/10 border border-pcb-accent/30 rounded-full text-pcb-accent text-xs font-mono font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Phase 3 Active: Shipping, Digital Escrow & Cloudflare R2 Chain-of-Custody</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Escrow Protected <span className="text-pcb-accent">PC Hardware</span> Marketplace
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Pan-India courier shipping via Cashfree Nodal Escrow & Shiprocket. Chain-of-custody packing & unboxing videos backed by Cloudflare R2 object storage.
          </p>

          {/* Action Trigger Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => setShowCheckoutModal(true)}
              className="px-5 py-3 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-xl text-xs transition-colors flex items-center space-x-2 shadow-lg"
            >
              <CreditCard className="w-4 h-4" />
              <span>Test Escrow Checkout (Sandbox)</span>
            </button>
            <a
              href="/orders/ORD-PCB-889102"
              className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs transition-colors flex items-center space-x-2 border border-slate-700"
            >
              <span>View Order Timeline Tracker</span>
            </a>
            <a
              href="/admin/disputes"
              className="px-5 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 font-bold rounded-xl text-xs transition-colors"
            >
              <span>Admin Dispute Console</span>
            </a>
          </div>
        </div>
      </section>

      {/* Safety Warning Banner (Reused Component) */}
      <SafetyBanner variant="escrow" />

      {/* Category Filter Ribbon */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center space-x-2">
            <SlidersHorizontal className="w-5 h-5 text-pcb-accent" />
            <span>Hardware Category Filtering</span>
          </h2>
          <span className="text-xs text-gray-400 font-mono">PostGIS Radius: {radiusKm} km</span>
        </div>

        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-none">
          {['ALL', 'GPU', 'CPU', 'RAM', 'MOTHERBOARD', 'STORAGE', 'PSU', 'CABINET'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-mono font-bold transition-colors flex-shrink-0 ${
                selectedCategory === cat
                  ? 'bg-pcb-accent text-slate-950'
                  : 'bg-pcb-card border border-pcb-border text-gray-300 hover:border-gray-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Active Listings Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Listings with Escrow Shipping Enabled</h2>
            <button
              onClick={() => setShowChatDrawer(true)}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-pcb-accent/10 border border-pcb-accent/30 text-pcb-accent font-bold text-xs rounded-lg hover:bg-pcb-accent/20 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Open In-App Demo Chat</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_LISTINGS.map((listing) => (
              <div key={listing.id} onClick={() => setActiveListing(listing)} className="cursor-pointer">
                <ListingCard listing={listing} />
              </div>
            ))}
          </div>
        </div>

        {/* Selected Item Privacy Map & Action Bar */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold">500m Location & Seller Action Bar</h2>

          <FuzzyMap
            listingId={activeListing.id}
            city={activeListing.location.city}
            pincode={activeListing.location.pincode}
            fuzzyLatitude={activeListing.location.latitude + 0.003}
            fuzzyLongitude={activeListing.location.longitude + 0.002}
          />

          <div className="bg-pcb-card border border-pcb-border rounded-xl p-4 space-y-3">
            <h4 className="font-bold text-sm text-pcb-accent">{activeListing.title}</h4>
            <ContactActionBar
              listingId={activeListing.id}
              title={activeListing.title}
              price={activeListing.price}
              sellerPhone="+919876543210"
              preferences={activeListing.contactPreferences}
            />
          </div>
        </div>
      </section>

      {/* Modals & Drawers */}
      <ChatDrawer
        isOpen={showChatDrawer}
        onClose={() => setShowChatDrawer(false)}
        listingId={activeListing.id}
        listingTitle={activeListing.title}
        category={activeListing.category}
      />

      <EscrowCheckoutModal
        isOpen={showCheckoutModal}
        onClose={() => setShowCheckoutModal(false)}
        listingId={activeListing.id}
        title={activeListing.title}
        price={activeListing.price}
        onCheckoutSuccess={(orderId) => {
          window.location.href = `/orders/${orderId}`;
        }}
      />
    </div>
  );
}
