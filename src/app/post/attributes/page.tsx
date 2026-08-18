'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { INDIAN_LOCATIONS, INITIAL_USER } from '@/lib/olxData';

function AttributesFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const categoryParam = searchParams?.get('category') || 'Computers & Laptops';
  const subcategoryParam = searchParams?.get('subcategory') || 'Laptops';

  const [brand, setBrand] = useState('AMD');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [condition, setCondition] = useState<'Used' | 'New' | 'Refurbished' | 'Open Box'>('Used');
  const [price, setPrice] = useState<string>('');
  const [selectedState, setSelectedState] = useState('Delhi');
  const [selectedCity, setSelectedCity] = useState('Connaught Place');

  // Category Technical Specs State
  const [specSocket, setSpecSocket] = useState('AM5');
  const [specCores, setSpecCores] = useState('8 Cores / 16 Threads');
  const [specHasGpu, setSpecHasGpu] = useState('No (F / X3D variant)');
  const [specVram, setSpecVram] = useState('16GB GDDR6X');
  const [specChipset, setSpecChipset] = useState('RTX 4070 Ti Super');
  const [specPowerPins, setSpecPowerPins] = useState('12VHPWR 16-pin');
  const [specRamType, setSpecRamType] = useState('DDR5');
  const [specRamCap, setSpecRamCap] = useState('32GB (2x16GB)');
  const [specRamSpeed, setSpecRamSpeed] = useState('6000MHz CL30');
  const [specStorageType, setSpecStorageType] = useState('M.2 NVMe (2280)');
  const [specStorageCap, setSpecStorageCap] = useState('2TB');
  const [specPsuWatt, setSpecPsuWatt] = useState('850W');
  const [specPsuEff, setSpecPsuEff] = useState('80+ Gold (ATX 3.0)');
  const [specMonitorRes, setSpecMonitorRes] = useState('2K QHD (2560x1440)');
  const [specMonitorHz, setSpecMonitorHz] = useState('180Hz Fast IPS');

  // Verification & Warranty Badges
  const [hasInvoice, setHasInvoice] = useState(true);
  const [hasBox, setHasBox] = useState(true);
  const [hasWarranty, setHasWarranty] = useState(true);
  const [warrantyDuration, setWarrantyDuration] = useState('18 Months Remaining');

  const [photos, setPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80',
  ]);

  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleAddSamplePhoto = () => {
    if (photos.length >= 12) {
      alert('Maximum 12 photos allowed.');
      return;
    }
    const samplePhotos = [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80',
    ];
    const nextPhoto = samplePhotos[photos.length % samplePhotos.length];
    setPhotos([...photos, nextPhoto]);
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const handleSubmitAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price) {
      alert('Please fill in Ad Title and Price.');
      return;
    }
    setShowSuccessModal(true);
  };

  const catLower = (categoryParam + ' ' + subcategoryParam).toLowerCase();

  return (
    <div className="min-h-screen bg-olx-bg text-olx-teal font-sans">
      {/* Top Header */}
      <header className="bg-olx-bg border-b border-olx-borderDark py-3 px-6 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/post" className="flex items-center space-x-2">
            <svg className="w-6 h-6 fill-olx-teal" viewBox="0 0 24 24">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
            </svg>
            <span className="font-bold text-xs text-olx-teal">Back</span>
          </Link>

          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-olx-teal text-white rounded font-black text-base flex items-center justify-center border border-olx-cyan">
              PCB
            </div>
            <span className="font-extrabold text-sm text-olx-teal tracking-wide hidden sm:inline">PCB HARDWARE</span>
          </Link>
        </div>
      </header>

      {/* Attributes Form Content */}
      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        <h1 className="text-xl font-black text-center text-olx-teal uppercase tracking-wide">
          POST HARDWARE SPECIFICATIONS
        </h1>

        <form onSubmit={handleSubmitAd} className="space-y-6">
          {/* Selected Category Header */}
          <div className="bg-white border border-olx-border rounded-lg p-5 flex items-center justify-between shadow-xs">
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase">SELECTED CATEGORY</span>
              <h3 className="text-xs font-bold text-olx-teal">
                {categoryParam} / <span className="text-olx-cyan">{subcategoryParam}</span>
              </h3>
            </div>
            <Link href="/post" className="text-xs font-bold text-olx-teal underline hover:text-olx-cyan">
              Change
            </Link>
          </div>

          {/* Section 1: General Details */}
          <div className="bg-white border border-olx-border rounded-lg p-6 space-y-5 shadow-xs">
            <h3 className="text-sm font-black uppercase text-olx-teal tracking-wider border-b border-gray-100 pb-3">
              GENERAL INFORMATION
            </h3>

            {/* Brand Dropdown */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-olx-teal">Brand / Manufacturer *</label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs font-bold text-olx-teal focus:outline-none focus:border-olx-teal bg-white"
              >
                {['AMD', 'Intel', 'NVIDIA', 'ASUS', 'MSI', 'Gigabyte', 'Corsair', 'G.Skill', 'Samsung', 'Crucial', 'Western Digital', 'Deepcool', 'NZXT', 'Lian Li', 'Apple', 'Dell', 'HP', 'Lenovo', 'Custom PC'].map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            {/* Ad Title */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs font-bold">
                <label className="text-olx-teal">Ad Title *</label>
                <span className="text-[10px] text-gray-400">{title.length} / 70</span>
              </div>
              <input
                type="text"
                maxLength={70}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. AMD Ryzen 7 7800X3D Processor (AM5 Socket, 3D V-Cache, GST Invoice)"
                className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs text-olx-teal focus:outline-none focus:border-olx-teal"
                required
              />
              <span className="text-[10px] text-gray-400 block">A detailed title with exact specs attracts 3x more buyers!</span>
            </div>

            {/* Description */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs font-bold">
                <label className="text-olx-teal">Detailed Description *</label>
                <span className="text-[10px] text-gray-400">{description.length} / 4096</span>
              </div>
              <textarea
                rows={5}
                maxLength={4096}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detail physical condition, benchmark temperatures, warranty duration, GST invoice availability, and included accessories..."
                className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs text-olx-teal focus:outline-none focus:border-olx-teal"
                required
              />
            </div>

            {/* Condition Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-olx-teal">Hardware Condition *</label>
              <div className="flex flex-wrap gap-3 text-xs">
                {(['Used', 'New', 'Refurbished', 'Open Box'] as const).map((cond) => (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => setCondition(cond)}
                    className={`px-4 py-2 rounded-full font-bold transition-colors ${
                      condition === cond
                        ? 'bg-olx-teal text-white'
                        : 'border border-olx-borderDark text-olx-teal hover:bg-gray-100'
                    }`}
                  >
                    {cond}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: DYNAMIC TECHNICAL SPECIFICATIONS */}
          <div className="bg-white border border-olx-border rounded-lg p-6 space-y-5 shadow-xs">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-sm font-black uppercase text-olx-teal tracking-wider">
                TECHNICAL SPECIFICATIONS ({categoryParam.toUpperCase()})
              </h3>
              <span className="text-[10px] bg-olx-cyanLight text-olx-teal font-extrabold px-2 py-0.5 rounded uppercase">
                Hardware Verified
              </span>
            </div>

            {/* Render Category Specific Inputs */}
            {catLower.includes('processor') || catLower.includes('cpu') ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-olx-teal mb-1">Socket Platform *</label>
                  <select
                    value={specSocket}
                    onChange={(e) => setSpecSocket(e.target.value)}
                    className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs font-bold text-olx-teal bg-white"
                  >
                    <option value="AM5">AMD AM5 (DDR5 Only)</option>
                    <option value="AM4">AMD AM4 (DDR4)</option>
                    <option value="LGA1700">Intel LGA1700 (12th-14th Gen)</option>
                    <option value="LGA1851">Intel LGA1851 (Core Ultra)</option>
                    <option value="LGA1200">Intel LGA1200 (10th-11th Gen)</option>
                    <option value="TRX40">AMD Threadripper TRX40</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-olx-teal mb-1">Cores & Threads *</label>
                  <select
                    value={specCores}
                    onChange={(e) => setSpecCores(e.target.value)}
                    className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs font-bold text-olx-teal bg-white"
                  >
                    <option value="16 Cores / 32 Threads">16 Cores / 32 Threads (Ryzen 9 / Core i9)</option>
                    <option value="12 Cores / 24 Threads">12 Cores / 24 Threads</option>
                    <option value="8 Cores / 16 Threads">8 Cores / 16 Threads (Ryzen 7 / Core i7)</option>
                    <option value="6 Cores / 12 Threads">6 Cores / 12 Threads (Ryzen 5 / Core i5)</option>
                    <option value="4 Cores / 8 Threads">4 Cores / 8 Threads</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-olx-teal mb-1">Integrated Graphics *</label>
                  <select
                    value={specHasGpu}
                    onChange={(e) => setSpecHasGpu(e.target.value)}
                    className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs font-bold text-olx-teal bg-white"
                  >
                    <option value="Yes (iGPU Included)">Yes - Has Integrated Graphics</option>
                    <option value="No (F / X3D variant)">No - Requires Discrete GPU (F/X3D)</option>
                  </select>
                </div>
              </div>
            ) : catLower.includes('graphics') || catLower.includes('gpu') ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-olx-teal mb-1">GPU Chipset Series *</label>
                  <select
                    value={specChipset}
                    onChange={(e) => setSpecChipset(e.target.value)}
                    className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs font-bold text-olx-teal bg-white"
                  >
                    <option value="RTX 4090">NVIDIA RTX 4090 24GB</option>
                    <option value="RTX 4080 Super">NVIDIA RTX 4080 Super 16GB</option>
                    <option value="RTX 4070 Ti Super">NVIDIA RTX 4070 Ti Super 16GB</option>
                    <option value="RTX 4070 Super">NVIDIA RTX 4070 Super 12GB</option>
                    <option value="RTX 4060 Ti">NVIDIA RTX 4060 Ti 16GB/8GB</option>
                    <option value="RX 7900 XTX">AMD Radeon RX 7900 XTX 24GB</option>
                    <option value="RX 7800 XT">AMD Radeon RX 7800 XT 16GB</option>
                    <option value="RX 6700 XT">AMD Radeon RX 6700 XT 12GB</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-olx-teal mb-1">VRAM Capacity & Type *</label>
                  <select
                    value={specVram}
                    onChange={(e) => setSpecVram(e.target.value)}
                    className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs font-bold text-olx-teal bg-white"
                  >
                    <option value="24GB GDDR6X">24GB GDDR6X</option>
                    <option value="16GB GDDR6X">16GB GDDR6X / GDDR6</option>
                    <option value="12GB GDDR6X">12GB GDDR6X</option>
                    <option value="8GB GDDR6">8GB GDDR6</option>
                    <option value="6GB GDDR6">6GB GDDR6</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-olx-teal mb-1">Power Connector Pins *</label>
                  <select
                    value={specPowerPins}
                    onChange={(e) => setSpecPowerPins(e.target.value)}
                    className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs font-bold text-olx-teal bg-white"
                  >
                    <option value="12VHPWR 16-pin">16-pin 12VHPWR (ATX 3.0)</option>
                    <option value="3x 8-pin PCIe">3x 8-pin PCIe</option>
                    <option value="2x 8-pin PCIe">2x 8-pin PCIe</option>
                    <option value="1x 8-pin PCIe">1x 8-pin PCIe</option>
                  </select>
                </div>
              </div>
            ) : catLower.includes('ram') || catLower.includes('memory') ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-olx-teal mb-1">Memory Type *</label>
                  <select
                    value={specRamType}
                    onChange={(e) => setSpecRamType(e.target.value)}
                    className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs font-bold text-olx-teal bg-white"
                  >
                    <option value="DDR5">DDR5</option>
                    <option value="DDR4">DDR4</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-olx-teal mb-1">Kit Capacity *</label>
                  <select
                    value={specRamCap}
                    onChange={(e) => setSpecRamCap(e.target.value)}
                    className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs font-bold text-olx-teal bg-white"
                  >
                    <option value="64GB (2x32GB)">64GB (2x32GB Kit)</option>
                    <option value="32GB (2x16GB)">32GB (2x16GB Kit)</option>
                    <option value="16GB (2x8GB)">16GB (2x8GB Kit)</option>
                    <option value="8GB (1x8GB)">8GB (Single Module)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-olx-teal mb-1">Frequency & Latency *</label>
                  <select
                    value={specRamSpeed}
                    onChange={(e) => setSpecRamSpeed(e.target.value)}
                    className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs font-bold text-olx-teal bg-white"
                  >
                    <option value="7200MHz CL34">7200MHz CL34 (DDR5)</option>
                    <option value="6000MHz CL30">6000MHz CL30 (EXPO/XMP)</option>
                    <option value="5600MHz CL36">5600MHz CL36</option>
                    <option value="3600MHz CL16">3600MHz CL16 (DDR4)</option>
                    <option value="3200MHz CL16">3200MHz CL16</option>
                  </select>
                </div>
              </div>
            ) : catLower.includes('storage') || catLower.includes('ssd') ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-olx-teal mb-1">Form Factor & Interface *</label>
                  <select
                    value={specStorageType}
                    onChange={(e) => setSpecStorageType(e.target.value)}
                    className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs font-bold text-olx-teal bg-white"
                  >
                    <option value="M.2 NVMe (2280)">M.2 2280 NVMe PCIe Gen4 x4</option>
                    <option value="M.2 Gen5 NVMe">M.2 2280 NVMe PCIe Gen5 x4</option>
                    <option value="2.5&quot; SATA SSD">2.5" SATA III SSD</option>
                    <option value="3.5&quot; Desktop HDD">3.5" Mechanical HDD</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-olx-teal mb-1">Capacity *</label>
                  <select
                    value={specStorageCap}
                    onChange={(e) => setSpecStorageCap(e.target.value)}
                    className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs font-bold text-olx-teal bg-white"
                  >
                    <option value="4TB">4TB</option>
                    <option value="2TB">2TB</option>
                    <option value="1TB">1TB</option>
                    <option value="500GB / 512GB">500GB / 512GB</option>
                  </select>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-olx-teal mb-1">Model / Technical Spec Details *</label>
                  <input
                    type="text"
                    placeholder="e.g. ATX 3.0 850W Gold / 27-inch 180Hz Fast IPS"
                    className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs text-olx-teal"
                  />
                </div>

                <div>
                  <label className="block font-bold text-olx-teal mb-1">Form Factor / Size *</label>
                  <input
                    type="text"
                    placeholder="e.g. ATX Mid Tower / 360mm Radiator"
                    className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs text-olx-teal"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Section 3: Set Price */}
          <div className="bg-white border border-olx-border rounded-lg p-6 space-y-4 shadow-xs">
            <h3 className="text-sm font-black uppercase text-olx-teal tracking-wider border-b border-gray-100 pb-3">
              SET A PRICE
            </h3>
            <div>
              <label className="block text-xs font-bold text-olx-teal mb-1">Selling Price (₹ INR) *</label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-sm font-black text-olx-teal">₹</span>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Enter amount in ₹"
                  className="w-full border-2 border-olx-borderDark rounded pl-8 pr-4 py-2.5 text-base font-extrabold text-olx-teal focus:outline-none focus:border-olx-teal"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 4: VERIFICATION & PROOF BADGES */}
          <div className="bg-white border border-olx-border rounded-lg p-6 space-y-4 shadow-xs">
            <h3 className="text-sm font-black uppercase text-olx-teal tracking-wider border-b border-gray-100 pb-3">
              VERIFICATION & PROOF BADGES
            </h3>

            <div className="space-y-3 text-xs font-medium text-gray-700">
              <label className="flex items-center space-x-3 cursor-pointer hover:text-olx-teal">
                <input
                  type="checkbox"
                  checked={hasInvoice}
                  onChange={(e) => setHasInvoice(e.target.checked)}
                  className="w-4 h-4 accent-olx-teal rounded"
                />
                <span className="font-bold text-olx-teal">✓ Original GST Invoice Available (Increases buyer trust by 80%)</span>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer hover:text-olx-teal">
                <input
                  type="checkbox"
                  checked={hasBox}
                  onChange={(e) => setHasBox(e.target.checked)}
                  className="w-4 h-4 accent-olx-teal rounded"
                />
                <span className="font-bold text-olx-teal">✓ Original Brand Outer Box & Clamshell Packaging Included</span>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer hover:text-olx-teal">
                <input
                  type="checkbox"
                  checked={hasWarranty}
                  onChange={(e) => setHasWarranty(e.target.checked)}
                  className="w-4 h-4 accent-olx-teal rounded"
                />
                <span className="font-bold text-olx-teal">✓ Active Official Brand Warranty</span>
              </label>

              {hasWarranty && (
                <div className="pl-7 pt-1">
                  <label className="block text-[11px] font-bold text-gray-500 mb-1">Warranty Remaining *</label>
                  <input
                    type="text"
                    value={warrantyDuration}
                    onChange={(e) => setWarrantyDuration(e.target.value)}
                    className="w-full sm:w-64 border border-olx-borderDark rounded px-3 py-1.5 text-xs font-bold text-olx-teal"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Section 5: Upload Photos */}
          <div className="bg-white border border-olx-border rounded-lg p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-sm font-black uppercase text-olx-teal tracking-wider">
                UPLOAD UP TO 12 HARDWARE PHOTOS
              </h3>
              <span className="text-xs text-gray-400 font-bold">{photos.length} / 12 Photos</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {photos.map((url, idx) => (
                <div key={idx} className="h-28 rounded overflow-hidden border border-gray-200 relative group bg-gray-100">
                  <img src={url} alt="Uploaded item" className="w-full h-full object-cover" />
                  {idx === 0 && (
                    <span className="absolute bottom-1 left-1 bg-olx-teal text-white text-[9px] font-black px-1.5 py-0.5 rounded">
                      COVER PHOTO
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemovePhoto(idx)}
                    className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center font-bold text-xs opacity-80 hover:opacity-100"
                  >
                    ✕
                  </button>
                </div>
              ))}

              {photos.length < 12 && (
                <button
                  type="button"
                  onClick={handleAddSamplePhoto}
                  className="h-28 border-2 border-dashed border-olx-teal/40 rounded flex flex-col items-center justify-center text-olx-teal hover:border-olx-teal hover:bg-olx-cyanLight/10 transition-colors"
                >
                  <span className="text-2xl font-bold">+</span>
                  <span className="text-[10px] font-bold uppercase mt-1">Add Photo</span>
                </button>
              )}
            </div>
          </div>

          {/* Section 6: Confirm Location */}
          <div className="bg-white border border-olx-border rounded-lg p-6 space-y-4 shadow-xs">
            <h3 className="text-sm font-black uppercase text-olx-teal tracking-wider border-b border-gray-100 pb-3">
              CONFIRM YOUR LOCATION
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-olx-teal mb-1">State *</label>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs font-bold text-olx-teal bg-white"
                >
                  {INDIAN_LOCATIONS.filter(l => l.cities).map((l) => (
                    <option key={l.name} value={l.name}>{l.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-olx-teal mb-1">City / Neighborhood *</label>
                <input
                  type="text"
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full border border-olx-borderDark rounded px-3 py-2 text-xs font-bold text-olx-teal"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 7: Review User Details */}
          <div className="bg-white border border-olx-border rounded-lg p-6 space-y-4 shadow-xs">
            <h3 className="text-sm font-black uppercase text-olx-teal tracking-wider border-b border-gray-100 pb-3">
              REVIEW YOUR DETAILS
            </h3>

            <div className="flex items-center space-x-4">
              <img
                src={INITIAL_USER.avatar}
                alt={INITIAL_USER.name}
                className="w-14 h-14 rounded-full object-cover border"
              />
              <div className="space-y-1">
                <h4 className="font-extrabold text-sm text-olx-teal">{INITIAL_USER.name}</h4>
                <p className="text-xs text-gray-500">Verified Phone: {INITIAL_USER.phone} ✓</p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-4 bg-olx-teal hover:bg-olx-tealDark text-white font-black text-sm uppercase tracking-widest rounded shadow-lg transition-transform active:scale-98"
            >
              POST HARDWARE AD NOW
            </button>
          </div>
        </form>
      </main>

      {/* Success Modal Dialog */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-8 text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 bg-green-100 text-green-600 text-3xl font-black rounded-full flex items-center justify-center mx-auto">
              ✓
            </div>
            <h3 className="text-xl font-black text-olx-teal">Hardware Ad Posted!</h3>
            <p className="text-xs text-gray-500">
              Your hardware ad for "{title}" is now live on PCB Marketplace and visible to buyers in {selectedCity}, {selectedState}.
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={() => router.push('/')}
                className="w-full py-3 bg-olx-teal text-white font-bold rounded text-xs hover:bg-olx-tealDark"
              >
                Go to Homepage
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function OlxPostAttributesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-olx-bg flex items-center justify-center p-4 text-xs font-mono text-olx-teal">
        Loading Hardware Form...
      </div>
    }>
      <AttributesFormContent />
    </Suspense>
  );
}
