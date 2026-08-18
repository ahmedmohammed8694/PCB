'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { OlxHeader } from '@/components/olx/OlxHeader';
import { OlxCategoryRibbon } from '@/components/olx/OlxCategoryRibbon';
import { OlxFooter } from '@/components/olx/OlxFooter';
import { OlxItemCard } from '@/components/olx/OlxItemCard';
import { INITIAL_ITEMS, OlxItem } from '@/lib/olxData';

export default function OlxWishlistPage() {
  const [items, setItems] = useState<OlxItem[]>(
    INITIAL_ITEMS.map((item, idx) => (idx % 2 === 0 ? { ...item, isFavorite: true } : item))
  );

  const favoriteItems = items.filter((item) => item.isFavorite);

  const handleToggleFavorite = (itemId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-olx-bg text-olx-teal flex flex-col justify-between font-sans">
      <div>
        <OlxHeader />
        <OlxCategoryRibbon />

        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between border-b border-olx-borderDark pb-4 mb-6">
            <div className="flex items-center space-x-3">
              <h1 className="text-2xl font-black text-olx-teal uppercase tracking-tight">
                My Favorites & Wishlist
              </h1>
              <span className="bg-olx-teal text-white font-extrabold text-xs px-2.5 py-0.5 rounded-full">
                {favoriteItems.length} Saved
              </span>
            </div>

            <Link
              href="/"
              className="text-xs font-bold text-olx-teal hover:underline flex items-center space-x-1"
            >
              <span>← Back to all ads</span>
            </Link>
          </div>

          {favoriteItems.length === 0 ? (
            <div className="bg-white border border-olx-border rounded-lg p-16 text-center my-8 space-y-4 shadow-sm">
              <div className="text-6xl">❤️</div>
              <h2 className="text-xl font-bold text-olx-teal">You haven't saved any favorites yet</h2>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                Save ads you like by clicking the heart icon on any product card, so you can easily view them later.
              </p>
              <div className="pt-2">
                <Link
                  href="/computers-laptops_c1505"
                  className="px-6 py-2.5 bg-olx-teal hover:bg-olx-tealDark text-white font-bold rounded text-xs transition-colors shadow"
                >
                  Discover Laptops & PC Ads
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {favoriteItems.map((item) => (
                <OlxItemCard
                  key={item.id}
                  item={item}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      <OlxFooter />
    </div>
  );
}
