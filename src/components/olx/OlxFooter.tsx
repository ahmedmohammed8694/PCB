'use client';

import React from 'react';
import Link from 'next/link';

export const OlxFooter: React.FC = () => {
  return (
    <footer className="bg-olx-bg border-t border-olx-borderDark text-olx-teal text-xs mt-16">
      {/* Top Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-5 gap-8">
        {/* Popular Locations */}
        <div className="space-y-2">
          <h4 className="font-extrabold uppercase text-xs tracking-wider text-olx-teal">POPULAR LOCATIONS</h4>
          <ul className="space-y-1.5 text-gray-600 font-medium">
            <li><Link href="/computers-laptops_c1505" className="hover:underline">Bengaluru</Link></li>
            <li><Link href="/computers-laptops_c1505" className="hover:underline">Delhi NCR</Link></li>
            <li><Link href="/computers-laptops_c1505" className="hover:underline">Mumbai</Link></li>
            <li><Link href="/computers-laptops_c1505" className="hover:underline">Kolkata</Link></li>
            <li><Link href="/computers-laptops_c1505" className="hover:underline">Hyderabad</Link></li>
          </ul>
        </div>

        {/* Trending Searches - Computer Hardware Only */}
        <div className="space-y-2">
          <h4 className="font-extrabold uppercase text-xs tracking-wider text-olx-teal">TRENDING HARDWARE</h4>
          <ul className="space-y-1.5 text-gray-600 font-medium">
            <li><Link href="/computers-laptops_c1505" className="hover:underline">NVIDIA RTX 4070 Ti Super</Link></li>
            <li><Link href="/computers-laptops_c1505" className="hover:underline">AMD Ryzen 7 7800X3D</Link></li>
            <li><Link href="/computers-laptops_c1505" className="hover:underline">DDR5 RAM 32GB Kits</Link></li>
            <li><Link href="/computers-laptops_c1505" className="hover:underline">2TB Gen4 NVMe SSDs</Link></li>
            <li><Link href="/computers-laptops_c1505" className="hover:underline">Z790 & X670 Motherboards</Link></li>
          </ul>
        </div>

        {/* About Us */}
        <div className="space-y-2">
          <h4 className="font-extrabold uppercase text-xs tracking-wider text-olx-teal">ABOUT PCB</h4>
          <ul className="space-y-1.5 text-gray-600 font-medium">
            <li><Link href="/terms" className="hover:underline">About PCB Marketplace</Link></li>
            <li><Link href="/terms" className="hover:underline">Escrow Courier Shipping</Link></li>
            <li><Link href="/terms" className="hover:underline">Verified Retailer Storefronts</Link></li>
            <li><Link href="/terms" className="hover:underline">Careers at PCB</Link></li>
          </ul>
        </div>

        {/* Support & Legal */}
        <div className="space-y-2">
          <h4 className="font-extrabold uppercase text-xs tracking-wider text-olx-teal">PCB PLATFORM</h4>
          <ul className="space-y-1.5 text-gray-600 font-medium">
            <li><Link href="/terms" className="hover:underline">Help & Buyer Protection</Link></li>
            <li><Link href="/privacy" className="hover:underline">DPDP Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:underline">Terms of Service</Link></li>
            <li><Link href="/privacy" className="hover:underline">Vulnerability Disclosure</Link></li>
          </ul>
        </div>

        {/* Community & App Promo */}
        <div className="space-y-3 col-span-2 md:col-span-1">
          <h4 className="font-extrabold uppercase text-xs tracking-wider text-olx-teal">FOLLOW PCB</h4>
          <div className="flex items-center space-x-3 text-gray-600">
            <span className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center font-bold">X</span>
            <span className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center font-bold">IG</span>
            <span className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center font-bold">YT</span>
          </div>
          <div className="flex flex-col space-y-2 pt-2">
            <button type="button" className="bg-slate-900 text-white px-3 py-1.5 rounded text-[11px] font-bold text-left hover:bg-slate-800 transition-colors">
              Download PCB App (iOS)
            </button>
            <button type="button" className="bg-slate-900 text-white px-3 py-1.5 rounded text-[11px] font-bold text-left hover:bg-slate-800 transition-colors">
              GET IT ON Google Play
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-olx-teal text-white py-4 px-4 text-xs font-semibold">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="flex items-center space-x-4">
            <Link href="/terms" className="hover:underline">Help Center</Link>
            <span>•</span>
            <Link href="/privacy" className="hover:underline">Privacy & Security</Link>
            <span>•</span>
            <Link href="/escrow-policy" className="hover:underline">Escrow Guidelines</Link>
          </div>
          <p>© 2026 PCB Marketplace India. Specialized PC Hardware & Component Platform.</p>
        </div>
      </div>
    </footer>
  );
};
