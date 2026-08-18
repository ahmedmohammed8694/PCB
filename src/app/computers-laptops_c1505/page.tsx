'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { OlxHeader } from '@/components/olx/OlxHeader';
import { OlxCategoryRibbon } from '@/components/olx/OlxCategoryRibbon';
import { OlxFooter } from '@/components/olx/OlxFooter';
import { OlxItemCard } from '@/components/olx/OlxItemCard';
import { INITIAL_ITEMS, OLX_CATEGORIES, OlxItem } from '@/lib/olxData';

function CategoryListingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const rawCat = searchParams.get('cat') || searchParams.get('category') || 'ALL';

  const [items, setItems] = useState<OlxItem[]>(INITIAL_ITEMS);
  const [selectedCatId, setSelectedCatId] = useState<string>(rawCat);
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedCondition, setSelectedCondition] = useState<string>('All');
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(300000);
  const [sortBy, setSortBy] = useState<'date' | 'priceAsc' | 'priceDesc'>('date');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Dynamic Technical Specification Filter selections
  const [selectedSpecs, setSelectedSpecs] = useState<Record<string, string>>({});
  const [requireInvoice, setRequireInvoice] = useState<boolean>(false);
  const [requireBox, setRequireBox] = useState<boolean>(false);

  useEffect(() => {
    if (rawCat) {
      setSelectedCatId(rawCat);
      setSelectedSpecs({}); // Reset spec filters on category change
    }
  }, [rawCat]);

  const activeCategoryObj = OLX_CATEGORIES.find(c => c.id === selectedCatId) || {
    id: 'ALL',
    name: 'Computers & Laptops',
    icon: '💻',
  };

  const handleToggleFavorite = (itemId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  };

  const handleCategorySelect = (catId: string) => {
    if (catId === 'c_periph') {
      router.push('/computer-accessories');
      return;
    }
    setSelectedCatId(catId);
    setSelectedSpecs({});
    router.push(`/computers-laptops_c1505?cat=${catId}`);
  };

  const handleSpecSelect = (key: string, value: string) => {
    setSelectedSpecs((prev) => {
      if (prev[key] === value) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: value };
    });
  };

  const filteredItems = items
    .filter((item) => {
      // 1. Category Filter Logic
      let matchCat = true;
      if (selectedCatId && selectedCatId !== 'ALL' && selectedCatId !== 'c1505') {
        const catMap: Record<string, string> = {
          c_proc: 'cpu',
          c_gpu: 'gpu',
          c_mb: 'motherboard',
          c_ram: 'ram',
          c_storage: 'storage',
          c_psu: 'psu',
          c_case: 'cabinet',
          c_cooler: 'cooler',
          c_custom: 'custom cooling',
          c_monitor: 'monitor',
          c_periph: 'peripherals',
        };
        const keyword = catMap[selectedCatId] || selectedCatId.toLowerCase();
        matchCat =
          item.category.toLowerCase().includes(keyword) ||
          item.title.toLowerCase().includes(keyword) ||
          item.subcategory.toLowerCase().includes(keyword);
      }

      // 2. Brand & Condition Filter
      const matchBrand = selectedBrand === 'All' || item.brand.toLowerCase() === selectedBrand.toLowerCase();
      const matchCondition = selectedCondition === 'All' || item.condition.toLowerCase() === selectedCondition.toLowerCase();
      const matchPrice = item.price >= minPrice && item.price <= maxPrice;

      // 3. Technical Specs Filter
      let matchSpecs = true;
      Object.entries(selectedSpecs).forEach(([specKey, specVal]) => {
        if (!specVal) return;
        const itemSpecMatch = Object.values(item.specs || {}).some(val =>
          val.toLowerCase().includes(specVal.toLowerCase())
        );
        const titleMatch = item.title.toLowerCase().includes(specVal.toLowerCase());
        const descMatch = item.description.toLowerCase().includes(specVal.toLowerCase());
        if (!itemSpecMatch && !titleMatch && !descMatch) {
          matchSpecs = false;
        }
      });

      // 4. Verification Checkbox Filters
      let matchVerify = true;
      if (requireInvoice) {
        const hasInv = item.specs?.hasInvoice || item.description.toLowerCase().includes('invoice') || item.description.toLowerCase().includes('bill');
        if (!hasInv) matchVerify = false;
      }
      if (requireBox) {
        const hasBox = item.specs?.hasOriginalBox || item.description.toLowerCase().includes('box');
        if (!hasBox) matchVerify = false;
      }

      return matchCat && matchBrand && matchCondition && matchPrice && matchSpecs && matchVerify;
    })
    .sort((a, b) => {
      if (sortBy === 'priceAsc') return a.price - b.price;
      if (sortBy === 'priceDesc') return b.price - a.price;
      return 0;
    });

  // Render category-specific technical specification options
  const renderCategorySpecs = () => {
    switch (selectedCatId) {
      case 'c_proc': // CPUs
        return (
          <>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">SOCKET PLATFORM</h4>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {['AM5', 'AM4', 'LGA1700', 'LGA1851', 'LGA1200', 'TRX40'].map((socket) => (
                  <button
                    key={socket}
                    type="button"
                    onClick={() => handleSpecSelect('socket', socket)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${
                      selectedSpecs['socket'] === socket
                        ? 'bg-olx-teal text-white'
                        : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'
                    }`}
                  >
                    {socket}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">PROCESSOR SERIES</h4>
              <div className="space-y-1 text-xs font-medium text-gray-700">
                {['Ryzen 9', 'Ryzen 7', 'Ryzen 5', 'Core i9', 'Core i7', 'Core i5', 'Core Ultra'].map((series) => (
                  <label key={series} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                    <input
                      type="checkbox"
                      checked={selectedSpecs['series'] === series}
                      onChange={() => handleSpecSelect('series', series)}
                      className="accent-olx-teal rounded"
                    />
                    <span>{series}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">CORES</h4>
              <div className="flex flex-wrap gap-1.5">
                {['4 Cores', '6 Cores', '8 Cores', '12 Cores', '16 Cores', '24 Cores+'].map((c) => (
                  <button key={c} type="button" onClick={() => handleSpecSelect('cores', c)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['cores'] === c ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </>
        );

      case 'c_gpu': // GPUs
        return (
          <>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">VRAM CAPACITY</h4>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {['24GB', '16GB', '12GB', '8GB', '6GB'].map((vram) => (
                  <button
                    key={vram}
                    type="button"
                    onClick={() => handleSpecSelect('vram', vram)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${
                      selectedSpecs['vram'] === vram
                        ? 'bg-olx-teal text-white'
                        : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'
                    }`}
                  >
                    {vram}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">GPU CHIPSET SERIES</h4>
              <div className="space-y-1 text-xs font-medium text-gray-700">
                {['RTX 4090 / 4080', 'RTX 4070 Ti / 4070', 'RTX 4060 Ti / 4060', 'RX 7900 XTX / 7800 XT', 'RX 6700 XT'].map((chip) => (
                  <label key={chip} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                    <input
                      type="checkbox"
                      checked={selectedSpecs['chipset'] === chip}
                      onChange={() => handleSpecSelect('chipset', chip)}
                      className="accent-olx-teal rounded"
                    />
                    <span>{chip}</span>
                  </label>
                ))}
              </div>
            </div>
          </>
        );

      case 'c_mb': // Motherboards
        return (
          <>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">CHIPSET</h4>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {['X670E', 'B650', 'Z790', 'B760', 'X570', 'B550'].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleSpecSelect('mb_chip', chip)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${
                      selectedSpecs['mb_chip'] === chip
                        ? 'bg-olx-teal text-white'
                        : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">FORM FACTOR</h4>
              <div className="space-y-1 text-xs font-medium text-gray-700">
                {['ATX', 'Micro-ATX', 'Mini-ITX', 'E-ATX'].map((ff) => (
                  <label key={ff} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                    <input
                      type="checkbox"
                      checked={selectedSpecs['form_factor'] === ff}
                      onChange={() => handleSpecSelect('form_factor', ff)}
                      className="accent-olx-teal rounded"
                    />
                    <span>{ff}</span>
                  </label>
                ))}
              </div>
            </div>
          </>
        );

      case 'c_ram': // RAM
        return (
          <>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">MEMORY TYPE</h4>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {['DDR5', 'DDR4'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleSpecSelect('ram_type', type)}
                    className={`px-3 py-1 rounded text-xs font-bold transition-colors ${
                      selectedSpecs['ram_type'] === type
                        ? 'bg-olx-teal text-white'
                        : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">KIT CAPACITY</h4>
              <div className="space-y-1 text-xs font-medium text-gray-700">
                {['64GB (2x32GB)', '32GB (2x16GB)', '16GB (2x8GB)', '8GB'].map((cap) => (
                  <label key={cap} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                    <input
                      type="checkbox"
                      checked={selectedSpecs['ram_cap'] === cap}
                      onChange={() => handleSpecSelect('ram_cap', cap)}
                      className="accent-olx-teal rounded"
                    />
                    <span>{cap}</span>
                  </label>
                ))}
              </div>
            </div>
          </>
        );

      case 'c_storage': // Storage
        return (
          <>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">FORM FACTOR & TYPE</h4>
              <div className="space-y-1 text-xs font-medium text-gray-700">
                {['M.2 NVMe (2280)', '2.5" SATA SSD', '3.5" Desktop HDD'].map((type) => (
                  <label key={type} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                    <input
                      type="checkbox"
                      checked={selectedSpecs['storage_type'] === type}
                      onChange={() => handleSpecSelect('storage_type', type)}
                      className="accent-olx-teal rounded"
                    />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">CAPACITY</h4>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {['4TB', '2TB', '1TB', '512GB'].map((cap) => (
                  <button
                    key={cap}
                    type="button"
                    onClick={() => handleSpecSelect('storage_cap', cap)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${
                      selectedSpecs['storage_cap'] === cap
                        ? 'bg-olx-teal text-white'
                        : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'
                    }`}
                  >
                    {cap}
                  </button>
                ))}
              </div>
            </div>
          </>
        );

      case 'c_psu': // SMPS
        return (
          <>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">WATTAGE</h4>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {['1000W+', '850W', '750W', '650W', '550W'].map((watt) => (
                  <button
                    key={watt}
                    type="button"
                    onClick={() => handleSpecSelect('psu_watt', watt)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${
                      selectedSpecs['psu_watt'] === watt
                        ? 'bg-olx-teal text-white'
                        : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'
                    }`}
                  >
                    {watt}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">EFFICIENCY RATING</h4>
              <div className="space-y-1 text-xs font-medium text-gray-700">
                {['80+ Titanium / Platinum', '80+ Gold', '80+ Bronze', 'ATX 3.0 12VHPWR'].map((eff) => (
                  <label key={eff} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                    <input
                      type="checkbox"
                      checked={selectedSpecs['psu_eff'] === eff}
                      onChange={() => handleSpecSelect('psu_eff', eff)}
                      className="accent-olx-teal rounded"
                    />
                    <span>{eff}</span>
                  </label>
                ))}
              </div>
            </div>
          </>
        );

      case 'c_case': // Cabinets
        return (
          <>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">CASE SIZE</h4>
              <div className="space-y-1 text-xs font-medium text-gray-700">
                {['Full Tower (E-ATX)', 'Mid Tower (ATX)', 'Micro Tower (mATX)', 'Mini-ITX SFF', 'Dual-Chamber', 'Slim / HTPC'].map((sz) => (
                  <label key={sz} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                    <input type="checkbox" checked={selectedSpecs['case_size'] === sz} onChange={() => handleSpecSelect('case_size', sz)} className="accent-olx-teal rounded" />
                    <span>{sz}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">PANEL / GLASS</h4>
              <div className="flex flex-wrap gap-1.5">
                {['Tempered Glass Side', 'Mesh Front Panel', 'Full Mesh', 'Panoramic Glass', 'No Window'].map((p) => (
                  <button key={p} type="button" onClick={() => handleSpecSelect('case_panel', p)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['case_panel'] === p ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">RADIATOR SUPPORT</h4>
              <div className="flex flex-wrap gap-1.5">
                {['420mm Front', '360mm Front', '280mm Top', '240mm Top/Front', 'No Radiator'].map((r) => (
                  <button key={r} type="button" onClick={() => handleSpecSelect('case_rad', r)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['case_rad'] === r ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </>
        );

      case 'c_cooler': // CPU Coolers
        return (
          <>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">COOLER TYPE</h4>
              <div className="space-y-1 text-xs font-medium text-gray-700">
                {['AIO Liquid Cooler', 'Dual-Tower Air Cooler', 'Single-Tower Air Cooler', 'Low-Profile Air Cooler', 'Open Loop Custom'].map((t) => (
                  <label key={t} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                    <input type="checkbox" checked={selectedSpecs['cooler_type'] === t} onChange={() => handleSpecSelect('cooler_type', t)} className="accent-olx-teal rounded" />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">RADIATOR SIZE</h4>
              <div className="flex flex-wrap gap-1.5">
                {['420mm', '360mm', '280mm', '240mm', '120mm', 'Air (No Radiator)'].map((r) => (
                  <button key={r} type="button" onClick={() => handleSpecSelect('cooler_rad', r)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['cooler_rad'] === r ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">SOCKET COMPATIBILITY</h4>
              <div className="flex flex-wrap gap-1.5">
                {['AM5 (AMD)', 'AM4 (AMD)', 'LGA1700 (Intel)', 'LGA1851 (Intel)', 'Universal'].map((s) => (
                  <button key={s} type="button" onClick={() => handleSpecSelect('cooler_sock', s)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['cooler_sock'] === s ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </>
        );

      case 'c_custom': // Custom Cooling
        return (
          <>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">COMPONENT TYPE</h4>
              <div className="space-y-1 text-xs font-medium text-gray-700">
                {['CPU Water Block', 'GPU Water Block', 'Pump & Reservoir Combo', 'Stand-alone Pump', 'Radiator', 'Distro Plate', 'Fitting / Adapter', 'Coolant / Fluid'].map((t) => (
                  <label key={t} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                    <input type="checkbox" checked={selectedSpecs['custom_type'] === t} onChange={() => handleSpecSelect('custom_type', t)} className="accent-olx-teal rounded" />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">TUBING TYPE</h4>
              <div className="flex flex-wrap gap-1.5">
                {['Hardline PETG / Acrylic', 'Softline PVC / Rubber', 'Pre-Bent Tubes'].map((t) => (
                  <button key={t} type="button" onClick={() => handleSpecSelect('custom_tube', t)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['custom_tube'] === t ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </>
        );

      case 'c_monitor': // Monitors
        return (
          <>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">RESOLUTION</h4>
              <div className="flex flex-wrap gap-1.5">
                {['4K UHD (3840×2160)', '2K QHD (2560×1440)', '1080p FHD', 'Ultrawide (3440×1440)', 'Super Ultrawide (5120×1440)'].map((r) => (
                  <button key={r} type="button" onClick={() => handleSpecSelect('mon_res', r)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['mon_res'] === r ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">REFRESH RATE</h4>
              <div className="flex flex-wrap gap-1.5">
                {['360Hz', '240Hz', '165Hz / 180Hz', '144Hz', '75Hz / 60Hz'].map((hz) => (
                  <button key={hz} type="button" onClick={() => handleSpecSelect('mon_hz', hz)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['mon_hz'] === hz ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {hz}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">PANEL TYPE</h4>
              <div className="space-y-1 text-xs font-medium text-gray-700">
                {['OLED / QD-OLED', 'Fast IPS / Nano IPS', 'VA Panel', 'TN Panel'].map((p) => (
                  <label key={p} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                    <input type="checkbox" checked={selectedSpecs['mon_panel'] === p} onChange={() => handleSpecSelect('mon_panel', p)} className="accent-olx-teal rounded" />
                    <span>{p}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">SCREEN SIZE</h4>
              <div className="flex flex-wrap gap-1.5">
                {['49" Super Ultrawide', '34" Ultrawide', '32"', '27"', '24"'].map((sz) => (
                  <button key={sz} type="button" onClick={() => handleSpecSelect('mon_size', sz)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['mon_size'] === sz ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </>
        );

      // ─── PERIPHERALS & ACCESSORIES — Full filter tree ───────────────
      case 'c_periph':
        return (
          <>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">PERIPHERAL TYPE</h4>
              <div className="space-y-1 text-xs font-medium text-gray-700 max-h-52 overflow-y-auto pr-1">
                {[
                  '⌨️ Keyboard',
                  '🖱️ Mouse',
                  '🎧 Headset / Headphone',
                  '🖲️ Mousepad / Desk Mat',
                  '🎙️ Microphone',
                  '📷 Webcam',
                  '🎮 Gamepad / Controller',
                  '🕹️ Joystick / HOTAS / Racing Wheel',
                  '📡 Capture Card',
                  '🔊 Speakers / Soundbar',
                  '💡 RGB LED Strips & Controllers',
                  '🪑 Gaming Chair',
                  '🖥️ Monitor Arm / Stand',
                  '💼 Laptop Bag / Sleeve',
                  '🖨️ Printer / Scanner',
                  '🔌 USB Hub / Docking Station',
                ].map((t) => (
                  <label key={t} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                    <input type="checkbox" checked={selectedSpecs['periph_type'] === t} onChange={() => handleSpecSelect('periph_type', t)} className="accent-olx-teal rounded" />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">⌨️ KEYBOARD — SWITCH TYPE</h4>
              <div className="flex flex-wrap gap-1.5">
                {['Cherry MX Red', 'Cherry MX Brown', 'Cherry MX Blue', 'Gateron Yellow', 'Gateron Red', 'Razer Yellow/Green', 'Optical Switch', 'Hall Effect', 'Topre'].map((sw) => (
                  <button key={sw} type="button" onClick={() => handleSpecSelect('kb_switch', sw)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['kb_switch'] === sw ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {sw}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">⌨️ KEYBOARD — SIZE</h4>
              <div className="flex flex-wrap gap-1.5">
                {['Full Size 100%', 'TKL 80%', '75% Compact', '65% / 60%', 'Numpad Only', 'Ergonomic Split'].map((l) => (
                  <button key={l} type="button" onClick={() => handleSpecSelect('kb_layout', l)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['kb_layout'] === l ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">⌨️ KEYBOARD BRANDS</h4>
              <div className="flex flex-wrap gap-1.5">
                {['Razer', 'Logitech', 'Corsair', 'SteelSeries', 'HyperX', 'Keychron', 'Wooting', 'GMMK Pro', 'Leopold'].map((b) => (
                  <button key={b} type="button" onClick={() => handleSpecSelect('kb_brand', b)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['kb_brand'] === b ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">🖱️ MOUSE — DPI RANGE</h4>
              <div className="flex flex-wrap gap-1.5">
                {['Up to 3200 DPI', '3200–12000 DPI', '12000–25600 DPI', '25600 DPI+'].map((dpi) => (
                  <button key={dpi} type="button" onClick={() => handleSpecSelect('mouse_dpi', dpi)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['mouse_dpi'] === dpi ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {dpi}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">🖱️ MOUSE BRANDS</h4>
              <div className="flex flex-wrap gap-1.5">
                {['Logitech G', 'Razer', 'SteelSeries', 'Zowie BenQ', 'Glorious', 'Pulsar', 'Finalmouse', 'HyperX'].map((b) => (
                  <button key={b} type="button" onClick={() => handleSpecSelect('mouse_brand', b)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['mouse_brand'] === b ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">🎧 HEADSET TYPE</h4>
              <div className="space-y-1 text-xs font-medium text-gray-700">
                {['Gaming Headset (with Mic)', 'Audiophile Over-Ear', 'IEM / In-Ear Monitor', 'True Wireless (TWS)', 'ANC Noise Cancelling'].map((t) => (
                  <label key={t} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                    <input type="checkbox" checked={selectedSpecs['hs_type'] === t} onChange={() => handleSpecSelect('hs_type', t)} className="accent-olx-teal rounded" />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">🎧 HEADSET BRANDS</h4>
              <div className="flex flex-wrap gap-1.5">
                {['SteelSeries Arctis', 'HyperX Cloud', 'Corsair Virtuoso', 'Razer Kraken', 'Logitech G Pro', 'Sony WH-1000XM5', 'Sennheiser', 'Beyerdynamic'].map((b) => (
                  <button key={b} type="button" onClick={() => handleSpecSelect('hs_brand', b)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['hs_brand'] === b ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">🖲️ MOUSEPAD SIZE</h4>
              <div className="flex flex-wrap gap-1.5">
                {['XL Deskmat (90×40cm)', 'XL (45×40cm)', 'Large (35×25cm)', 'Medium (30×25cm)'].map((s) => (
                  <button key={s} type="button" onClick={() => handleSpecSelect('pad_size', s)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['pad_size'] === s ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">🖲️ MOUSEPAD SURFACE</h4>
              <div className="flex flex-wrap gap-1.5">
                {['Speed (Smooth)', 'Control (Textured)', 'Hybrid', 'RGB LED Pad', 'Glass Pad'].map((s) => (
                  <button key={s} type="button" onClick={() => handleSpecSelect('pad_surf', s)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['pad_surf'] === s ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">🎙️ MICROPHONE TYPE</h4>
              <div className="space-y-1 text-xs font-medium text-gray-700">
                {['USB Condenser (Plug & Play)', 'XLR Condenser', 'XLR Dynamic (Podcast)', 'Shotgun Directional'].map((t) => (
                  <label key={t} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                    <input type="checkbox" checked={selectedSpecs['mic_type'] === t} onChange={() => handleSpecSelect('mic_type', t)} className="accent-olx-teal rounded" />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">📷 WEBCAM RESOLUTION</h4>
              <div className="flex flex-wrap gap-1.5">
                {['4K 30fps HDR', '1080p 60fps', '1080p 30fps', '720p HD'].map((r) => (
                  <button key={r} type="button" onClick={() => handleSpecSelect('cam_res', r)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['cam_res'] === r ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">🎮 CONTROLLER TYPE</h4>
              <div className="space-y-1 text-xs font-medium text-gray-700">
                {['Xbox Wireless Controller', 'PlayStation DualSense / DS4', 'Nintendo Switch Pro', 'PC Gamepad (Xinput)', 'Fighting Stick / Arcade', 'Racing Wheel & Pedals', 'Flight HOTAS / Throttle', 'VR Motion Controllers'].map((c) => (
                  <label key={c} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                    <input type="checkbox" checked={selectedSpecs['ctrl_type'] === c} onChange={() => handleSpecSelect('ctrl_type', c)} className="accent-olx-teal rounded" />
                    <span>{c}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">📡 CAPTURE CARD</h4>
              <div className="flex flex-wrap gap-1.5">
                {['Internal PCIe 4K', 'External USB 4K / 1080p', 'Elgato HD60 X', 'AVerMedia 4K Pro'].map((c) => (
                  <button key={c} type="button" onClick={() => handleSpecSelect('cap_type', c)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['cap_type'] === c ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">CONNECTIVITY</h4>
              <div className="flex flex-wrap gap-1.5">
                {['USB-A Wired', 'USB-C Wired', '2.4GHz Wireless', 'Bluetooth', 'Tri-Mode'].map((c) => (
                  <button key={c} type="button" onClick={() => handleSpecSelect('periph_conn', c)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['periph_conn'] === c ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2">
              <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">RGB / LIGHTING</h4>
              <div className="flex flex-wrap gap-1.5">
                {['Per-Key RGB', 'Zone RGB', 'No RGB / Stealth'].map((r) => (
                  <button key={r} type="button" onClick={() => handleSpecSelect('periph_rgb', r)}
                    className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${selectedSpecs['periph_rgb'] === r ? 'bg-olx-teal text-white' : 'bg-gray-100 text-olx-teal hover:bg-olx-cyanLight/30'}`}>
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-olx-bg text-olx-teal flex flex-col justify-between font-sans">
      <div>
        <OlxHeader />
        <OlxCategoryRibbon />

        <main className="max-w-7xl mx-auto px-4 py-6">
          {/* Breadcrumb Trail */}
          <nav className="text-xs text-gray-500 font-medium mb-4 flex items-center space-x-2">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link href="/computers-laptops_c1505" className="hover:underline">PC Hardware & Components</Link>
            <span>/</span>
            <span className="font-bold text-olx-teal">{activeCategoryObj.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Sidebar: Filter Panel */}
            <aside className="lg:col-span-3 space-y-6">
              <div className="bg-white border border-olx-border rounded-lg p-5 shadow-xs space-y-6">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <h3 className="text-sm font-black uppercase text-olx-teal tracking-wider">HARDWARE FILTERS</h3>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCatId('ALL');
                      setSelectedBrand('All');
                      setSelectedCondition('All');
                      setMinPrice(0);
                      setMaxPrice(300000);
                      setSelectedSpecs({});
                      setRequireInvoice(false);
                      setRequireBox(false);
                      router.push('/computers-laptops_c1505');
                    }}
                    className="text-xs font-bold text-olx-cyan hover:underline"
                  >
                    Clear All
                  </button>
                </div>

                {/* Categories Selector list */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">HARDWARE CATEGORIES</h4>
                  <ul className="text-xs text-gray-600 font-semibold space-y-1 pl-1 max-h-64 overflow-y-auto">
                    <li
                      onClick={() => handleCategorySelect('ALL')}
                      className={`p-1.5 rounded cursor-pointer transition-colors flex items-center justify-between ${
                        selectedCatId === 'ALL' || selectedCatId === 'c1505'
                          ? 'bg-olx-teal text-white font-bold'
                          : 'hover:bg-olx-cyanLight/20 hover:text-olx-teal'
                      }`}
                    >
                      <span>💻 All Computers & Laptops</span>
                    </li>
                    {OLX_CATEGORIES.map((cat) => {
                      const isSel = selectedCatId === cat.id;
                      return (
                        <li
                          key={cat.id}
                          onClick={() => handleCategorySelect(cat.id)}
                          className={`p-1.5 rounded cursor-pointer transition-colors flex items-center justify-between text-[11px] ${
                            isSel
                              ? 'bg-olx-teal text-white font-bold'
                              : 'hover:bg-olx-cyanLight/20 hover:text-olx-teal'
                          }`}
                        >
                          <div className="flex items-center space-x-2 truncate">
                            <span>{cat.icon}</span>
                            <span className="truncate">{cat.name}</span>
                          </div>
                          <span className={isSel ? 'text-white' : 'text-gray-400'}>{cat.count}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Price Range Filter */}
                <div className="border-t border-gray-100 pt-4 space-y-3">
                  <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">PRICE RANGE (₹)</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold">MIN</span>
                      <input
                        type="number"
                        value={minPrice}
                        onChange={(e) => setMinPrice(Number(e.target.value))}
                        className="w-full border border-olx-borderDark rounded px-2 py-1 font-bold text-olx-teal"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold">MAX</span>
                      <input
                        type="number"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(Number(e.target.value))}
                        className="w-full border border-olx-borderDark rounded px-2 py-1 font-bold text-olx-teal"
                      />
                    </div>
                  </div>
                </div>

                {/* Brand Filter */}
                <div className="border-t border-gray-100 pt-4 space-y-2">
                  <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">BRAND</h4>
                  <div className="space-y-1.5 text-xs font-medium text-gray-700 max-h-40 overflow-y-auto">
                    {['All', 'AMD', 'Intel', 'NVIDIA', 'ASUS', 'MSI', 'Gigabyte', 'Corsair', 'Apple', 'Dell', 'HP', 'Custom PC'].map((brand) => (
                      <label key={brand} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                        <input
                          type="radio"
                          name="brand"
                          checked={selectedBrand === brand}
                          onChange={() => setSelectedBrand(brand)}
                          className="accent-olx-teal"
                        />
                        <span>{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Category Specific Technical Specifications */}
                {renderCategorySpecs()}

                {/* Condition Filter */}
                <div className="border-t border-gray-100 pt-4 space-y-2">
                  <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">CONDITION</h4>
                  <div className="space-y-1.5 text-xs font-medium text-gray-700">
                    {['All', 'New', 'Used', 'Open Box', 'Refurbished'].map((cond) => (
                      <label key={cond} className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                        <input
                          type="radio"
                          name="condition"
                          checked={selectedCondition === cond}
                          onChange={() => setSelectedCondition(cond)}
                          className="accent-olx-teal"
                        />
                        <span>{cond}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Verification & Proof Checkboxes */}
                <div className="border-t border-gray-100 pt-4 space-y-2">
                  <h4 className="text-xs font-bold text-olx-teal uppercase tracking-wider">VERIFICATION & PROOF</h4>
                  <div className="space-y-1.5 text-xs font-medium text-gray-700">
                    <label className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                      <input
                        type="checkbox"
                        checked={requireInvoice}
                        onChange={(e) => setRequireInvoice(e.target.checked)}
                        className="accent-olx-teal rounded"
                      />
                      <span>✓ Has Original GST Invoice</span>
                    </label>

                    <label className="flex items-center space-x-2 cursor-pointer hover:text-olx-teal">
                      <input
                        type="checkbox"
                        checked={requireBox}
                        onChange={(e) => setRequireBox(e.target.checked)}
                        className="accent-olx-teal rounded"
                      />
                      <span>✓ Has Original Brand Box</span>
                    </label>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Side: Listings Results */}
            <section className="lg:col-span-9 space-y-4">
              {/* Results Top Header Bar */}
              <div className="bg-white border border-olx-border rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
                <div>
                  <h1 className="text-lg font-black text-olx-teal uppercase tracking-tight flex items-center space-x-2">
                    <span>{activeCategoryObj.icon}</span>
                    <span>{activeCategoryObj.name} in India</span>
                  </h1>
                  <span className="text-xs text-gray-500 font-medium">
                    Showing <span className="font-bold text-olx-teal">{filteredItems.length}</span> hardware ads
                  </span>
                </div>

                <div className="flex items-center space-x-4 text-xs">
                  {/* View Mode Toggle */}
                  <div className="flex items-center border border-olx-borderDark rounded overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      className={`p-1.5 ${viewMode === 'grid' ? 'bg-olx-teal text-white' : 'bg-white text-olx-teal'}`}
                      title="Grid View"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M4 4h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 10h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 16h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4z" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      className={`p-1.5 ${viewMode === 'list' ? 'bg-olx-teal text-white' : 'bg-white text-olx-teal'}`}
                      title="List View"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" />
                      </svg>
                    </button>
                  </div>

                  {/* Sorting Selector */}
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-gray-500 uppercase text-[10px]">SORT BY:</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="border border-olx-borderDark rounded px-3 py-1 font-bold text-olx-teal focus:outline-none bg-white"
                    >
                      <option value="date">Date Published</option>
                      <option value="priceAsc">Price: Low to High</option>
                      <option value="priceDesc">Price: High to Low</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Items Display */}
              {filteredItems.length === 0 ? (
                <div className="bg-white border border-olx-border rounded-lg p-12 text-center my-4 space-y-3">
                  <div className="text-5xl">💻</div>
                  <h3 className="text-base font-bold text-olx-teal">No matching {activeCategoryObj.name} listings</h3>
                  <p className="text-xs text-gray-500">Try adjusting your brand, category, spec, or price range filters.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCatId('ALL');
                      setSelectedBrand('All');
                      setSelectedCondition('All');
                      setMinPrice(0);
                      setMaxPrice(300000);
                      setSelectedSpecs({});
                      setRequireInvoice(false);
                      setRequireBox(false);
                      router.push('/computers-laptops_c1505');
                    }}
                    className="px-4 py-2 bg-olx-teal text-white font-bold rounded text-xs"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {filteredItems.map((item) => (
                    <OlxItemCard key={item.id} item={item} onToggleFavorite={handleToggleFavorite} />
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredItems.map((item) => (
                    <Link
                      key={item.id}
                      href={`/item/${item.id}`}
                      className="bg-white border border-olx-border rounded-lg p-3 shadow-xs hover:shadow flex items-center space-x-4 group"
                    >
                      <img
                        src={item.images[0]}
                        alt={item.title}
                        className="w-32 h-24 rounded object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-lg font-black text-olx-teal">
                          ₹ {item.price.toLocaleString('en-IN')}
                        </div>
                        <h3 className="text-xs font-bold text-gray-800 group-hover:text-olx-cyan truncate">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-500 line-clamp-1 mt-1">{item.description}</p>
                        <div className="text-[10px] text-gray-400 font-bold uppercase mt-2">
                          📍 {item.location} • {item.date}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </div>
        </main>
      </div>

      <OlxFooter />
    </div>
  );
}

export default function OlxCategoryListingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-olx-bg flex items-center justify-center p-4 text-xs font-mono text-olx-teal">
        Loading PC Hardware Categories...
      </div>
    }>
      <CategoryListingContent />
    </Suspense>
  );
}
