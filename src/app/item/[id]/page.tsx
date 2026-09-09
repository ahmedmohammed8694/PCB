'use client';

export const runtime = 'edge';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { OlxHeader } from '@/components/olx/OlxHeader';
import { OlxCategoryRibbon } from '@/components/olx/OlxCategoryRibbon';
import { OlxFooter } from '@/components/olx/OlxFooter';
import { INITIAL_ITEMS, OlxItem } from '@/lib/olxData';

export default function OlxItemDetailPage() {
  const params = useParams();
  const router = useRouter();

  const itemId = (params?.id as string) || 'item_1';
  const item: OlxItem = INITIAL_ITEMS.find((i) => i.id === itemId) || INITIAL_ITEMS[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(item.isFavorite || false);
  const [showPhone, setShowPhone] = useState(false);

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(item.price);

  return (
    <div className="min-h-screen bg-olx-bg text-olx-teal flex flex-col justify-between font-sans">
      <div>
        <OlxHeader />
        <OlxCategoryRibbon />

        <main className="max-w-7xl mx-auto px-4 py-6">
          {/* Breadcrumbs */}
          <nav className="text-xs text-gray-500 font-medium mb-4 flex items-center space-x-2">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link href="/computers-laptops_c1505" className="hover:underline">Computers & Laptops</Link>
            <span>/</span>
            <span className="font-bold text-olx-teal truncate max-w-xs">{item.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Main Column: Image Gallery & Specs */}
            <div className="lg:col-span-8 space-y-6">
              {/* Main Image Carousel View */}
              <div className="bg-black/90 rounded-lg overflow-hidden relative shadow-md">
                <div className="w-full h-[440px] flex items-center justify-center relative">
                  <img
                    src={item.images[activeImageIndex]}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain"
                  />

                  {item.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : item.images.length - 1))}
                        className="absolute left-3 bg-white/80 hover:bg-white text-olx-teal rounded-full p-2 font-bold shadow"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveImageIndex((prev) => (prev < item.images.length - 1 ? prev + 1 : 0))}
                        className="absolute right-3 bg-white/80 hover:bg-white text-olx-teal rounded-full p-2 font-bold shadow"
                      >
                        →
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnails Row */}
                {item.images.length > 1 && (
                  <div className="bg-black/40 p-3 flex items-center space-x-2 overflow-x-auto justify-center">
                    {item.images.map((imgUrl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        className={`w-16 h-12 rounded overflow-hidden border-2 transition-all ${
                          activeImageIndex === idx ? 'border-olx-cyan scale-105' : 'border-transparent opacity-60'
                        }`}
                      >
                        <img src={imgUrl} alt="Thumb" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Technical Specifications Grid */}
              <div className="bg-white border border-olx-border rounded-lg p-6 space-y-4 shadow-xs">
                <h2 className="text-base font-black uppercase text-olx-teal tracking-wider border-b border-gray-100 pb-3">
                  Overview & Specifications
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                  {Object.entries(item.specs).map(([key, val]) => (
                    <div key={key} className="space-y-0.5 border-b border-gray-100 pb-2">
                      <span className="text-[11px] text-gray-400 font-bold uppercase">{key}</span>
                      <p className="font-extrabold text-olx-teal">{val}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description Section */}
              <div className="bg-white border border-olx-border rounded-lg p-6 space-y-3 shadow-xs">
                <h2 className="text-base font-black uppercase text-olx-teal tracking-wider border-b border-gray-100 pb-3">
                  Description
                </h2>
                <div className="text-xs text-gray-700 font-normal leading-relaxed whitespace-pre-line">
                  {item.description}
                </div>
              </div>
            </div>

            {/* Right Sidebar: Price & Seller Contact Card */}
            <div className="lg:col-span-4 space-y-6">
              {/* Price & Title Container Card */}
              <div className="bg-white border border-olx-border rounded-lg p-6 space-y-4 shadow-xs">
                <div className="flex items-start justify-between">
                  <div className="text-3xl font-black text-olx-teal tracking-tight">
                    {formattedPrice}
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => setIsFavorite(!isFavorite)}
                      className="p-2 hover:bg-gray-100 rounded-full text-olx-teal transition-transform active:scale-95"
                      title="Save to favorites"
                    >
                      <svg
                        className={`w-6 h-6 ${isFavorite ? 'fill-olx-cyan text-olx-cyan' : 'fill-none stroke-current stroke-2'}`}
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                        alert('Listing URL copied!');
                      }}
                      className="p-2 hover:bg-gray-100 rounded-full text-olx-teal"
                      title="Share Ad"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                      </svg>
                    </button>
                  </div>
                </div>

                <h1 className="text-sm font-bold text-gray-800 leading-snug">
                  {item.title}
                </h1>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 font-bold uppercase">
                  <span>📍 {item.location}</span>
                  <span>{item.date}</span>
                </div>
              </div>

              {/* Verified Seller Card */}
              <div className="bg-white border border-olx-border rounded-lg p-6 space-y-4 shadow-xs">
                <div className="flex items-center space-x-4 border-b border-gray-100 pb-4">
                  <img
                    src={item.seller.avatar}
                    alt={item.seller.name}
                    className="w-14 h-14 rounded-full object-cover border"
                  />
                  <div>
                    <h3 className="text-base font-bold text-olx-teal">{item.seller.name}</h3>
                    <p className="text-xs text-gray-500 font-medium">Member since {item.seller.memberSince}</p>
                    <span className="text-[11px] text-green-700 font-bold">✓ Verified User</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => router.push('/nf/chat')}
                    className="w-full py-3 bg-olx-teal hover:bg-olx-tealDark text-white font-extrabold text-xs uppercase rounded transition-colors shadow-sm"
                  >
                    Chat with Seller
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowPhone(!showPhone)}
                    className="w-full py-3 border-2 border-olx-teal text-olx-teal hover:bg-olx-cyanLight/20 font-bold text-xs rounded transition-colors"
                  >
                    {showPhone ? item.seller.phone : '📞 Show Phone Number'}
                  </button>
                </div>
              </div>

              {/* Location Map Preview */}
              <div className="bg-white border border-olx-border rounded-lg p-4 space-y-2 shadow-xs">
                <h4 className="text-xs font-black uppercase text-olx-teal">POSTED IN</h4>
                <p className="text-xs text-gray-600 font-bold">📍 {item.location}</p>
                <div className="w-full h-32 bg-gray-200 rounded flex items-center justify-center text-xs font-bold text-gray-500 relative overflow-hidden">
                  <span className="z-10 bg-white/90 px-3 py-1 rounded shadow">Map Preview (NCR Region)</span>
                </div>
              </div>

              {/* Safety Tips Card */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-2 text-xs">
                <h4 className="font-extrabold text-amber-900 uppercase">SAFETY TIPS FOR BUYERS</h4>
                <ul className="list-disc pl-4 space-y-1 text-amber-800 font-medium">
                  <li>Meet seller at a safe public location.</li>
                  <li>Check hardware condition before paying.</li>
                  <li>Never pay advance or transfer money via UPI without inspection.</li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>

      <OlxFooter />
    </div>
  );
}
