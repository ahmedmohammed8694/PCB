'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const COMPUTER_PARTS_CATS = [
  { id: 'cpu',          icon: '⚙️', name: 'Processors (CPUs)', subs: ['Intel Core i9 / i7 / i5', 'AMD Ryzen 7000 / 5000', 'Threadripper / Xeon', 'Stock & Aftermarket Coolers'] },
  { id: 'gpu',          icon: '🎮', name: 'Graphics Cards (GPUs)', subs: ['NVIDIA RTX 4090 / 4080 / 4070', 'NVIDIA RTX 30 Series', 'AMD Radeon RX 7000 / 6000', 'Workstation GPUs (Quadro / Radeon Pro)'] },
  { id: 'motherboard',  icon: '🔌', name: 'Motherboards', subs: ['AM5 (B650 / X670 / X870)', 'LGA 1700 (Z790 / B760)', 'AM4 (B550 / X570)', 'ITX / Micro-ATX / E-ATX'] },
  { id: 'ram',          icon: '💾', name: 'RAM (Memory)', subs: ['DDR5 Kits (6000MHz+)', 'DDR4 Desktop Kits', 'Laptop SODIMM DDR5 / DDR4', 'RGB & High Performance Memory'] },
  { id: 'storage',      icon: '💿', name: 'Storage (SSDs & HDDs)', subs: ['PCIe Gen5 / Gen4 NVMe M.2 SSDs', 'SATA 2.5" SSDs', '3.5" Desktop HDDs', 'NAS & Surveillance Hard Drives'] },
  { id: 'psu',          icon: '⚡', name: 'Power Supplies (SMPS)', subs: ['80+ Gold / Platinum / Titanium', 'ATX 3.0 / PCIe 5.0 PSUs', 'Fully Modular Power Supplies', 'SFX / Small Form Factor PSUs'] },
  { id: 'cabinet',      icon: '🏗️', name: 'Cabinets (PC Cases)', subs: ['Dual Chamber Aquarium Cases', 'Mid Tower ATX Cases', 'Full Tower E-ATX Cases', 'Mini-ITX / SFF Cases'] },
  { id: 'cooler',       icon: '❄️', name: 'CPU Coolers & AIOs', subs: ['360mm / 240mm Liquid AIOs', 'Dual-Tower Air Coolers', 'Low-Profile CPU Coolers', 'ARGB Cooler Fans'] },
  { id: 'custom_cool',  icon: '🌊', name: 'Custom Cooling (DIY)', subs: ['D5 / DDC Pumps & Reservoirs', 'GPU & CPU Waterblocks', 'Radiators & Tubing', 'Fittings & Coolants'] },
  { id: 'monitor',      icon: '🖥️', name: 'Gaming Monitors', subs: ['4K / QHD High Refresh (144Hz+)', 'OLED & Mini-LED Gaming Monitors', 'Ultrawide & Curved Monitors', 'Standard Office Displays'] },
  { id: 'laptop',       icon: '💻', name: 'Laptops & MacBooks', subs: ['Gaming Laptops (RTX 40 Series)', 'Apple MacBook Pro / Air (M1/M2/M3)', 'Ultrabooks & Business Laptops', 'Laptop Accessories & Chargers'] },
];

const COMPUTER_ACCESSORIES_CATS = [
  { id: 'keyboard',     icon: '⌨️', name: 'Keyboards', subs: ['Custom Mechanical Keyboards', 'Hall Effect / Rapid Trigger Keyboards', 'Wireless & Bluetooth Keyboards', 'Gaming Keyboards (RGB)'] },
  { id: 'mouse',        icon: '🖱️', name: 'Mice', subs: ['Esports Wireless Gaming Mice', 'Ergonomic Vertical Mice', 'Custom Mouse Switches & Skates', 'Wired Gaming Mice'] },
  { id: 'headset',      icon: '🎧', name: 'Headsets & Headphones', subs: ['7.1 Surround Wireless Headsets', 'In-Ear Monitors (IEMs)', 'Audiophile Studio Headphones', 'USB Gaming Headsets'] },
  { id: 'mousepad',     icon: '🖲️', name: 'Mousepads & Desk Mats', subs: ['XXL Extended Desk Mats (900x400)', 'Glass Mousepads', 'Control & Speed Cloth Pads', 'RGB Mousepads'] },
  { id: 'microphone',   icon: '🎙️', name: 'Microphones', subs: ['USB Streaming Condenser Mics', 'XLR Studio Dynamic Mics', 'Boom Arm & Shock Mount Kits', 'Wireless Lapel Mics'] },
  { id: 'webcam',       icon: '📷', name: 'Webcams & Cameras', subs: ['4K Ultra HD Streaming Webcams', '1080p 60fps Webcams', 'Ring Lights & Lighting', 'Webcam Accessories'] },
  { id: 'controller',   icon: '🎮', name: 'Controllers & Gamepads', subs: ['DualSense Edge & PS5 Gamepads', 'Xbox Wireless Controllers', 'Pro Flight & Fight Sticks', 'Retro & PC Gamepads'] },
  { id: 'joystick',     icon: '🕹️', name: 'Joystick / HOTAS / Wheel', subs: ['Sim Racing Wheels & Pedals', 'Flight Sim HOTAS & Yokes', 'Gear Shifters & Handbrakes', 'Wheel Stands & Rigs'] },
  { id: 'capture',      icon: '📡', name: 'Capture Cards', subs: ['4K60 HDR Pass-through Cards', 'External USB 3.0 Capture Cards', 'Internal PCIe Capture Cards', 'Cam Link Adapters'] },
  { id: 'speaker',      icon: '🔊', name: 'Speakers & Soundbars', subs: ['Desktop 2.0 / 2.1 Studio Monitors', 'RGB Gaming Soundbars', 'Bluetooth Computer Speakers', 'Subwoofers'] },
  { id: 'rgb',          icon: '💡', name: 'RGB & Ambient Lighting', subs: ['Addressable ARGB Light Strips', 'Monitor Screenbars & Lightbars', 'RGB Fan Controllers & Hubs', 'Nanoleaf & Ambient Panels'] },
  { id: 'chair',        icon: '🪑', name: 'Gaming Chairs & Desks', subs: ['Ergonomic Mesh Chairs', 'PU Leather Gaming Chairs', 'Electric Standing Desks', 'Footrests & Accessories'] },
  { id: 'monitor_arm',  icon: '🖥️', name: 'Monitor Arms & Mounts', subs: ['Heavy-Duty Single Monitor Arms', 'Dual Monitor Gas Spring Arms', 'Triple Monitor Mounts', 'Desk Clamps & Grommets'] },
  { id: 'bag',          icon: '💼', name: 'Laptop Bags & Cases', subs: ['Waterproof Gaming Backpacks', 'Hard Shell Laptop Sleeves', 'Travel Messenger Bags', 'Cable Organizers'] },
  { id: 'usb_hub',      icon: '🔌', name: 'USB Hubs & Docks', subs: ['Thunderbolt 4 / USB-C Docking Stations', 'Multi-port USB 3.0 Hubs', 'KVM Switches', 'Card Readers'] },
  { id: 'printer',      icon: '🖨️', name: 'Printers & Scanners', subs: ['Wireless Inkjet Printers', 'High-Speed Laser Printers', 'Flatbed Scanners', 'Ink Bottles & Toner'] },
];

export default function OlxPostCategoryPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'parts' | 'accessories'>('parts');
  const [selectedCatId, setSelectedCatId] = useState<string | null>(null);

  const activeCategories = activeTab === 'parts' ? COMPUTER_PARTS_CATS : COMPUTER_ACCESSORIES_CATS;
  const selectedCat = activeCategories.find((c) => c.id === selectedCatId) || null;

  const handleSubcategorySelect = (subcategoryName: string) => {
    if (!selectedCat) return;
    const catGroup = activeTab === 'parts' ? 'Computer Parts' : 'Computer Accessories';
    router.push(
      `/post/attributes?category=${encodeURIComponent(catGroup)}&subcategory=${encodeURIComponent(subcategoryName)}`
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
          <p className="text-xs text-gray-500 font-medium">Select the section and category that best matches your hardware item</p>
        </div>

        {/* STEP 1: Main Section Tabs */}
        <div className="flex items-center justify-center space-x-3 bg-white p-2 rounded-2xl border-2 border-olx-border shadow-sm max-w-lg mx-auto">
          <button
            type="button"
            onClick={() => {
              setActiveTab('parts');
              setSelectedCatId(null);
            }}
            className={`flex-1 py-3 px-4 rounded-xl text-xs font-black transition-all flex items-center justify-center space-x-2 ${
              activeTab === 'parts'
                ? 'bg-teal-700 text-white shadow-md'
                : 'text-gray-600 hover:bg-teal-50 hover:text-teal-700'
            }`}
          >
            <span>🖥️</span>
            <span>Computer Parts &amp; Components</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('accessories');
              setSelectedCatId(null);
            }}
            className={`flex-1 py-3 px-4 rounded-xl text-xs font-black transition-all flex items-center justify-center space-x-2 ${
              activeTab === 'accessories'
                ? 'bg-purple-700 text-white shadow-md'
                : 'text-gray-600 hover:bg-purple-50 hover:text-purple-700'
            }`}
          >
            <span>🎮</span>
            <span>Computer Accessories</span>
          </button>
        </div>

        {/* STEP 2: Category Selection Grid */}
        <section>
          <div className="flex items-center space-x-2 mb-4">
            <div className={`w-6 h-6 rounded-full text-white text-xs font-black flex items-center justify-center ${activeTab === 'parts' ? 'bg-teal-700' : 'bg-purple-700'}`}>1</div>
            <h2 className="text-sm font-black text-olx-teal uppercase tracking-wider">
              SELECT {activeTab === 'parts' ? 'COMPONENT' : 'ACCESSORY'} CATEGORY
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {activeCategories.map((cat) => {
              const isSelected = cat.id === selectedCatId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  id={`cat-btn-${cat.id}`}
                  onClick={() => setSelectedCatId(isSelected ? null : cat.id)}
                  className={`relative flex flex-col items-start p-4 rounded-xl border-2 text-left transition-all duration-150 group shadow-sm hover:shadow-md ${
                    isSelected
                      ? activeTab === 'parts'
                        ? 'border-teal-700 bg-teal-50 ring-2 ring-teal-500/20'
                        : 'border-purple-700 bg-purple-50 ring-2 ring-purple-500/20'
                      : 'border-olx-border bg-white hover:border-teal-400 hover:bg-gray-50'
                  }`}
                >
                  {isSelected && (
                    <span className={`absolute top-2 right-2 w-5 h-5 text-white rounded-full flex items-center justify-center text-[10px] font-black ${activeTab === 'parts' ? 'bg-teal-700' : 'bg-purple-700'}`}>✓</span>
                  )}
                  <span className="text-2xl mb-2 leading-none">{cat.icon}</span>
                  <span className="text-xs font-black leading-snug text-gray-900 group-hover:text-teal-700">
                    {cat.name}
                  </span>
                  <span className="mt-1.5 text-[10px] font-bold text-gray-400">{cat.subs.length} types</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* STEP 3: Subcategory List */}
        {selectedCat && (
          <section className="animate-fade-in">
            <div className="flex items-center space-x-2 mb-4">
              <div className={`w-6 h-6 rounded-full text-white text-xs font-black flex items-center justify-center ${activeTab === 'parts' ? 'bg-teal-700' : 'bg-purple-700'}`}>2</div>
              <h2 className="text-sm font-black text-olx-teal uppercase tracking-wider">
                SELECT SUBCATEGORY
                <span className="ml-2 text-olx-cyan font-bold normal-case">
                  — {selectedCat.icon} {selectedCat.name}
                </span>
              </h2>
            </div>

            <div className="bg-white border border-olx-border rounded-xl shadow-sm overflow-hidden">
              <div className={`px-5 py-3 border-b text-[11px] font-black uppercase tracking-widest ${activeTab === 'parts' ? 'bg-teal-50 text-teal-900 border-teal-100' : 'bg-purple-50 text-purple-900 border-purple-100'}`}>
                {selectedCat.subs.length} Subcategories Available
              </div>

              <div className="divide-y divide-gray-100">
                {selectedCat.subs.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => handleSubcategorySelect(sub)}
                    className="w-full text-left px-5 py-4 text-xs font-semibold text-gray-800 hover:bg-teal-50/50 hover:text-teal-800 flex items-center justify-between transition-colors group"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-base opacity-70">{selectedCat.icon}</span>
                      <span className="font-bold group-hover:text-teal-700">{sub}</span>
                    </div>
                    <span className="text-teal-600 font-extrabold text-xs group-hover:translate-x-1 transition-transform">
                      Select →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {!selectedCat && (
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-10 text-center space-y-2">
            <span className="text-4xl">⬆️</span>
            <p className="text-sm font-bold text-gray-400">Click any category card above to choose its subcategory</p>
          </div>
        )}
      </main>
    </div>
  );
}
