'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { OLX_CATEGORIES } from '@/lib/olxData';

export const OlxCategoryRibbon: React.FC = () => {
  const [showMegaMenu, setShowMegaMenu] = useState(false);

  // Split categories: parts vs accessories
  const PARTS_CATS = OLX_CATEGORIES.filter((c) => c.id !== 'c_periph');
  const ACCESSORIES_CAT = OLX_CATEGORIES.find((c) => c.id === 'c_periph');

  return (
    <nav className="bg-white border-b border-olx-border border-t border-t-gray-100 shadow-sm sticky top-[57px] z-40">
      <div className="max-w-7xl mx-auto px-4 flex items-center space-x-6 py-2 relative">
        {/* All Categories Dropdown Trigger */}
        <div className="relative flex-shrink-0">
          <button
            type="button"
            onClick={() => setShowMegaMenu(!showMegaMenu)}
            className="flex items-center space-x-2 font-bold uppercase tracking-wider text-xs text-olx-teal hover:text-olx-cyan transition-colors py-1 px-2 rounded hover:bg-gray-100"
          >
            <span>ALL CATEGORIES</span>
            <svg
              className={`w-4 h-4 transform transition-transform ${showMegaMenu ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Mega Menu Overlay */}
          {showMegaMenu && (
            <>
              {/* Backdrop closer */}
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowMegaMenu(false)}
              />

              <div className="absolute left-0 mt-3 w-[720px] bg-white border border-olx-borderDark rounded-lg shadow-2xl z-50 p-6">
                {/* Computer Parts Section */}
                <h3 className="text-xs font-black text-teal-800 uppercase tracking-wider mb-3">🖥️ Computer Parts &amp; Components</h3>
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {PARTS_CATS.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/computer-parts?sub=${cat.id}`}
                      onClick={() => setShowMegaMenu(false)}
                      className="flex items-center space-x-3 p-2.5 rounded-lg hover:bg-teal-50 transition-all group border border-transparent hover:border-teal-200"
                    >
                      <span className="text-2xl group-hover:scale-110 transition-transform">{cat.icon}</span>
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs text-teal-800 group-hover:text-teal-600 truncate">{cat.name}</h4>
                        <span className="text-[10px] text-gray-400 font-semibold">{cat.count} Ads</span>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Computer Accessories Section */}
                {ACCESSORIES_CAT && (
                  <>
                    <div className="border-t border-gray-100 pt-4">
                      <h3 className="text-xs font-black text-purple-800 uppercase tracking-wider mb-3">🎮 Computer Accessories</h3>
                      <Link
                        href="/computer-accessories?popup=true"
                        onClick={() => setShowMegaMenu(false)}
                        className="flex items-center space-x-3 p-2.5 rounded-lg hover:bg-purple-50 transition-all group border border-transparent hover:border-purple-200"
                      >
                        <span className="text-2xl group-hover:scale-110 transition-transform">{ACCESSORIES_CAT.icon}</span>
                        <div className="min-w-0">
                          <h4 className="font-bold text-xs text-purple-800 group-hover:text-purple-600 truncate">{ACCESSORIES_CAT.name}</h4>
                          <span className="text-[10px] text-gray-400 font-semibold">{ACCESSORIES_CAT.count} Ads — Keyboards, Mice, Headsets &amp; more</span>
                        </div>
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </div>

        {/* Vertical Separator */}
        <div className="h-4 w-px bg-gray-200 flex-shrink-0 hidden sm:block" />

        {/* Quick Category Ribbon Links */}
        <div className="flex-1 flex items-center space-x-6 text-xs font-bold text-olx-teal overflow-x-auto scrollbar-none py-1">
          <Link href="/computer-parts?popup=true" className="hover:text-olx-cyan transition-colors flex-shrink-0 text-teal-700 font-black">
            🖥️ Computer Parts
          </Link>
          <div className="h-3.5 w-px bg-gray-300 flex-shrink-0" />
          <Link href="/computer-parts?sub=cpu" className="hover:text-olx-cyan transition-colors flex-shrink-0 text-gray-700">
            CPUs
          </Link>
          <Link href="/computer-parts?sub=gpu" className="hover:text-olx-cyan transition-colors flex-shrink-0 text-gray-700">
            GPUs
          </Link>
          <Link href="/computer-parts?sub=motherboard" className="hover:text-olx-cyan transition-colors flex-shrink-0 text-gray-700">
            Motherboards
          </Link>
          <Link href="/computer-parts?sub=ram" className="hover:text-olx-cyan transition-colors flex-shrink-0 text-gray-700">
            RAM
          </Link>
          <Link href="/computer-parts?sub=storage" className="hover:text-olx-cyan transition-colors flex-shrink-0 text-gray-700">
            Storage
          </Link>
          <Link href="/computer-parts?sub=monitor" className="hover:text-olx-cyan transition-colors flex-shrink-0 text-gray-700">
            Monitors
          </Link>
          <div className="h-3.5 w-px bg-gray-300 flex-shrink-0" />
          <Link href="/computer-accessories?popup=true" className="hover:text-purple-600 transition-colors flex-shrink-0 text-purple-700 font-black">
            🎮 Computer Accessories
          </Link>
        </div>
      </div>
    </nav>
  );
};
