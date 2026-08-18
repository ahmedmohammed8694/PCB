'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { OLX_CATEGORIES, HARDWARE_SUBCATEGORIES_MAP, SUBCATEGORIES_COMPUTERS } from '@/lib/olxData';

export default function OlxPostCategoryPage() {
  const router = useRouter();
  const [selectedCatId, setSelectedCatId] = useState<string | null>(null);

  const selectedCategory = OLX_CATEGORIES.find((c) => c.id === selectedCatId) || null;
  const activeSubcategories = selectedCatId
    ? HARDWARE_SUBCATEGORIES_MAP[selectedCatId] || SUBCATEGORIES_COMPUTERS
    : [];

  const handleSubcategorySelect = (subcategoryName: string) => {
    if (!selectedCategory) return;
    router.push(
      `/post/attributes?category=${encodeURIComponent(selectedCategory.name)}&subcategory=${encodeURIComponent(subcategoryName)}`
    );
  };

  return (
    <div className="min-h-screen bg-olx-bg text-olx-teal font-sans">
      {/* Header */}
      <header className="bg-olx-bg border-b border-olx-borderDark py-3 px-6 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <svg className="w-5 h-5 fill-olx-teal" viewBox="0 0 24 24">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
            </svg>
            <span className="font-bold text-sm text-olx-teal">Back to Marketplace</span>
          </Link>
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-olx-teal text-white rounded font-black text-base flex items-center justify-center border border-olx-cyan">
              PCB
            </div>
            <span className="font-extrabold text-sm text-olx-teal tracking-wide hidden sm:inline">PCB HARDWARE</span>
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Page Title */}
        <div className="text-center space-y-1">
          <h1 className="text-xl font-black text-olx-teal uppercase tracking-wide">POST HARDWARE AD</h1>
          <p className="text-xs text-gray-500 font-medium">Choose the hardware category that best matches your item</p>
        </div>

        {/* STEP 1: Category Grid */}
        <section>
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-6 h-6 rounded-full bg-olx-teal text-white text-xs font-black flex items-center justify-center">1</div>
            <h2 className="text-sm font-black text-olx-teal uppercase tracking-wider">SELECT HARDWARE CATEGORY</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {OLX_CATEGORIES.map((cat) => {
              const isSelected = cat.id === selectedCatId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  id={`cat-btn-${cat.id}`}
                  onClick={() => setSelectedCatId(isSelected ? null : cat.id)}
                  className={`relative flex flex-col items-start p-4 rounded-xl border-2 text-left transition-all duration-150 group shadow-sm hover:shadow-md ${
                    isSelected
                      ? 'border-olx-teal bg-olx-teal/5 ring-2 ring-olx-teal/30'
                      : 'border-olx-border bg-white hover:border-olx-teal/50 hover:bg-gray-50'
                  }`}
                >
                  {/* Selected badge */}
                  {isSelected && (
                    <span className="absolute top-2 right-2 w-5 h-5 bg-olx-teal text-white rounded-full flex items-center justify-center text-[10px] font-black">✓</span>
                  )}

                  {/* Icon */}
                  <span className="text-2xl mb-2 leading-none">{cat.icon}</span>

                  {/* Full Category Name */}
                  <span className={`text-xs font-black leading-snug ${isSelected ? 'text-olx-teal' : 'text-gray-800 group-hover:text-olx-teal'}`}>
                    {cat.name}
                  </span>

                  {/* Listing count */}
                  <span className="mt-1.5 text-[10px] font-bold text-gray-400">{cat.count} listings</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* STEP 2: Subcategory List — shown only after category selected */}
        {selectedCategory && (
          <section className="animate-fade-in">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-6 h-6 rounded-full bg-olx-teal text-white text-xs font-black flex items-center justify-center">2</div>
              <h2 className="text-sm font-black text-olx-teal uppercase tracking-wider">
                SELECT SUBCATEGORY
                <span className="ml-2 text-olx-cyan font-bold normal-case">
                  — {selectedCategory.icon} {selectedCategory.name}
                </span>
              </h2>
            </div>

            <div className="bg-white border border-olx-border rounded-xl shadow-sm overflow-hidden">
              <div className="px-5 py-3 bg-olx-teal/5 border-b border-olx-border text-[11px] font-black uppercase tracking-widest text-olx-teal">
                {activeSubcategories.length} Subcategories Available
              </div>

              <div className="divide-y divide-gray-100">
                {activeSubcategories.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => handleSubcategorySelect(sub)}
                    className="w-full text-left px-5 py-4 text-xs font-semibold text-gray-800 hover:bg-olx-cyanLight/20 hover:text-olx-teal flex items-center justify-between transition-colors group"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-base opacity-70">{selectedCategory.icon}</span>
                      <span className="font-bold group-hover:text-olx-teal">{sub}</span>
                    </div>
                    <span className="text-olx-cyan font-extrabold text-xs group-hover:translate-x-1 transition-transform">
                      Select →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Placeholder when nothing selected */}
        {!selectedCategory && (
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-10 text-center space-y-2">
            <span className="text-4xl">⬆️</span>
            <p className="text-sm font-bold text-gray-400">Click any category card above to see its subcategories</p>
          </div>
        )}
      </main>
    </div>
  );
}
