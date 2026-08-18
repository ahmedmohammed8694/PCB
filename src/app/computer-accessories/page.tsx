'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { OlxHeader } from '@/components/olx/OlxHeader';
import { OlxCategoryRibbon } from '@/components/olx/OlxCategoryRibbon';
import { OlxFooter } from '@/components/olx/OlxFooter';

// ─── Types ────────────────────────────────────────────────────────────────────
interface PeriphItem {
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

// ─── Subcategory Definitions ──────────────────────────────────────────────────
const PERIPH_SUBTYPES = [
  { id: 'ALL',          icon: '🎮', label: 'All Computer Accessories', count: '11,400+', desc: 'Browse all gaming peripherals & computer accessories' },
  { id: 'keyboard',     icon: '⌨️', label: 'Keyboards', count: '3,100', desc: 'Mechanical (Red, Blue, Brown switches), Hall Effect & Wireless' },
  { id: 'mouse',        icon: '🖱️', label: 'Mice', count: '2,850', desc: 'Ultra-lightweight wireless gaming mice & ergonomic mice' },
  { id: 'headset',      icon: '🎧', label: 'Headsets & Headphones', count: '2,400', desc: '7.1 Surround wireless gaming headsets & IEMs' },
  { id: 'mousepad',     icon: '🖲️', label: 'Mousepads & Desk Mats', count: '1,200', desc: 'XXL Desk mats, Control/Speed cloth pads & Glass pads' },
  { id: 'microphone',   icon: '🎙️', label: 'Microphones', count: '950', desc: 'USB Condenser & XLR Dynamic microphones for streaming' },
  { id: 'webcam',       icon: '📷', label: 'Webcams', count: '820', desc: '4K Ultra HD & 1080p 60fps webcams with HDR' },
  { id: 'controller',   icon: '🎮', label: 'Controllers & Gamepads', count: '1,450', desc: 'DualSense Edge, Xbox Wireless & Pro gamepads for PC' },
  { id: 'joystick',     icon: '🕹️', label: 'Joystick / HOTAS / Wheel', count: '380', desc: 'Flight sticks, HOTAS & Thrustmaster racing wheels' },
  { id: 'capture',      icon: '📡', label: 'Capture Cards', count: '290', desc: 'Elgato HD60X & AverMedia 4K HDR capture cards' },
  { id: 'speaker',      icon: '🔊', label: 'Speakers & Soundbars', count: '640', desc: 'Desktop 2.0/2.1 speakers & Bluetooth soundbars' },
  { id: 'rgb',          icon: '💡', label: 'RGB Lighting', count: '510', desc: 'ARGB light strips, screenbars & ambient lighting' },
  { id: 'chair',        icon: '🪑', label: 'Gaming Chairs', count: '780', desc: 'Ergonomic mesh & leather gaming chairs' },
  { id: 'monitor_arm',  icon: '🖥️', label: 'Monitor Arms & Stands', count: '430', desc: 'Single & dual gas-spring heavy-duty monitor arms' },
  { id: 'bag',          icon: '💼', label: 'Laptop Bags & Sleeves', count: '890', desc: 'Waterproof gaming laptop backpacks & sleeves' },
  { id: 'usb_hub',      icon: '🔌', label: 'USB Hubs & Docking Stations', count: '620', desc: 'Thunderbolt 4 & USB-C multi-port docking stations' },
  { id: 'printer',      icon: '🖨️', label: 'Printers & Scanners', count: '1,100', desc: 'Wireless inkjet, laser printers & flatbed scanners' },
];

const CAT_ID_MAP: Record<string, string> = {
  c_periph: 'ALL', ALL: 'ALL', all: 'ALL',
  keyboard: 'keyboard', mouse: 'mouse', headset: 'headset',
  mousepad: 'mousepad', microphone: 'microphone', webcam: 'webcam',
  controller: 'controller', joystick: 'joystick', capture: 'capture',
  speaker: 'speaker', rgb: 'rgb', chair: 'chair', monitor_arm: 'monitor_arm',
  bag: 'bag', usb_hub: 'usb_hub', printer: 'printer',
};

// ─── Sample Listings ──────────────────────────────────────────────────────────
const SAMPLE_ITEMS: PeriphItem[] = [
  {
    id: 'p1', title: 'Logitech G Pro X Superlight 2 Gaming Mouse', price: 8500,
    condition: 'New', brand: 'Logitech', subtype: 'mouse', location: 'Bangalore',
    date: '2 days ago', image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&q=80',
    specs: { dpi: '32000 DPI', sensor: 'HERO 25K', weight: '60g', connectivity: '2.4GHz Wireless' },
    hasInvoice: true, hasBox: true,
    description: 'Brand new sealed. Extremely lightweight esports mouse with longest battery life.',
  },
  {
    id: 'p2', title: 'Razer BlackWidow V4 Pro Mechanical Gaming Keyboard', price: 14999,
    condition: 'Used', brand: 'Razer', subtype: 'keyboard', location: 'Mumbai',
    date: '1 day ago', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80',
    specs: { switches: 'Razer Green Clicky', layout: '100% Full-Size', rgb: 'Chroma RGB Per-Key', keycaps: 'Doubleshot ABS' },
    hasInvoice: true, hasBox: true,
    description: '1 month old, immaculate condition. Includes wrist rest and macro dial.',
  },
  {
    id: 'p3', title: 'Corsair Virtuoso RGB Wireless SE Gaming Headset', price: 11000,
    condition: 'Open Box', brand: 'Corsair', subtype: 'headset', location: 'Delhi',
    date: '4 days ago', image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&q=80',
    specs: { drivers: '50mm Neodymium', audio: '7.1 Surround Sound', mic: 'Broadcast-Grade Omni', battery: '20 Hours' },
    hasInvoice: true, hasBox: true,
    description: 'Open box item, fully tested. Slipstream wireless tech + 3.5mm jack.',
  },
  {
    id: 'p4', title: 'SteelSeries QcK Heavy XXL Gaming Mousepad', price: 2200,
    condition: 'New', brand: 'SteelSeries', subtype: 'mousepad', location: 'Kolkata',
    date: '3 days ago', image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&q=80',
    specs: { size: '900 x 400 x 4mm (XXL)', surface: 'Micro-Woven Cloth', base: 'Extra Thick Rubber Base' },
    hasInvoice: true, hasBox: true,
    description: 'Sealed pack. Extra thick 4mm rubber base prevents slipping.',
  },
  {
    id: 'p5', title: 'Elgato Wave:3 Premium USB Condenser Microphone', price: 9800,
    condition: 'Used', brand: 'Elgato', subtype: 'microphone', location: 'Hyderabad',
    date: '5 days ago', image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&q=80',
    specs: { polar: 'Cardioid Pattern', sampleRate: '24-bit 96kHz', clipguard: 'Anti-Distortion Tech', connection: 'USB-C' },
    hasInvoice: true, hasBox: false,
    description: 'Great for streaming & podcasting. Includes Wave Link digital mixing software.',
  },
  {
    id: 'p6', title: 'Logitech Brio 4K Ultra HD Webcam with HDR', price: 12500,
    condition: 'New', brand: 'Logitech', subtype: 'webcam', location: 'Pune',
    date: '2 days ago', image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&q=80',
    specs: { res: '4K @ 30fps / 1080p @ 60fps', fov: '90° / 78° / 65° FOV', auth: 'Windows Hello Facial Recognition' },
    hasInvoice: true, hasBox: true,
    description: 'Unopened box. RightLight 3 HDR auto-adjusts light in low environments.',
  },
  {
    id: 'p7', title: 'Sony DualSense Edge Wireless Controller PS5/PC', price: 13900,
    condition: 'Used', brand: 'Sony', subtype: 'controller', location: 'Chennai',
    date: '1 week ago', image: 'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=400&q=80',
    specs: { paddles: '2 Remappable Back Buttons', triggers: 'Adjustable Triggers', caps: 'Replaceable Stick Caps' },
    hasInvoice: true, hasBox: true,
    description: 'Pro controller for PC and PS5. Comes with carrying case and all accessories.',
  },
  {
    id: 'p8', title: 'Thrustmaster T300 RS GT Edition Racing Wheel', price: 34000,
    condition: 'Used', brand: 'Thrustmaster', subtype: 'joystick', location: 'Ahmedabad',
    date: '3 days ago', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80',
    specs: { force: 'Dual-Belt Brushless Motor', pedals: '3-Pedal T3PA GT Set', rotation: '1080° Force Feedback' },
    hasInvoice: false, hasBox: true,
    description: 'Used for sim racing. Smooth force feedback, works seamlessly with PC.',
  },
  {
    id: 'p9', title: 'Elgato HD60 X External Capture Card 4K60 HDR10', price: 13500,
    condition: 'New', brand: 'Elgato', subtype: 'capture', location: 'Jaipur',
    date: '2 days ago', image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&q=80',
    specs: { passthrough: '4K60 HDR10 / 1440p120', record: '1080p60 HDR10', latency: 'Ultra-Low Latency' },
    hasInvoice: true, hasBox: true,
    description: 'Brand new, ideal for OBS, Twitch, YouTube streaming from PS5/Xbox/Switch/PC.',
  },
  {
    id: 'p10', title: 'Creative Pebble V3 2.0 USB-C Desktop Speakers', price: 2800,
    condition: 'New', brand: 'Creative', subtype: 'speaker', location: 'Surat',
    date: '1 day ago', image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&q=80',
    specs: { power: '16W Peak Power', conn: 'USB-C Audio + Bluetooth 5.0', drivers: '45° Elevated Drivers' },
    hasInvoice: true, hasBox: true,
    description: 'Compact minimalist pebble speakers with Bluetooth 5.0 & clear voice processing.',
  },
  {
    id: 'p11', title: 'Keychron K2 V2 Wireless Mechanical Keyboard (Gateron Brown)', price: 6200,
    condition: 'Used', brand: 'Keychron', subtype: 'keyboard', location: 'Bangalore',
    date: '4 days ago', image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80',
    specs: { switches: 'Gateron Brown Tactile', layout: '75% Compact', battery: '4000mAh Bluetooth/Type-C' },
    hasInvoice: true, hasBox: true,
    description: 'Mac and Windows compatible. Hot-swappable PCB with RGB backlight.',
  },
  {
    id: 'p12', title: 'HyperX QuadCast S RGB USB Condenser Mic', price: 10500,
    condition: 'Open Box', brand: 'HyperX', subtype: 'microphone', location: 'Mumbai',
    date: '2 days ago', image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&q=80',
    specs: { rgb: 'Customizable RGB Lighting', mount: 'Built-in Anti-Vibration Shock Mount', patterns: '4 Selectable Polar Patterns' },
    hasInvoice: true, hasBox: true,
    description: 'Open box unit. Tap-to-mute sensor with LED status indicator.',
  },
];

// ─── Filter State ─────────────────────────────────────────────────────────────
interface FilterState {
  subtype: string;
  brand: string;
  condition: string;
  minPrice: number;
  maxPrice: number;
  connectivity: string;
  rgb: string;
  kb_switch: string;
  kb_layout: string;
  mouse_dpi: string;
  hs_type: string;
  pad_size: string;
  pad_surf: string;
  mic_type: string;
  cam_res: string;
  ctrl_type: string;
  cap_type: string;
  hasInvoice: boolean;
  hasBox: boolean;
}

const DEFAULT_FILTER: FilterState = {
  subtype: 'ALL', brand: 'All', condition: 'All',
  minPrice: 0, maxPrice: 100000,
  connectivity: '', rgb: '',
  kb_switch: '', kb_layout: '',
  mouse_dpi: '', hs_type: '',
  pad_size: '', pad_surf: '',
  mic_type: '', cam_res: '',
  ctrl_type: '', cap_type: '',
  hasInvoice: false, hasBox: false,
};

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
        active
          ? 'bg-purple-700 text-white shadow-sm'
          : 'bg-gray-100 text-purple-800 hover:bg-purple-50'
      }`}
    >
      {label}
    </button>
  );
}

function AccessoriesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [items, setItems] = useState<PeriphItem[]>(SAMPLE_ITEMS);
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

  const activeSubtype = PERIPH_SUBTYPES.find((s) => s.id === filters.subtype) ?? PERIPH_SUBTYPES[0];

  const filtered = items
    .filter((item) => {
      if (filters.subtype !== 'ALL' && item.subtype !== filters.subtype) return false;
      if (filters.brand !== 'All' && item.brand.toLowerCase() !== filters.brand.toLowerCase()) return false;
      if (filters.condition !== 'All' && item.condition !== filters.condition) return false;
      if (item.price < filters.minPrice || item.price > filters.maxPrice) return false;
      const blob = `${item.title} ${item.description} ${Object.values(item.specs).join(' ')}`.toLowerCase();
      if (filters.connectivity && !blob.includes(filters.connectivity.toLowerCase())) return false;
      if (filters.rgb && !blob.includes(filters.rgb.toLowerCase())) return false;
      if (filters.kb_switch && !blob.includes(filters.kb_switch.toLowerCase())) return false;
      if (filters.kb_layout && !blob.includes(filters.kb_layout.toLowerCase())) return false;
      if (filters.mouse_dpi && !blob.includes(filters.mouse_dpi.toLowerCase())) return false;
      if (filters.hs_type && !blob.includes(filters.hs_type.toLowerCase())) return false;
      if (filters.pad_size && !blob.includes(filters.pad_size.toLowerCase())) return false;
      if (filters.pad_surf && !blob.includes(filters.pad_surf.toLowerCase())) return false;
      if (filters.mic_type && !blob.includes(filters.mic_type.toLowerCase())) return false;
      if (filters.cam_res && !blob.includes(filters.cam_res.toLowerCase())) return false;
      if (filters.ctrl_type && !blob.includes(filters.ctrl_type.toLowerCase())) return false;
      if (filters.cap_type && !blob.includes(filters.cap_type.toLowerCase())) return false;
      if (filters.hasInvoice && !item.hasInvoice) return false;
      if (filters.hasBox && !item.hasBox) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'priceAsc') return a.price - b.price;
      if (sortBy === 'priceDesc') return b.price - a.price;
      return 0;
    });

  const BRANDS = ['All', 'Logitech', 'Razer', 'Corsair', 'SteelSeries', 'HyperX', 'Keychron', 'Sony', 'Elgato', 'Thrustmaster', 'Creative', 'Glorious', 'Beyerdynamic', 'Sennheiser'];

  const condBadge = (c: string) => {
    const map: Record<string, string> = {
      New: 'bg-green-500 text-white',
      'Open Box': 'bg-blue-500 text-white',
      Refurbished: 'bg-orange-500 text-white',
      Used: 'bg-gray-700 text-white',
    };
    return map[c] ?? 'bg-gray-200 text-gray-700';
  };

  const renderSpecFilters = () => {
    const sub = filters.subtype;
    const sections: React.ReactNode[] = [];

    if (sub === 'ALL' || sub === 'keyboard') {
      sections.push(
        <div key="kb" className="border-t border-gray-100 pt-4 space-y-2">
          <h4 className="text-[11px] font-black text-purple-800 uppercase tracking-wider">⌨️ KEYBOARD SWITCHES</h4>
          <div className="flex flex-wrap gap-1.5">
            {['Mechanical Red (Linear)', 'Mechanical Blue (Clicky)', 'Mechanical Brown (Tactile)', 'Membrane / Rubber Dome', 'Optical Switches', 'Hall Effect (Magnetic)'].map((s) => (
              <Chip key={s} label={s} active={filters.kb_switch === s} onClick={() => toggle('kb_switch', s)} />
            ))}
          </div>
          <h4 className="text-[11px] font-black text-purple-800 uppercase tracking-wider mt-2">⌨️ KEYBOARD LAYOUT</h4>
          <div className="flex flex-wrap gap-1.5">
            {['100% Full-Size', '80% TKL (Tenkeyless)', '75% Compact', '65%', '60% Mini'].map((l) => (
              <Chip key={l} label={l} active={filters.kb_layout === l} onClick={() => toggle('kb_layout', l)} />
            ))}
          </div>
        </div>
      );
    }

    if (sub === 'ALL' || sub === 'mouse') {
      sections.push(
        <div key="mouse" className="border-t border-gray-100 pt-4 space-y-2">
          <h4 className="text-[11px] font-black text-purple-800 uppercase tracking-wider">🖱️ MOUSE SENSOR / DPI</h4>
          <div className="flex flex-wrap gap-1.5">
            {['30000+ DPI (Esports)', '25000+ DPI', '16000 DPI', 'Under 10000 DPI'].map((d) => (
              <Chip key={d} label={d} active={filters.mouse_dpi === d} onClick={() => toggle('mouse_dpi', d)} />
            ))}
          </div>
        </div>
      );
    }

    if (sub === 'ALL' || sub === 'headset') {
      sections.push(
        <div key="headset" className="border-t border-gray-100 pt-4 space-y-2">
          <h4 className="text-[11px] font-black text-purple-800 uppercase tracking-wider">🎧 HEADSET TYPE</h4>
          <div className="flex flex-wrap gap-1.5">
            {['Wireless 2.4GHz + BT', 'Wired 3.5mm / USB', 'In-Ear Monitors (IEMs)', 'Studio Audiophile Headphones', '7.1 Surround Sound'].map((h) => (
              <Chip key={h} label={h} active={filters.hs_type === h} onClick={() => toggle('hs_type', h)} />
            ))}
          </div>
        </div>
      );
    }

    if (sub === 'ALL' || sub === 'mousepad') {
      sections.push(
        <div key="mousepad" className="border-t border-gray-100 pt-4 space-y-2">
          <h4 className="text-[11px] font-black text-purple-800 uppercase tracking-wider">🖲️ MOUSEPAD SIZE</h4>
          <div className="flex flex-wrap gap-1.5">
            {['3XL / Desk Mat (1200x600)', 'XXL Extended (900x400)', 'XL (450x400)', 'Medium / Standard'].map((s) => (
              <Chip key={s} label={s} active={filters.pad_size === s} onClick={() => toggle('pad_size', s)} />
            ))}
          </div>
          <h4 className="text-[11px] font-black text-purple-800 uppercase tracking-wider mt-2">🖲️ SURFACE TYPE</h4>
          <div className="flex flex-wrap gap-1.5">
            {['Control (Textured Cloth)', 'Speed (Smooth Micro-weave)', 'Glass Pad', 'Hard Plastic'].map((s) => (
              <Chip key={s} label={s} active={filters.pad_surf === s} onClick={() => toggle('pad_surf', s)} />
            ))}
          </div>
        </div>
      );
    }

    if (sub === 'ALL' || sub === 'microphone') {
      sections.push(
        <div key="mic" className="border-t border-gray-100 pt-4 space-y-2">
          <h4 className="text-[11px] font-black text-purple-800 uppercase tracking-wider">🎙️ MICROPHONE TYPE</h4>
          <div className="flex flex-wrap gap-1.5">
            {['USB Condenser', 'XLR Dynamic', 'Lav / Lapel Mic', 'Mic Arm Bundle'].map((m) => (
              <Chip key={m} label={m} active={filters.mic_type === m} onClick={() => toggle('mic_type', m)} />
            ))}
          </div>
        </div>
      );
    }

    if (sub === 'ALL' || sub === 'webcam') {
      sections.push(
        <div key="cam" className="border-t border-gray-100 pt-4 space-y-2">
          <h4 className="text-[11px] font-black text-purple-800 uppercase tracking-wider">📷 WEBCAM RESOLUTION</h4>
          <div className="flex flex-wrap gap-1.5">
            {['4K Ultra HD', '1080p 60fps', '1080p 30fps', '720p HD'].map((c) => (
              <Chip key={c} label={c} active={filters.cam_res === c} onClick={() => toggle('cam_res', c)} />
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
      <div className="bg-gradient-to-r from-purple-900 via-purple-700 to-indigo-800 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-purple-300 text-xs font-bold uppercase tracking-widest mb-1">PCB Marketplace</p>
            <h1 className="text-3xl font-black tracking-tight">🎮 Computer Accessories</h1>
            <p className="text-purple-200 text-sm mt-1 max-w-lg">
              Keyboards, mice, headsets, controllers, microphones, webcams &amp; more — from verified sellers across India.
            </p>
          </div>
          <div className="flex gap-3 text-center text-xs flex-wrap">
            {[['11,400+', 'Listings'], ['16', 'Categories'], ['98%', 'Verified Sellers']].map(([v, l]) => (
              <div key={l} className="bg-white/10 backdrop-blur rounded-lg px-5 py-3 min-w-[80px]">
                <div className="text-xl font-black">{v}</div>
                <div className="text-purple-200 mt-0.5">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Subcategory Pill Bar (With Dropdown Menu Popup) ─────────────── */}
      <div className="bg-white border-b border-gray-200 shadow-sm relative z-30">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none relative">
          {PERIPH_SUBTYPES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSubtypeSelect(s.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 ${
                filters.subtype === s.id
                  ? 'bg-purple-700 text-white shadow-md shadow-purple-300'
                  : 'bg-gray-100 text-gray-700 hover:bg-purple-50 hover:text-purple-700'
              }`}
            >
              <span>{s.icon}</span>
              <span>{s.label}</span>
              {s.id === 'ALL' && <span className="text-[10px] ml-0.5">{showCategoryDropdown ? '▲' : '▼'}</span>}
            </button>
          ))}
          <Link
            href="/computer-parts?popup=true"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap bg-teal-100 text-teal-700 hover:bg-teal-200 transition-all flex-shrink-0 ml-auto"
          >
            <span>🖥️</span>
            <span>← Computer Parts</span>
          </Link>
        </div>

        {/* ── DROPDOWN MENU POPUP BELOW THE BAR ──────────────────────────── */}
        {showCategoryDropdown && (
          <div className="max-w-7xl mx-auto px-4 relative">
            <div className="absolute left-4 top-1 z-50 bg-white border-2 border-purple-600 rounded-2xl shadow-2xl p-5 w-full max-w-3xl animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xl">🎮</span>
                  <h3 className="font-black text-sm text-purple-900 uppercase tracking-wide">Computer Accessories Categories</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCategoryDropdown(false)}
                  className="text-xs font-bold text-gray-400 hover:text-purple-800 px-2 py-1"
                >
                  ✕ Close Dropdown
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-80 overflow-y-auto">
                {PERIPH_SUBTYPES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      set('subtype', cat.id);
                      setShowCategoryDropdown(false);
                    }}
                    className={`flex items-center space-x-2.5 p-2.5 rounded-xl border text-left transition-all ${
                      filters.subtype === cat.id
                        ? 'border-purple-600 bg-purple-50 text-purple-900 font-bold'
                        : 'border-gray-100 hover:border-purple-300 hover:bg-purple-50/50 text-gray-700'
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
          <Link href="/computer-parts" className="hover:underline">Computer Parts</Link>
          <span>/</span>
          <span className="font-bold text-purple-700">Computer Accessories</span>
          {filters.subtype !== 'ALL' && (
            <>
              <span>/</span>
              <span className="font-bold text-purple-700">{activeSubtype.label}</span>
            </>
          )}
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* ══ LEFT SIDEBAR ═══════════════════════════════════════════════ */}
          <aside className="lg:col-span-3">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 space-y-5 sticky top-4 max-h-[calc(100vh-120px)] overflow-y-auto">

              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h3 className="text-sm font-black text-purple-900 uppercase tracking-wider">🛠️ Filters</h3>
                <button type="button" onClick={resetAll} className="text-xs font-bold text-purple-500 hover:underline">
                  Clear All
                </button>
              </div>

              {/* Category list */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-[11px] font-black text-purple-800 uppercase tracking-wider">ACCESSORY TYPE</h4>
                  <button
                    type="button"
                    onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                    className="text-[10px] font-bold text-purple-600 hover:underline"
                  >
                    Dropdown Menu ▾
                  </button>
                </div>
                <ul className="space-y-0.5">
                  {PERIPH_SUBTYPES.map((s) => (
                    <li
                      key={s.id}
                      onClick={() => handleSubtypeSelect(s.id)}
                      className={`flex items-center gap-2 px-2 py-1.5 rounded-lg cursor-pointer text-xs font-semibold transition-colors ${
                        filters.subtype === s.id
                          ? 'bg-purple-700 text-white font-bold'
                          : 'text-gray-600 hover:bg-purple-50 hover:text-purple-700'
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
                <h4 className="text-[11px] font-black text-purple-800 uppercase tracking-wider">PRICE RANGE (₹)</h4>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block mb-0.5">MIN</span>
                    <input type="number" value={filters.minPrice} onChange={(e) => set('minPrice', Number(e.target.value))}
                      className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-xs font-bold text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-400" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 font-bold block mb-0.5">MAX</span>
                    <input type="number" value={filters.maxPrice} onChange={(e) => set('maxPrice', Number(e.target.value))}
                      className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-xs font-bold text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-400" />
                  </div>
                </div>
              </div>

              {/* Brand */}
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <h4 className="text-[11px] font-black text-purple-800 uppercase tracking-wider">BRAND</h4>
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
                <h4 className="text-[11px] font-black text-purple-800 uppercase tracking-wider">CONDITION</h4>
                <div className="flex flex-wrap gap-1.5">
                  {['All', 'New', 'Used', 'Open Box', 'Refurbished'].map((c) => (
                    <Chip key={c} label={c} active={filters.condition === c} onClick={() => set('condition', c)} />
                  ))}
                </div>
              </div>

              {/* Verification */}
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <h4 className="text-[11px] font-black text-purple-800 uppercase tracking-wider">VERIFICATION & PROOF</h4>
                <Chip label="✓ Has Original GST Invoice" active={filters.hasInvoice} onClick={() => set('hasInvoice', !filters.hasInvoice)} />
                <Chip label="✓ Has Original Brand Box" active={filters.hasBox} onClick={() => set('hasBox', !filters.hasBox)} />
              </div>
            </div>
          </aside>

          {/* ══ MAIN CONTENT ═══════════════════════════════════════════════ */}
          <section className="lg:col-span-9 space-y-4">
            {/* Results Header */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
              <div>
                <h2 className="text-lg font-black text-purple-900 flex items-center gap-2">
                  <span>{activeSubtype.icon}</span>
                  <span>{activeSubtype.label} in India</span>
                </h2>
                <p className="text-xs text-gray-500 font-medium">
                  Showing <span className="font-bold text-purple-700">{filtered.length}</span> accessory listings
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                  className="px-3 py-1.5 bg-purple-50 border border-purple-200 text-purple-800 font-bold rounded-lg hover:bg-purple-100 transition-colors flex items-center gap-1.5"
                >
                  <span>🎮 Category Selector ▾</span>
                </button>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  {(['grid', 'list'] as const).map((mode) => (
                    <button key={mode} type="button" onClick={() => setViewMode(mode)}
                      className={`p-1.5 ${viewMode === mode ? 'bg-purple-700 text-white' : 'bg-white text-purple-700'}`}
                      title={mode === 'grid' ? 'Grid View' : 'List View'}
                    >
                      {mode === 'grid' ? (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 10h4v4H4zm6 0h4v4h-4zM4 16h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4z" /></svg>
                      ) : (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" /></svg>
                      )}
                    </button>
                  ))}
                </div>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="border border-gray-200 rounded-lg px-3 py-1 font-bold text-purple-900 bg-white text-xs focus:outline-none">
                  <option value="date">Date Published</option>
                  <option value="priceAsc">Price: Low → High</option>
                  <option value="priceDesc">Price: High → Low</option>
                </select>
              </div>
            </div>

            {/* Listings */}
            {filtered.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-xl p-14 text-center space-y-3 shadow-sm">
                <div className="text-5xl">🎮</div>
                <h3 className="text-base font-bold text-purple-900">No matching accessory listings</h3>
                <p className="text-xs text-gray-500">Try adjusting or clearing your filters.</p>
                <button type="button" onClick={resetAll}
                  className="px-5 py-2 bg-purple-700 text-white font-bold rounded-lg text-xs hover:bg-purple-800 transition-colors">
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
                      <div className="text-xl font-black text-purple-800">₹ {item.price.toLocaleString('en-IN')}</div>
                      <h3 className="text-xs font-bold text-gray-800 line-clamp-2 group-hover:text-purple-700 leading-snug">{item.title}</h3>
                      <p className="text-[11px] text-gray-500 line-clamp-1">{item.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {Object.values(item.specs).slice(0, 3).map((v, i) => (
                          <span key={i} className="text-[10px] bg-purple-50 text-purple-700 font-semibold px-1.5 py-0.5 rounded-md">{v}</span>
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
                          <div className="text-xl font-black text-purple-800">₹ {item.price.toLocaleString('en-IN')}</div>
                          <h3 className="text-xs font-bold text-gray-800 group-hover:text-purple-700 line-clamp-1 mt-0.5">{item.title}</h3>
                        </div>
                        <button type="button" onClick={(e) => toggleFav(item.id, e)} className="text-lg flex-shrink-0">{item.isFavorite ? '❤️' : '🤍'}</button>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {Object.values(item.specs).slice(0, 4).map((v, i) => (
                          <span key={i} className="text-[10px] bg-purple-50 text-purple-700 font-semibold px-1.5 py-0.5 rounded-md">{v}</span>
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

            {/* CTA Banner */}
            <div className="bg-gradient-to-r from-purple-800 to-indigo-800 rounded-xl p-5 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-black text-base">Got a peripheral or accessory to sell?</h3>
                <p className="text-sm text-purple-200">Post your ad on PCB for free and reach thousands of PC enthusiasts across India.</p>
              </div>
              <button type="button" onClick={() => router.push('/post')}
                className="bg-white text-purple-900 font-black px-6 py-2.5 rounded-lg text-xs hover:bg-purple-50 transition-colors flex-shrink-0">
                + Post Hardware Ad
              </button>
            </div>
          </section>
        </div>
      </main>

      <OlxFooter />
    </div>
  );
}

export default function ComputerAccessoriesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin text-4xl">🎮</div>
      </div>
    }>
      <AccessoriesContent />
    </Suspense>
  );
}
