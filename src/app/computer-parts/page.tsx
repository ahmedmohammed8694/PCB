'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { OlxHeader } from '@/components/olx/OlxHeader';
import { OlxCategoryRibbon } from '@/components/olx/OlxCategoryRibbon';
import { OlxFooter } from '@/components/olx/OlxFooter';

// ─── Types ────────────────────────────────────────────────────────────────────
interface PartItem {
  id: string;
  title: string;
  price: number;
  condition: 'New' | 'Used' | 'Open Box' | 'Refurbished';
  brand: string;
  subtype: string;
  location: string;
  date: string;
  image: string;
  specs: Record<string, string>;
  hasInvoice: boolean;
  hasBox: boolean;
  description: string;
  isFavorite?: boolean;
}

// ─── Part Categories ──────────────────────────────────────────────────────────
const PART_SUBTYPES = [
  { id: 'ALL',          icon: '🖥️', label: 'All Computer Parts', count: '67,000+', desc: 'Browse all internal components & PC hardware' },
  { id: 'cpu',          icon: '⚙️', label: 'Processors (CPUs)', count: '8,420', desc: 'AMD Ryzen (AM5/AM4) & Intel Core (LGA1700/1200)' },
  { id: 'gpu',          icon: '🎮', label: 'Graphics Cards (GPUs)', count: '9,800', desc: 'NVIDIA RTX 40/30 Series & AMD Radeon RX 7000' },
  { id: 'motherboard',  icon: '🔌', label: 'Motherboards', count: '6,150', desc: 'AM5 B650/X670, LGA1700 Z790/B760, ATX, mATX, ITX' },
  { id: 'ram',          icon: '💾', label: 'RAM (Memory)', count: '5,300', desc: 'DDR5 6000MHz+ & DDR4 Dual Channel Kits' },
  { id: 'storage',      icon: '💿', label: 'Storage (SSDs & HDDs)', count: '7,900', desc: 'Gen5 & Gen4 NVMe M.2 SSDs, SATA SSDs, 3.5" HDDs' },
  { id: 'psu',          icon: '⚡', label: 'Power Supplies (SMPS)', count: '4,600', desc: '80+ Gold/Platinum Modular PSUs (650W to 1200W+)' },
  { id: 'cabinet',      icon: '🏗️', label: 'Cabinets (PC Cases)', count: '3,850', desc: 'Mid Tower, Full Tower, Dual Chamber & SFF Cases' },
  { id: 'cooler',       icon: '❄️', label: 'CPU Coolers & AIOs', count: '4,100', desc: '240/360mm Liquid AIOs & Noctua Air Coolers' },
  { id: 'custom_cool',  icon: '🌊', label: 'Custom Cooling (DIY)', count: '1,250', desc: 'EKWB/Corsair Pumps, Reservoirs, Blocks & Fittings' },
  { id: 'monitor',      icon: '🖥️', label: 'Gaming Monitors', count: '5,600', desc: '144Hz, 165Hz, 240Hz, 4K, QHD, IPS & OLED Displays' },
  { id: 'laptop',       icon: '💻', label: 'Laptops', count: '14,250', desc: 'Gaming & Workstation Laptops (RTX / Apple Silicon)' },
];

const CAT_ID_MAP: Record<string, string> = {
  c_proc: 'cpu', cpu: 'cpu',
  c_gpu: 'gpu', gpu: 'gpu',
  c_mb: 'motherboard', motherboard: 'motherboard',
  c_ram: 'ram', ram: 'ram',
  c_storage: 'storage', storage: 'storage',
  c_psu: 'psu', psu: 'psu',
  c_case: 'cabinet', cabinet: 'cabinet',
  c_cooler: 'cooler', cooler: 'cooler',
  c_custom: 'custom_cool', custom_cool: 'custom_cool',
  c_monitor: 'monitor', monitor: 'monitor',
  c1505: 'laptop', laptop: 'laptop',
  ALL: 'ALL', all: 'ALL',
};

// ─── Sample Listings ──────────────────────────────────────────────────────────
const SAMPLE_ITEMS: PartItem[] = [
  {
    id: 'hw1', title: 'AMD Ryzen 7 7800X3D Desktop Processor', price: 26500,
    condition: 'New', brand: 'AMD', subtype: 'cpu', location: 'Bangalore',
    date: '1 day ago', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&q=80',
    specs: { cores: '8 Cores / 16 Threads', clock: '4.2–5.0 GHz', socket: 'AM5', tdp: '120W TDP', cache: '96MB 3D V-Cache' },
    hasInvoice: true, hasBox: true,
    description: 'Brand new sealed. Best gaming CPU. 3D V-Cache for ultimate frame rates.',
  },
  {
    id: 'hw2', title: 'NVIDIA GeForce RTX 4070 Ti SUPER Founders Edition', price: 62000,
    condition: 'Used', brand: 'NVIDIA', subtype: 'gpu', location: 'Mumbai',
    date: '3 days ago', image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&q=80',
    specs: { vram: '16GB GDDR6X', cuda: '8448 CUDA Cores', clock: '2340 MHz Boost', bus: '256-bit', tdp: '285W TDP' },
    hasInvoice: true, hasBox: true,
    description: '3 months old, under warranty. Used for gaming only. No mining. Excellent thermals.',
  },
  {
    id: 'hw3', title: 'ASUS ROG Strix B650E-E Gaming WiFi Motherboard', price: 22000,
    condition: 'Open Box', brand: 'ASUS', subtype: 'motherboard', location: 'Delhi',
    date: '5 days ago', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80',
    specs: { socket: 'AM5', chipset: 'B650E', formFactor: 'ATX', ram: 'DDR5 7800MHz OC', pcie: 'PCIe 5.0 x16' },
    hasInvoice: true, hasBox: true,
    description: 'Open box, all accessories included. WiFi 6E + BT 5.3. 16+2 power stages.',
  },
  {
    id: 'hw4', title: 'G.Skill Trident Z5 Neo 32GB DDR5 6000MHz CL30', price: 8500,
    condition: 'New', brand: 'G.Skill', subtype: 'ram', location: 'Hyderabad',
    date: '2 days ago', image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?w=400&q=80',
    specs: { capacity: '32GB (2x16GB)', type: 'DDR5', speed: '6000 MHz', latency: 'CL30-36-36-96', voltage: '1.35V' },
    hasInvoice: true, hasBox: true,
    description: 'Brand new sealed. AMD EXPO certified for Ryzen 7000. Dual-channel kit.',
  },
  {
    id: 'hw5', title: 'Samsung 990 Pro 2TB NVMe M.2 SSD PCIe 4.0', price: 14500,
    condition: 'New', brand: 'Samsung', subtype: 'storage', location: 'Pune',
    date: '1 day ago', image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&q=80',
    specs: { capacity: '2TB', interface: 'NVMe M.2 (PCIe 4.0)', read: '7450 MB/s Read', write: '6900 MB/s Write', endurance: '1200 TBW' },
    hasInvoice: true, hasBox: true,
    description: 'Factory sealed. Top-tier Gen4 SSD. PS5 compatible with heatsink.',
  },
  {
    id: 'hw6', title: 'Corsair RM850x 850W 80+ Gold Fully Modular PSU', price: 9200,
    condition: 'Used', brand: 'Corsair', subtype: 'psu', location: 'Chennai',
    date: '4 days ago', image: 'https://images.unsplash.com/photo-1587202372616-b43abea06c2a?w=400&q=80',
    specs: { wattage: '850W', efficiency: '80+ Gold', modular: 'Fully Modular', fan: '135mm Zero RPM', warranty: '10 Year Warranty' },
    hasInvoice: true, hasBox: false,
    description: '1 year old, excellent condition. Zero RPM mode for silent operation. All cables included.',
  },
  {
    id: 'hw7', title: 'Lian Li O11 Dynamic EVO Mid Tower PC Case White', price: 11500,
    condition: 'Used', brand: 'Lian Li', subtype: 'cabinet', location: 'Kolkata',
    date: '1 week ago', image: 'https://images.unsplash.com/photo-1587202372583-49330a15584d?w=400&q=80',
    specs: { formFactor: 'Mid Tower (ATX)', material: 'Aluminum + TG', radiator: '360mm Top + Side + Bottom', fans: '10x 120mm slots', gpu: '423mm GPU Clearance' },
    hasInvoice: false, hasBox: true,
    description: '6 months old, mint condition. Dual-chamber design. Supports E-ATX motherboards.',
  },
  {
    id: 'hw8', title: 'Noctua NH-D15 Chromax.Black CPU Air Cooler', price: 7800,
    condition: 'New', brand: 'Noctua', subtype: 'cooler', location: 'Surat',
    date: '2 days ago', image: 'https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400&q=80',
    specs: { type: 'Tower Air Cooler', fans: 'Dual 140mm NF-A15', height: '165mm', tdp: '250W TDP Rating', noise: '24.6 dBA' },
    hasInvoice: true, hasBox: true,
    description: 'New sealed. Best air cooler on the market. Includes AM5 mounting kit.',
  },
  {
    id: 'hw9', title: 'EK-Quantum Kinetic D5 Pump/Res Combo D-RGB', price: 15500,
    condition: 'New', brand: 'EKWB', subtype: 'custom_cool', location: 'Jaipur',
    date: '3 days ago', image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&q=80',
    specs: { type: 'Pump + Reservoir Combo', pump: 'D5 Pump (1500L/h)', rgb: 'D-RGB Addressable', material: 'Acetal + Glass', mount: 'Universal 120/140mm' },
    hasInvoice: true, hasBox: true,
    description: 'Brand new. Premium custom loop combo unit. Reservoir and D5 pump integrated.',
  },
  {
    id: 'hw10', title: 'LG 27GP850-B 27" QHD 165Hz Nano IPS Gaming Monitor', price: 24000,
    condition: 'Used', brand: 'LG', subtype: 'monitor', location: 'Ahmedabad',
    date: '5 days ago', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80',
    specs: { resolution: '2560x1440 (QHD)', refresh: '165Hz (OC 180Hz)', panel: 'Nano IPS', response: '1ms GtG', hdr: 'VESA DisplayHDR 400' },
    hasInvoice: true, hasBox: true,
    description: '8 months old, zero dead pixels. G-Sync compatible. Adjustable stand included.',
  },
  {
    id: 'hw11', title: 'Intel Core i5-14600K Desktop Processor (14th Gen)', price: 22000,
    condition: 'New', brand: 'Intel', subtype: 'cpu', location: 'Noida',
    date: '1 day ago', image: 'https://images.unsplash.com/photo-1555617117-08ac2ff1a880?w=400&q=80',
    specs: { cores: '14 Cores (6P+8E) / 20 Threads', clock: '3.5–5.3 GHz', socket: 'LGA 1700', tdp: '125W TDP', igpu: 'Intel UHD 770' },
    hasInvoice: true, hasBox: true,
    description: 'Sealed box. Excellent productivity and gaming CPU. Unlocked for overclocking.',
  },
  {
    id: 'hw12', title: 'ASUS TUF Gaming RTX 4060 Ti OC 8GB', price: 34000,
    condition: 'Refurbished', brand: 'ASUS', subtype: 'gpu', location: 'Lucknow',
    date: '2 days ago', image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&q=80',
    specs: { vram: '8GB GDDR6', cuda: '4352 CUDA Cores', clock: '2595 MHz Boost (OC)', bus: '128-bit', tdp: '160W TDP' },
    hasInvoice: true, hasBox: true,
    description: 'ASUS certified refurbished with 1-year warranty. TUF military-grade build quality.',
  },
];

// ─── Filter State ─────────────────────────────────────────────────────────────
interface FilterState {
  subtype: string;
  brand: string;
  condition: string;
  minPrice: number;
  maxPrice: number;
  cpu_socket: string;
  cpu_cores: string;
  gpu_vram: string;
  gpu_brand: string;
  mb_socket: string;
  mb_chipset: string;
  mb_form: string;
  ram_type: string;
  ram_capacity: string;
  stor_type: string;
  stor_cap: string;
  psu_watt: string;
  psu_rating: string;
  case_size: string;
  cool_type: string;
  mon_res: string;
  mon_refresh: string;
  mon_panel: string;
  hasInvoice: boolean;
  hasBox: boolean;
}

const DEFAULT_FILTER: FilterState = {
  subtype: 'ALL', brand: 'All', condition: 'All',
  minPrice: 0, maxPrice: 300000,
  cpu_socket: '', cpu_cores: '',
  gpu_vram: '', gpu_brand: '',
  mb_socket: '', mb_chipset: '', mb_form: '',
  ram_type: '', ram_capacity: '',
  stor_type: '', stor_cap: '',
  psu_watt: '', psu_rating: '',
  case_size: '',
  cool_type: '',
  mon_res: '', mon_refresh: '', mon_panel: '',
  hasInvoice: false, hasBox: false,
};

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
        active
          ? 'bg-teal-700 text-white shadow-sm'
          : 'bg-gray-100 text-teal-800 hover:bg-teal-50'
      }`}
    >
      {label}
    </button>
  );
}

function PartsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [items, setItems] = useState<PartItem[]>(SAMPLE_ITEMS);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTER);
  const [sortBy, setSortBy] = useState<'date' | 'priceAsc' | 'priceDesc'>('date');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showCategoryDropdown, setShowCategoryDropdown] = useState<boolean>(false);

  useEffect(() => {
    const rawSub = searchParams.get('sub') || searchParams.get('cat') || searchParams.get('category');
    if (rawSub) {
      const mapped = CAT_ID_MAP[rawSub] || rawSub;
      setFilters((prev) => ({ ...prev, subtype: mapped }));
    }
    if (searchParams.get('popup') === 'true') {
      setShowCategoryDropdown(true);
    }
  }, [searchParams]);

  const handleSubtypeSelect = (id: string) => {
    if (id === 'ALL') {
      setShowCategoryDropdown((prev) => !prev);
    }
    set('subtype', id);
  };

  const toggleFav = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setItems((p) => p.map((i) => (i.id === id ? { ...i, isFavorite: !i.isFavorite } : i)));
  };

  const set = <K extends keyof FilterState>(key: K, val: FilterState[K]) =>
    setFilters((p) => ({ ...p, [key]: val }));

  const toggle = (key: keyof FilterState, val: string) =>
    setFilters((p) => ({ ...p, [key]: (p[key] as string) === val ? '' : val }));

  const resetAll = () => setFilters(DEFAULT_FILTER);

  const activeSub = PART_SUBTYPES.find((s) => s.id === filters.subtype) ?? PART_SUBTYPES[0];

  const filtered = items
    .filter((item) => {
      if (filters.subtype !== 'ALL' && item.subtype !== filters.subtype) return false;
      if (filters.brand !== 'All' && item.brand.toLowerCase() !== filters.brand.toLowerCase()) return false;
      if (filters.condition !== 'All' && item.condition !== filters.condition) return false;
      if (item.price < filters.minPrice || item.price > filters.maxPrice) return false;
      const blob = `${item.title} ${item.description} ${Object.values(item.specs).join(' ')}`.toLowerCase();
      if (filters.cpu_socket && !blob.includes(filters.cpu_socket.toLowerCase())) return false;
      if (filters.cpu_cores && !blob.includes(filters.cpu_cores.toLowerCase())) return false;
      if (filters.gpu_vram && !blob.includes(filters.gpu_vram.toLowerCase())) return false;
      if (filters.gpu_brand && !blob.includes(filters.gpu_brand.toLowerCase())) return false;
      if (filters.mb_socket && !blob.includes(filters.mb_socket.toLowerCase())) return false;
      if (filters.mb_chipset && !blob.includes(filters.mb_chipset.toLowerCase())) return false;
      if (filters.mb_form && !blob.includes(filters.mb_form.toLowerCase())) return false;
      if (filters.ram_type && !blob.includes(filters.ram_type.toLowerCase())) return false;
      if (filters.ram_capacity && !blob.includes(filters.ram_capacity.toLowerCase())) return false;
      if (filters.stor_type && !blob.includes(filters.stor_type.toLowerCase())) return false;
      if (filters.stor_cap && !blob.includes(filters.stor_cap.toLowerCase())) return false;
      if (filters.psu_watt && !blob.includes(filters.psu_watt.toLowerCase())) return false;
      if (filters.psu_rating && !blob.includes(filters.psu_rating.toLowerCase())) return false;
      if (filters.case_size && !blob.includes(filters.case_size.toLowerCase())) return false;
      if (filters.cool_type && !blob.includes(filters.cool_type.toLowerCase())) return false;
      if (filters.mon_res && !blob.includes(filters.mon_res.toLowerCase())) return false;
      if (filters.mon_refresh && !blob.includes(filters.mon_refresh.toLowerCase())) return false;
      if (filters.mon_panel && !blob.includes(filters.mon_panel.toLowerCase())) return false;
      if (filters.hasInvoice && !item.hasInvoice) return false;
      if (filters.hasBox && !item.hasBox) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'priceAsc') return a.price - b.price;
      if (sortBy === 'priceDesc') return b.price - a.price;
      return 0;
    });

  const BRANDS = ['All', 'AMD', 'Intel', 'NVIDIA', 'ASUS', 'MSI', 'Gigabyte', 'Corsair', 'G.Skill', 'Samsung', 'Noctua', 'Lian Li', 'EKWB', 'LG', 'Dell'];

  const condBadge = (c: string) => {
    const map: Record<string, string> = {
      New: 'bg-green-500 text-white', 'Open Box': 'bg-blue-500 text-white',
      Refurbished: 'bg-orange-500 text-white', Used: 'bg-gray-700 text-white',
    };
    return map[c] ?? 'bg-gray-200 text-gray-700';
  };

  const renderSpecFilters = () => {
    const sub = filters.subtype;
    const sections: React.ReactNode[] = [];

    if (sub === 'ALL' || sub === 'cpu') {
      sections.push(
        <div key="cpu" className="border-t border-gray-100 pt-4 space-y-2">
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider">⚙️ CPU — Socket</h4>
          <div className="flex flex-wrap gap-1.5">
            {['AM5', 'AM4', 'LGA 1700', 'LGA 1200', 'LGA 1151'].map((s) => (
              <Chip key={s} label={s} active={filters.cpu_socket === s} onClick={() => toggle('cpu_socket', s)} />
            ))}
          </div>
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider mt-2">⚙️ CPU — Core Count</h4>
          <div className="flex flex-wrap gap-1.5">
            {['4 Cores', '6 Cores', '8 Cores', '12 Cores', '16 Cores', '24 Cores'].map((c) => (
              <Chip key={c} label={c} active={filters.cpu_cores === c} onClick={() => toggle('cpu_cores', c)} />
            ))}
          </div>
        </div>
      );
    }

    if (sub === 'ALL' || sub === 'gpu') {
      sections.push(
        <div key="gpu" className="border-t border-gray-100 pt-4 space-y-2">
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider">🎮 GPU — VRAM</h4>
          <div className="flex flex-wrap gap-1.5">
            {['4GB', '6GB', '8GB', '12GB', '16GB', '24GB'].map((v) => (
              <Chip key={v} label={v} active={filters.gpu_vram === v} onClick={() => toggle('gpu_vram', v)} />
            ))}
          </div>
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider mt-2">🎮 GPU — Chipset</h4>
          <div className="flex flex-wrap gap-1.5">
            {['RTX 4090', 'RTX 4080', 'RTX 4070 Ti', 'RTX 4070', 'RTX 4060 Ti', 'RTX 4060', 'RX 7900 XTX', 'RX 7900 XT', 'RX 7800 XT', 'RX 7600'].map((g) => (
              <Chip key={g} label={g} active={filters.gpu_brand === g} onClick={() => toggle('gpu_brand', g)} />
            ))}
          </div>
        </div>
      );
    }

    if (sub === 'ALL' || sub === 'motherboard') {
      sections.push(
        <div key="mb" className="border-t border-gray-100 pt-4 space-y-2">
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider">🔌 Motherboard — Socket</h4>
          <div className="flex flex-wrap gap-1.5">
            {['AM5', 'AM4', 'LGA 1700', 'LGA 1200'].map((s) => (
              <Chip key={s} label={s} active={filters.mb_socket === s} onClick={() => toggle('mb_socket', s)} />
            ))}
          </div>
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider mt-2">🔌 Chipset</h4>
          <div className="flex flex-wrap gap-1.5">
            {['X670E', 'B650E', 'B650', 'A620', 'Z790', 'B760', 'H770', 'Z690', 'B660'].map((c) => (
              <Chip key={c} label={c} active={filters.mb_chipset === c} onClick={() => toggle('mb_chipset', c)} />
            ))}
          </div>
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider mt-2">🔌 Form Factor</h4>
          <div className="flex flex-wrap gap-1.5">
            {['ATX', 'Micro-ATX', 'Mini-ITX', 'E-ATX'].map((f) => (
              <Chip key={f} label={f} active={filters.mb_form === f} onClick={() => toggle('mb_form', f)} />
            ))}
          </div>
        </div>
      );
    }

    if (sub === 'ALL' || sub === 'ram') {
      sections.push(
        <div key="ram" className="border-t border-gray-100 pt-4 space-y-2">
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider">💾 RAM — Type</h4>
          <div className="flex flex-wrap gap-1.5">
            {['DDR5', 'DDR4', 'DDR3'].map((t) => (
              <Chip key={t} label={t} active={filters.ram_type === t} onClick={() => toggle('ram_type', t)} />
            ))}
          </div>
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider mt-2">💾 RAM — Capacity</h4>
          <div className="flex flex-wrap gap-1.5">
            {['8GB', '16GB', '32GB', '64GB', '128GB'].map((c) => (
              <Chip key={c} label={c} active={filters.ram_capacity === c} onClick={() => toggle('ram_capacity', c)} />
            ))}
          </div>
        </div>
      );
    }

    if (sub === 'ALL' || sub === 'storage') {
      sections.push(
        <div key="stor" className="border-t border-gray-100 pt-4 space-y-2">
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider">💿 Storage — Type</h4>
          <div className="flex flex-wrap gap-1.5">
            {['NVMe M.2 (PCIe 5.0)', 'NVMe M.2 (PCIe 4.0)', 'NVMe M.2 (PCIe 3.0)', 'SATA SSD 2.5"', 'HDD 3.5"'].map((t) => (
              <Chip key={t} label={t} active={filters.stor_type === t} onClick={() => toggle('stor_type', t)} />
            ))}
          </div>
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider mt-2">💿 Storage — Capacity</h4>
          <div className="flex flex-wrap gap-1.5">
            {['256GB', '512GB', '1TB', '2TB', '4TB', '8TB'].map((c) => (
              <Chip key={c} label={c} active={filters.stor_cap === c} onClick={() => toggle('stor_cap', c)} />
            ))}
          </div>
        </div>
      );
    }

    if (sub === 'ALL' || sub === 'psu') {
      sections.push(
        <div key="psu" className="border-t border-gray-100 pt-4 space-y-2">
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider">⚡ PSU — Wattage</h4>
          <div className="flex flex-wrap gap-1.5">
            {['450W', '550W', '650W', '750W', '850W', '1000W', '1200W+'].map((w) => (
              <Chip key={w} label={w} active={filters.psu_watt === w} onClick={() => toggle('psu_watt', w)} />
            ))}
          </div>
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider mt-2">⚡ PSU — Efficiency</h4>
          <div className="flex flex-wrap gap-1.5">
            {['80+ Bronze', '80+ Gold', '80+ Platinum', '80+ Titanium'].map((r) => (
              <Chip key={r} label={r} active={filters.psu_rating === r} onClick={() => toggle('psu_rating', r)} />
            ))}
          </div>
        </div>
      );
    }

    if (sub === 'ALL' || sub === 'cabinet') {
      sections.push(
        <div key="case" className="border-t border-gray-100 pt-4 space-y-2">
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider">🏗️ Case — Size</h4>
          <div className="flex flex-wrap gap-1.5">
            {['Full Tower', 'Mid Tower (ATX)', 'Micro ATX', 'Mini-ITX / SFF', 'Open Frame Bench'].map((s) => (
              <Chip key={s} label={s} active={filters.case_size === s} onClick={() => toggle('case_size', s)} />
            ))}
          </div>
        </div>
      );
    }

    if (sub === 'ALL' || sub === 'cooler' || sub === 'custom_cool') {
      sections.push(
        <div key="cool" className="border-t border-gray-100 pt-4 space-y-2">
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider">❄️ Cooler — Type</h4>
          <div className="flex flex-wrap gap-1.5">
            {['Tower Air Cooler', 'AIO 240mm', 'AIO 280mm', 'AIO 360mm', 'AIO 420mm', 'Custom Loop', 'Pump + Reservoir'].map((t) => (
              <Chip key={t} label={t} active={filters.cool_type === t} onClick={() => toggle('cool_type', t)} />
            ))}
          </div>
        </div>
      );
    }

    if (sub === 'ALL' || sub === 'monitor') {
      sections.push(
        <div key="mon" className="border-t border-gray-100 pt-4 space-y-2">
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider">🖥️ Monitor — Resolution</h4>
          <div className="flex flex-wrap gap-1.5">
            {['4K (3840x2160)', 'QHD (2560x1440)', 'UWQHD (3440x1440)', 'FHD (1920x1080)'].map((r) => (
              <Chip key={r} label={r} active={filters.mon_res === r} onClick={() => toggle('mon_res', r)} />
            ))}
          </div>
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider mt-2">🖥️ Refresh Rate</h4>
          <div className="flex flex-wrap gap-1.5">
            {['60Hz', '75Hz', '144Hz', '165Hz', '240Hz', '360Hz'].map((r) => (
              <Chip key={r} label={r} active={filters.mon_refresh === r} onClick={() => toggle('mon_refresh', r)} />
            ))}
          </div>
          <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider mt-2">🖥️ Panel</h4>
          <div className="flex flex-wrap gap-1.5">
            {['IPS', 'Nano IPS', 'VA', 'OLED', 'TN'].map((p) => (
              <Chip key={p} label={p} active={filters.mon_panel === p} onClick={() => toggle('mon_panel', p)} />
            ))}
          </div>
        </div>
      );
    }

    return sections;
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#f2f4f5', fontFamily: 'Inter, sans-serif' }}>
      <OlxHeader />
      <OlxCategoryRibbon />

      {/* ── Hero Banner ─────────────────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-teal-900 via-teal-700 to-emerald-800 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-teal-300 text-xs font-bold uppercase tracking-widest mb-1">PCB Marketplace</p>
            <h1 className="text-3xl font-black tracking-tight">🖥️ Computer Parts &amp; Components</h1>
            <p className="text-teal-200 text-sm mt-1 max-w-lg">
              CPUs, GPUs, Motherboards, RAM, Storage, PSUs, Cases &amp; more — verified hardware sellers across India.
            </p>
          </div>
          <div className="flex gap-3 text-center text-xs flex-wrap">
            {[['67,000+', 'Listings'], ['11', 'Categories'], ['99%', 'Verified']].map(([v, l]) => (
              <div key={l} className="bg-white/10 backdrop-blur rounded-lg px-5 py-3 min-w-[80px]">
                <div className="text-xl font-black">{v}</div>
                <div className="text-teal-200 mt-0.5">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Subcategory Pill Bar (With Dropdown Menu Popup) ─────────────── */}
      <div className="bg-white border-b border-gray-200 shadow-sm relative z-30">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none relative">
          {PART_SUBTYPES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSubtypeSelect(s.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 ${
                filters.subtype === s.id
                  ? 'bg-teal-700 text-white shadow-md shadow-teal-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-teal-50 hover:text-teal-700'
              }`}
            >
              <span>{s.icon}</span>
              <span>{s.label}</span>
              {s.id === 'ALL' && <span className="text-[10px] ml-0.5">{showCategoryDropdown ? '▲' : '▼'}</span>}
            </button>
          ))}
          <Link
            href="/computer-accessories?popup=true"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap bg-purple-100 text-purple-700 hover:bg-purple-200 transition-all flex-shrink-0 ml-auto"
          >
            <span>🎮</span>
            <span>Computer Accessories →</span>
          </Link>
        </div>

        {/* ── DROPDOWN MENU POPUP BELOW THE BAR ──────────────────────────── */}
        {showCategoryDropdown && (
          <div className="max-w-7xl mx-auto px-4 relative">
            <div className="absolute left-4 top-1 z-50 bg-white border-2 border-teal-600 rounded-2xl shadow-2xl p-5 w-full max-w-2xl animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xl">🖥️</span>
                  <h3 className="font-black text-sm text-teal-900 uppercase tracking-wide">Computer Parts Categories</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCategoryDropdown(false)}
                  className="text-xs font-bold text-gray-400 hover:text-teal-800 px-2 py-1"
                >
                  ✕ Close Dropdown
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-80 overflow-y-auto">
                {PART_SUBTYPES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      set('subtype', cat.id);
                      setShowCategoryDropdown(false);
                    }}
                    className={`flex items-center space-x-2.5 p-2.5 rounded-xl border text-left transition-all ${
                      filters.subtype === cat.id
                        ? 'border-teal-600 bg-teal-50 text-teal-900 font-bold'
                        : 'border-gray-100 hover:border-teal-300 hover:bg-teal-50/50 text-gray-700'
                    }`}
                  >
                    <span className="text-2xl">{cat.icon}</span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold truncate">{cat.label}</div>
                      <div className="text-[10px] text-gray-400 font-semibold">{cat.count} listings</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <main className="max-w-7xl mx-auto px-4 py-6 w-full flex-1">
        {/* Breadcrumb */}
        <nav className="text-xs text-gray-500 font-medium mb-4 flex items-center gap-2">
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <span className="font-bold text-teal-700">Computer Parts</span>
          {filters.subtype !== 'ALL' && (
            <>
              <span>/</span>
              <span className="font-bold text-teal-700">{activeSub.label}</span>
            </>
          )}
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* ══ LEFT SIDEBAR ═══════════════════════════════════════════════ */}
          <aside className="lg:col-span-3">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 space-y-5 sticky top-4 max-h-[calc(100vh-120px)] overflow-y-auto">

              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h3 className="text-sm font-black text-teal-900 uppercase tracking-wider">🛠️ Filters</h3>
                <button type="button" onClick={resetAll} className="text-xs font-bold text-teal-500 hover:underline">
                  Clear All
                </button>
              </div>

              {/* Category list */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider">COMPONENT TYPE</h4>
                  <button
                    type="button"
                    onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                    className="text-[10px] font-bold text-teal-600 hover:underline"
                  >
                    Dropdown Menu ▾
                  </button>
                </div>
                <ul className="space-y-0.5">
                  {PART_SUBTYPES.map((s) => (
                    <li
                      key={s.id}
                      onClick={() => handleSubtypeSelect(s.id)}
                      className={`flex items-center gap-2 px-2 py-1.5 rounded-lg cursor-pointer text-xs font-semibold transition-colors ${
                        filters.subtype === s.id
                          ? 'bg-teal-700 text-white font-bold'
                          : 'text-gray-600 hover:bg-teal-50 hover:text-teal-700'
                      }`}
                    >
                      <span>{s.icon}</span>
                      <span className="truncate">{s.label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price Range */}
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider">PRICE RANGE (₹)</h4>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block mb-0.5">MIN</span>
                    <input type="number" value={filters.minPrice} onChange={(e) => set('minPrice', Number(e.target.value))}
                      className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-xs font-bold text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-400" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block mb-0.5">MAX</span>
                    <input type="number" value={filters.maxPrice} onChange={(e) => set('maxPrice', Number(e.target.value))}
                      className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-xs font-bold text-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-400" />
                  </div>
                </div>
              </div>

              {/* Brand */}
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider">BRAND</h4>
                <div className="flex flex-wrap gap-1.5">
                  {BRANDS.map((b) => (
                    <Chip key={b} label={b} active={filters.brand === b} onClick={() => set('brand', b)} />
                  ))}
                </div>
              </div>

              {/* Dynamic spec filters */}
              {renderSpecFilters()}

              {/* Condition */}
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider">CONDITION</h4>
                <div className="flex flex-wrap gap-1.5">
                  {['All', 'New', 'Used', 'Open Box', 'Refurbished'].map((c) => (
                    <Chip key={c} label={c} active={filters.condition === c} onClick={() => set('condition', c)} />
                  ))}
                </div>
              </div>

              {/* Verification */}
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <h4 className="text-[11px] font-black text-teal-800 uppercase tracking-wider">VERIFICATION & PROOF</h4>
                <label className="flex items-center gap-2 text-xs font-medium text-gray-700 cursor-pointer hover:text-teal-700">
                  <input type="checkbox" checked={filters.hasInvoice} onChange={() => set('hasInvoice', !filters.hasInvoice)} className="accent-teal-600 rounded" />
                  <span>✓ Has Original GST Invoice</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-medium text-gray-700 cursor-pointer hover:text-teal-700">
                  <input type="checkbox" checked={filters.hasBox} onChange={() => set('hasBox', !filters.hasBox)} className="accent-teal-600 rounded" />
                  <span>✓ Has Original Brand Box</span>
                </label>
              </div>
            </div>
          </aside>

          {/* ══ MAIN CONTENT ═══════════════════════════════════════════════ */}
          <section className="lg:col-span-9 space-y-4">
            {/* Results Header */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
              <div>
                <h2 className="text-lg font-black text-teal-900 flex items-center gap-2">
                  <span>{activeSub.icon}</span>
                  <span>{activeSub.label} in India</span>
                </h2>
                <p className="text-xs text-gray-500 font-medium">
                  Showing <span className="font-bold text-teal-700">{filtered.length}</span> component listings
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                  className="px-3 py-1.5 bg-teal-50 border border-teal-200 text-teal-800 font-bold rounded-lg hover:bg-teal-100 transition-colors flex items-center gap-1.5"
                >
                  <span>🖥️ Category Selector ▾</span>
                </button>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  {(['grid', 'list'] as const).map((mode) => (
                    <button key={mode} type="button" onClick={() => setViewMode(mode)}
                      className={`p-1.5 ${viewMode === mode ? 'bg-teal-700 text-white' : 'bg-white text-teal-700'}`}
                      title={mode === 'grid' ? 'Grid View' : 'List View'}
                    >
                      {mode === 'grid' ? (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 10h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 16h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4z" /></svg>
                      ) : (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" /></svg>
                      )}
                    </button>
                  ))}
                </div>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="border border-gray-200 rounded-lg px-3 py-1 font-bold text-teal-900 bg-white text-xs focus:outline-none">
                  <option value="date">Date Published</option>
                  <option value="priceAsc">Price: Low → High</option>
                  <option value="priceDesc">Price: High → Low</option>
                </select>
              </div>
            </div>

            {/* Listings */}
            {filtered.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-xl p-14 text-center space-y-3 shadow-sm">
                <div className="text-5xl">🖥️</div>
                <h3 className="text-base font-bold text-teal-900">No matching component listings</h3>
                <p className="text-xs text-gray-500">Try adjusting or clearing your filters.</p>
                <button type="button" onClick={resetAll}
                  className="px-5 py-2 bg-teal-700 text-white font-bold rounded-lg text-xs hover:bg-teal-800 transition-colors">
                  Reset All Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {filtered.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => router.push(`/item/${item.id}`)}
                    className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200 group cursor-pointer"
                  >
                    <div className="relative overflow-hidden">
                      <img src={item.image} alt={item.title} className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300" />
                      <button type="button" onClick={(e) => toggleFav(item.id, e)}
                        className="absolute top-2.5 right-2.5 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow hover:scale-110 transition-transform"
                        aria-label="Toggle Favourite">{item.isFavorite ? '❤️' : '🤍'}</button>
                      <span className={`absolute top-2.5 left-2.5 text-[10px] font-black px-2 py-0.5 rounded-full ${condBadge(item.condition)}`}>{item.condition}</span>
                    </div>
                    <div className="p-3.5 space-y-2">
                      <div className="text-xl font-black text-teal-800">₹ {item.price.toLocaleString('en-IN')}</div>
                      <h3 className="text-xs font-bold text-gray-800 line-clamp-2 group-hover:text-teal-700 leading-snug">{item.title}</h3>
                      <p className="text-[11px] text-gray-500 line-clamp-1">{item.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {Object.values(item.specs).slice(0, 3).map((v, i) => (
                          <span key={i} className="text-[10px] bg-teal-50 text-teal-700 font-semibold px-1.5 py-0.5 rounded-md">{v}</span>
                        ))}
                      </div>
                      <div className="flex items-center gap-3 pt-0.5">
                        {item.hasInvoice && <span className="text-[10px] text-green-600 font-bold">✓ Invoice</span>}
                        {item.hasBox && <span className="text-[10px] text-blue-600 font-bold">✓ Original Box</span>}
                      </div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase">📍 {item.location} &bull; {item.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => router.push(`/item/${item.id}`)}
                    className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all flex items-center gap-4 group cursor-pointer"
                  >
                    <img src={item.image} alt={item.title} className="w-28 h-20 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-xl font-black text-teal-800">₹ {item.price.toLocaleString('en-IN')}</div>
                          <h3 className="text-xs font-bold text-gray-800 group-hover:text-teal-700 line-clamp-1 mt-0.5">{item.title}</h3>
                        </div>
                        <button type="button" onClick={(e) => toggleFav(item.id, e)} className="text-lg flex-shrink-0">{item.isFavorite ? '❤️' : '🤍'}</button>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {Object.values(item.specs).slice(0, 4).map((v, i) => (
                          <span key={i} className="text-[10px] bg-teal-50 text-teal-700 font-semibold px-1.5 py-0.5 rounded-md">{v}</span>
                        ))}
                        <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-md ${condBadge(item.condition)}`}>{item.condition}</span>
                      </div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase mt-1.5 flex items-center gap-3">
                        <span>📍 {item.location}</span><span>{item.date}</span>
                        {item.hasInvoice && <span className="text-green-600">✓ Invoice</span>}
                        {item.hasBox && <span className="text-blue-600">✓ Box</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Dual CTA Banners */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-teal-700 to-emerald-700 rounded-xl p-5 text-white shadow-lg">
                <h3 className="font-black text-base">Sell Your Components?</h3>
                <p className="text-sm text-teal-200 mt-0.5">Post a free hardware ad now.</p>
                <button type="button" onClick={() => router.push('/post')}
                  className="mt-3 bg-white text-teal-800 font-black px-5 py-2 rounded-lg text-xs hover:bg-teal-50 transition-colors">
                  + Post Hardware Ad
                </button>
              </div>
              <div className="bg-gradient-to-r from-purple-700 to-indigo-700 rounded-xl p-5 text-white shadow-lg">
                <h3 className="font-black text-base">Looking for Accessories?</h3>
                <p className="text-sm text-purple-200 mt-0.5">Keyboards, mice, headsets &amp; more.</p>
                <button type="button" onClick={() => router.push('/computer-accessories?popup=true')}
                  className="mt-3 bg-white text-purple-800 font-black px-5 py-2 rounded-lg text-xs hover:bg-purple-50 transition-colors">
                  Browse Accessories →
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      <OlxFooter />
    </div>
  );
}

export default function ComputerPartsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin text-4xl">🖥️</div>
      </div>
    }>
      <PartsContent />
    </Suspense>
  );
}
