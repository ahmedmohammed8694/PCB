'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { OlxItem } from '@/lib/olxData';

interface OlxItemCardProps {
  item: OlxItem;
  onToggleFavorite?: (itemId: string) => void;
}

export const OlxItemCard: React.FC<OlxItemCardProps> = ({ item, onToggleFavorite }) => {
  const [isFav, setIsFav] = useState(item.isFavorite || false);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFav(!isFav);
    if (onToggleFavorite) {
      onToggleFavorite(item.id);
    }
  };

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(item.price);

  return (
    <Link
      href={`/item/${item.id}`}
      className="bg-white border border-olx-border rounded overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between relative group"
    >
      {/* Featured Ribbon Badge */}
      {item.featured && (
        <div className="absolute top-2 left-2 z-10 bg-olx-yellow text-olx-teal text-[10px] font-black uppercase px-2 py-0.5 rounded shadow-sm">
          FEATURED
        </div>
      )}

      {/* Heart Favorite Button */}
      <button
        type="button"
        onClick={handleFavoriteClick}
        className="absolute top-2 right-2 z-10 w-9 h-9 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md text-olx-teal transition-transform active:scale-90"
        aria-label="Save to favorites"
      >
        <svg
          className={`w-5 h-5 ${isFav ? 'fill-olx-cyan text-olx-cyan' : 'fill-none stroke-current stroke-2'}`}
          viewBox="0 0 24 24"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </button>

      {/* Image Preview */}
      <div className="w-full h-44 bg-gray-100 relative overflow-hidden">
        <img
          src={item.images[0]}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Item Body Details */}
      <div className="p-3 flex-1 flex flex-col justify-between space-y-2">
        <div>
          {/* Price */}
          <div className="text-xl font-black text-olx-teal tracking-tight">
            {formattedPrice}
          </div>

          {/* Title */}
          <h3 className="text-xs font-normal text-gray-700 line-clamp-2 mt-1 leading-snug group-hover:text-olx-cyan transition-colors">
            {item.title}
          </h3>
        </div>

        {/* Location & Date Footer */}
        <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400 font-medium uppercase tracking-wider">
          <span className="truncate max-w-[140px]">{item.location}</span>
          <span className="flex-shrink-0">{item.date}</span>
        </div>
      </div>
    </Link>
  );
};
