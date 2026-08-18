'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { OlxHeader } from '@/components/olx/OlxHeader';
import { OlxCategoryRibbon } from '@/components/olx/OlxCategoryRibbon';
import { OlxItemCard } from '@/components/olx/OlxItemCard';
import { OlxFooter } from '@/components/olx/OlxFooter';
import { INITIAL_ITEMS, OLX_CATEGORIES, OlxItem } from '@/lib/olxData';

export default function OlxHomePage() {
  const [items, setItems] = useState<OlxItem[]>(INITIAL_ITEMS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('India');

  const handleToggleFavorite = (itemId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  };

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLocation =
      selectedLocation === 'India' ||
      item.location.toLowerCase().includes(selectedLocation.toLowerCase().split(',')[0]);

    return matchesSearch && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-olx-bg text-olx-teal flex flex-col justify-between font-sans">
      <div>
        {/* Header */}
        <OlxHeader
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
        />

        {/* Category Ribbon */}
        <OlxCategoryRibbon />

        {/* Hero Promo Banner */}
        <div className="max-w-7xl mx-auto px-4 mt-6">
          <div className="bg-gradient-to-r from-olx-teal via-[#004d56] to-olx-teal text-white rounded-lg p-8 md:p-10 flex flex-col md:flex-row items-center justify-between shadow-lg relative overflow-hidden">
            <div className="space-y-3 z-10 max-w-xl">
              <span className="inline-block bg-olx-yellow text-olx-teal text-xs font-black uppercase px-2.5 py-1 rounded">
                India's Dedicated PC Hardware Marketplace
              </span>
              <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight leading-tight">
                Buy & Sell PC Hardware, Laptops & IT Components
              </h1>
              <p className="text-sm text-gray-200 font-normal">
                Discover verified deals on pre-owned Gaming Rigs, GPUs, CPUs, Laptops, Monitors & PC Hardware nearby.
              </p>

              <div className="pt-2 flex items-center space-x-4">
                <Link
                  href="/computers-laptops_c1505"
                  className="px-6 py-2.5 bg-olx-cyanLight hover:bg-olx-cyan text-olx-teal font-bold rounded shadow transition-colors text-sm"
                >
                  Browse Computers & Laptops
                </Link>
                <Link
                  href="/post"
                  className="px-6 py-2.5 bg-white hover:bg-gray-100 text-olx-teal font-bold rounded shadow transition-colors text-sm"
                >
                  Post Free Ad Now
                </Link>
              </div>
            </div>

            <div className="mt-6 md:mt-0 z-10 flex-shrink-0">
              <div className="w-48 h-48 bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-inner">
                <span className="text-5xl mb-2">💻</span>
                <span className="font-extrabold text-lg">14,250+</span>
                <span className="text-xs text-gray-300">Active PC Hardware & Laptop Listings</span>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Category Icons Grid */}
        <section className="max-w-7xl mx-auto px-4 mt-10">
          <h2 className="text-xl font-black text-olx-teal mb-4 uppercase tracking-tight">
            Explore Hardware Categories
          </h2>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-3">
            {OLX_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/computers-laptops_c1505?cat=${cat.id}`}
                className="bg-white border border-olx-border rounded-lg p-3 flex flex-col items-center text-center hover:border-olx-cyan hover:shadow transition-all group"
              >
                <span className="text-3xl mb-1 group-hover:scale-110 transition-transform">{cat.icon}</span>
                <span className="text-[11px] font-bold text-olx-teal leading-tight group-hover:text-olx-cyan truncate w-full">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Fresh Recommendations Listing Grid */}
        <section className="max-w-7xl mx-auto px-4 mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-olx-teal uppercase tracking-tight">
              Fresh Recommendations
            </h2>

            <div className="text-xs text-gray-500 font-semibold">
              Showing <span className="text-olx-teal font-bold">{filteredItems.length}</span> items
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="bg-white border border-olx-border rounded-lg p-12 text-center my-6 space-y-4">
              <div className="text-5xl">🔍</div>
              <h3 className="text-lg font-bold text-olx-teal">No matching listings found</h3>
              <p className="text-xs text-gray-500">Try adjusting your search criteria or location filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedLocation('India');
                }}
                className="px-5 py-2 bg-olx-teal text-white rounded font-bold text-xs"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredItems.map((item) => (
                <OlxItemCard
                  key={item.id}
                  item={item}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          )}

          {/* Load More Button */}
          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => alert('All fresh recommendations loaded!')}
              className="px-8 py-3 bg-white border-2 border-olx-teal text-olx-teal hover:bg-olx-teal hover:text-white font-bold rounded text-sm transition-colors shadow-sm"
            >
              Load More Recommendations
            </button>
          </div>
        </section>
      </div>

      {/* Footer */}
      <OlxFooter />
    </div>
  );
}
