export interface OlxItem {
  id: string;
  title: string;
  price: number;
  location: string;
  city: string;
  state: string;
  date: string;
  category: string;
  subcategory: string;
  brand: string;
  condition: 'New' | 'Used' | 'Refurbished' | 'Open Box';
  images: string[];
  featured?: boolean;
  isFavorite?: boolean;
  specs: Record<string, string>;
  description: string;
  seller: {
    id: string;
    name: string;
    avatar: string;
    memberSince: string;
    verified: boolean;
    phone: string;
    rating: number;
  };
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isOffer?: boolean;
  offerAmount?: number;
  offerStatus?: 'pending' | 'accepted' | 'rejected';
}

export interface ChatThread {
  id: string;
  itemId: string;
  itemTitle: string;
  itemPrice: number;
  itemImage: string;
  otherUser: {
    id: string;
    name: string;
    avatar: string;
    isOnline: boolean;
    role: 'Seller' | 'Buyer';
  };
  unreadCount: number;
  lastMessage: string;
  lastMessageTime: string;
  messages: ChatMessage[];
}

export const INITIAL_USER = {
  id: 'user_101',
  name: 'Mohammed Ahmed',
  email: 'mohammed.ahmed@example.com',
  phone: '+91 98765 43210',
  location: 'Connaught Place, New Delhi',
  memberSince: 'January 2023',
  verified: true,
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  about: 'Tech enthusiast, buying and selling upgraded PC components, laptops, and peripherals in NCR.',
  followers: 24,
  following: 12,
};

export const OLX_CATEGORIES = [
  { id: 'c1505', name: 'Computers & Laptops', icon: '💻', count: '14,250' },
  { id: 'c_proc', name: 'Processors (CPUs)', icon: '⚙️', count: '8,420' },
  { id: 'c_mb', name: 'Motherboards', icon: '🔌', count: '6,150' },
  { id: 'c_gpu', name: 'Graphics Cards (GPUs)', icon: '🖥️', count: '9,800' },
  { id: 'c_ram', name: 'RAM (Memory)', icon: '💾', count: '5,300' },
  { id: 'c_storage', name: 'Storage (SSDs & HDDs)', icon: '💿', count: '7,900' },
  { id: 'c_psu', name: 'SMPS (Power Supplies)', icon: '⚡', count: '4,600' },
  { id: 'c_case', name: 'Cabinets (PC Cases)', icon: '🏗️', count: '3,850' },
  { id: 'c_cooler', name: 'CPU Coolers & AIOs', icon: '❄️', count: '4,100' },
  { id: 'c_custom', name: 'Custom Cooling (DIY)', icon: '🌊', count: '1,250' },
  { id: 'c_monitor', name: 'Gaming Monitors', icon: '🖥️', count: '5,600' },
  { id: 'c_periph', name: 'Peripherals & Accessories', icon: '⌨️', count: '11,400' },
];

export const SUBCATEGORIES_COMPUTERS = [
  'Laptops',
  'Desktop Computers',
  'Computer Accessories',
  'Monitors',
  'Printers & Scanners',
  'Hard Disks & Storage',
  'Graphics Cards & PC Components',
  'Networking & Routers',
];

export const HARDWARE_SUBCATEGORIES_MAP: Record<string, string[]> = {
  c_proc: [
    'AMD Ryzen Desktop Processors (AM5 / AM4)',
    'AMD Ryzen Threadripper Processors',
    'Intel Core Processors (14th/13th/12th Gen)',
    'Intel Core Ultra Processors',
    'Server & Workstation Processors (EPYC / Xeon)',
    'Thermal Paste & CPU Accessories',
  ],
  c_mb: [
    'AMD AM5 Motherboards (X670E / B650 / A620)',
    'AMD AM4 Motherboards (X570 / B550 / A520)',
    'Intel LGA1700 Motherboards (Z790 / B760 / H610)',
    'Intel LGA1851 & LGA1200 Motherboards',
    'Mini-ITX / Small Form Factor Motherboards',
    'Workstation & Server Motherboards',
  ],
  c_gpu: [
    'NVIDIA GeForce RTX 40 Series (4090 / 4080 / 4070 / 4060)',
    'NVIDIA GeForce RTX 30 & GTX Series',
    'AMD Radeon RX 7000 Series (7900 XTX / 7800 XT / 7700 XT)',
    'AMD Radeon RX 6000 Series',
    'Professional / Workstation GPUs (NVIDIA RTX Ada / Quadro)',
    'GPU Riser Cables & Vertical Mounts',
  ],
  c_ram: [
    'Desktop DDR5 Gaming RAM Kits',
    'Desktop DDR4 Gaming RAM Kits',
    'Laptop DDR5 / DDR4 SODIMM RAM',
    'Workstation / Server ECC Memory',
    'RGB & High-Speed Performance Memory (6000MHz+)',
  ],
  c_storage: [
    'M.2 NVMe PCIe Gen4 / Gen5 SSDs',
    'M.2 NVMe PCIe Gen3 SSDs',
    '2.5" SATA III Internal SSDs',
    '3.5" Desktop Internal HDDs',
    'External Portable SSDs & Hard Drives',
    'NAS & Surveillance Hard Disks',
  ],
  c_psu: [
    'ATX 3.0 / PCIe 5.0 Power Supplies (12VHPWR Native)',
    '80+ Gold & Platinum Power Supplies (750W - 1200W+)',
    '80+ Bronze Power Supplies (500W - 650W)',
    'SFX / Small Form Factor PSUs',
    'Custom Sleeved PSU Cable Extensions',
  ],
  c_case: [
    'ATX Mid Tower Gaming Cabinets',
    'Full Tower / E-ATX Showcase Cabinets',
    'Micro-ATX Compact Cabinets',
    'Mini-ITX / Small Form Factor (SFF) Cases',
    'Dual-Chamber / Aquarium Glass Cabinets',
  ],
  c_cooler: [
    '360mm / 420mm AIO Liquid Coolers',
    '240mm / 280mm AIO Liquid Coolers',
    'Dual-Tower Air Coolers (120mm / 140mm)',
    'Single-Tower & Low-Profile Air Coolers',
    'Cabinet Case Fans (120mm / 140mm ARGB Kits)',
  ],
  c_custom: [
    'CPU Water Blocks',
    'GPU Water Blocks',
    'Pump & Reservoir Combos',
    'Custom Copper Radiators',
    'Hardline & Softline Tubing & Fittings',
    'Premixed Coolants & Distro Plates',
  ],
  c_monitor: [
    '4K UHD High Refresh Rate Monitors (144Hz+)',
    '2K QHD Gaming Monitors (165Hz / 180Hz / 240Hz)',
    '1080p FHD eSports Monitors (240Hz / 360Hz)',
    'Ultrawide & Curved Gaming Displays (34" / 49")',
    'OLED & QD-OLED Premium Gaming Monitors',
  ],
  c_periph: [
    'Mechanical Gaming Keyboards',
    'Precision Wireless & Wired Gaming Mice',
    'Gaming Headsets & Audiophile Headphones',
    'Mousepads & Desk Mats (XL Speed/Control)',
    'Streaming Gear (Microphones, Webcams, Capture Cards)',
    'Gaming Chairs & Ergonomic Desk Accessories',
  ],
  c1505: [
    'Custom Gaming Desktop PCs',
    'High-Performance Workstation Towers',
    'Gaming Laptops (RTX 40 Series / AMD Advantage)',
    'Thin & Light Ultrabooks (MacBook Air / XPS / Zenbook)',
    'Business & Office Laptops',
    'All-in-One (AIO) Desktop PCs',
  ],
};

export const INDIAN_LOCATIONS = [
  { name: 'India (All)', isHeader: true },
  { name: 'Delhi', cities: ['Connaught Place', 'Dwarka', 'South Extension', 'Rohini', 'Janakpuri'] },
  { name: 'Maharashtra', cities: ['Mumbai', 'Pune', 'Nagpur', 'Thane', 'Navi Mumbai'] },
  { name: 'Karnataka', cities: ['Bengaluru', 'Mysuru', 'Hubballi', 'Mangaluru'] },
  { name: 'Telangana', cities: ['Hyderabad', 'Secunderabad', 'Warangal'] },
  { name: 'Tamil Nadu', cities: ['Chennai', 'Coimbatore', 'Madurai', 'Salem'] },
  { name: 'Haryana', cities: ['Gurugram', 'Faridabad', 'Panipat', 'Ambala'] },
  { name: 'Uttar Pradesh', cities: ['Noida', 'Lucknow', 'Kanpur', 'Ghaziabad'] },
];

export const INITIAL_ITEMS: OlxItem[] = [
  {
    id: 'item_1',
    title: 'Apple MacBook Pro M2 Max (16-inch, 32GB RAM, 1TB SSD) Space Grey',
    price: 185000,
    location: 'Connaught Place, New Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    date: 'TODAY',
    category: 'Computers & Laptops',
    subcategory: 'Laptops',
    brand: 'Apple',
    condition: 'Used',
    featured: true,
    isFavorite: true,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1000&q=80',
    ],
    specs: {
      'Brand': 'Apple',
      'Model': 'MacBook Pro 16" M2 Max',
      'Processor': 'Apple M2 Max 12-Core',
      'RAM': '32 GB Unified Memory',
      'Storage': '1 TB NVMe SSD',
      'Screen Size': '16.2 inch Liquid Retina XDR',
      'Condition': 'Like New (Mint)',
      'Battery Health': '96% Cycle count 42',
      'Warranty': 'AppleCare+ valid till Dec 2026',
    },
    description: `Selling my pristine Apple MacBook Pro 16-inch M2 Max in Space Grey.
- 32GB Unified Memory, 1TB SSD.
- Includes original 140W USB-C Power Adapter and MagSafe 3 braided cable.
- Zero scratches, always used with screen protector and protective sleeve.
- Box and GST bill available.
- Face-to-face deal preferred in Connaught Place or South Extension, Delhi.`,
    seller: {
      id: 'seller_1',
      name: 'Rohan Sharma',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      memberSince: 'March 2021',
      verified: true,
      phone: '+91 98112 34567',
      rating: 4.9,
    },
  },
  {
    id: 'item_2',
    title: 'Custom Water-Cooled Gaming PC - RTX 4080 16GB, i9-13900K, 64GB DDR5',
    price: 210000,
    location: 'Indiranagar, Bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    date: 'YESTERDAY',
    category: 'Computers & Laptops',
    subcategory: 'Desktop Computers',
    brand: 'Custom PC',
    condition: 'Used',
    featured: true,
    isFavorite: false,
    images: [
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1000&q=80',
    ],
    specs: {
      'GPU': 'NVIDIA GeForce RTX 4080 16GB OC',
      'CPU': 'Intel Core i9-13900K 24-Core',
      'RAM': '64GB Corsair Vengeance DDR5 6000MHz',
      'Motherboard': 'ASUS ROG Strix Z790-F Gaming WiFi',
      'Storage': '2TB Samsung 990 Pro Gen4 SSD',
      'PSU': 'Corsair RM1000x 1000W 80+ Gold',
      'Case': 'Lian Li O11 Dynamic EVO White',
    },
    description: `High-end Beast Gaming Rig for sale! Runs 4K Ultra gaming at 140+ FPS easily.
- Comes with EKWB custom AIO CPU liquid cooler.
- All original boxes and component bills included with remaining 2 years brand warranty.
- Reason for selling: Moving abroad for studies.`,
    seller: {
      id: 'seller_2',
      name: 'Aditya Varma',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      memberSince: 'August 2020',
      verified: true,
      phone: '+91 99800 88776',
      rating: 5.0,
    },
  },
  {
    id: 'item_3',
    title: 'Dell XPS 15 9530 OLED (i7 13th Gen, 32GB RAM, 1TB SSD, RTX 4060)',
    price: 135000,
    location: 'Bandra West, Mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    date: '3 DAYS AGO',
    category: 'Computers & Laptops',
    subcategory: 'Laptops',
    brand: 'Dell',
    condition: 'Open Box',
    featured: false,
    isFavorite: true,
    images: [
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1000&q=80',
    ],
    specs: {
      'Brand': 'Dell',
      'Model': 'XPS 15 9530',
      'Display': '15.6" 3.5K OLED Touchscreen',
      'Processor': 'Intel Core i7-13700H',
      'RAM': '32GB DDR5',
      'Graphics': 'NVIDIA RTX 4060 8GB',
      'Storage': '1TB NVMe PCIe 4.0 SSD',
    },
    description: `Dell XPS 15 open box unit imported from US. Immaculate 3.5K OLED touchscreen display.
Great for video editing, coding, and graphic design.
Backlit keyboard, CNC Aluminum chassis, carbon fiber palm rest.`,
    seller: {
      id: 'seller_3',
      name: 'Priya Nair',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      memberSince: 'November 2022',
      verified: true,
      phone: '+91 98201 12233',
      rating: 4.8,
    },
  },
  {
    id: 'item_4',
    title: 'ASUS ROG Swift PG279QM 27-inch 240Hz 1ms QHD Gaming Monitor',
    price: 34999,
    location: 'Gachibowli, Hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    date: '4 DAYS AGO',
    category: 'Computers & Laptops',
    subcategory: 'Monitors',
    brand: 'ASUS',
    condition: 'Used',
    featured: false,
    isFavorite: false,
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80',
    ],
    specs: {
      'Screen Size': '27 Inch',
      'Resolution': '2560 x 1440 (QHD)',
      'Refresh Rate': '240Hz',
      'Response Time': '1ms GTG',
      'Panel Type': 'Fast IPS',
      'Sync Tech': 'NVIDIA G-SYNC Hardware Module',
    },
    description: `Ultimate esports gaming monitor. Zero dead pixels or backlight bleed.
Includes original stand, DP cable, HDMI cable, and power adapter.
Selling due to upgrading to 4K 32-inch.`,
    seller: {
      id: 'seller_4',
      name: 'Karan Patel',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
      memberSince: 'May 2022',
      verified: true,
      phone: '+91 97110 55443',
      rating: 4.7,
    },
  },
  {
    id: 'item_5',
    title: 'Lenovo Legion 5 Pro (AMD Ryzen 7 7745HX, 16GB, 1TB SSD, RTX 4070)',
    price: 112000,
    location: 'Sector 62, Noida',
    city: 'Noida',
    state: 'Uttar Pradesh',
    date: '5 DAYS AGO',
    category: 'Computers & Laptops',
    subcategory: 'Laptops',
    brand: 'Lenovo',
    condition: 'Used',
    featured: true,
    isFavorite: false,
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=1000&q=80',
    ],
    specs: {
      'Brand': 'Lenovo',
      'Model': 'Legion 5 Pro 16ARX8',
      'Processor': 'AMD Ryzen 7 7745HX',
      'RAM': '16GB DDR5 5200MHz',
      'GPU': 'RTX 4070 8GB 140W TGP',
      'Display': '16" WQXGA 240Hz 500 nits',
    },
    description: `Lenovo Legion 5 Pro gaming powerhouse. 16-inch 240Hz display with HDR400.
Under official Lenovo Onsite Warranty until Oct 2025. Box and 300W charger available.`,
    seller: {
      id: 'seller_5',
      name: 'Vikram Singh',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
      memberSince: 'February 2023',
      verified: true,
      phone: '+91 99102 33445',
      rating: 4.9,
    },
  },
  {
    id: 'item_6',
    title: 'Keychron Q1 Pro Wireless Custom Mechanical Keyboard (Gateron Pro Red)',
    price: 11500,
    location: 'Koramangala, Bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    date: 'WEEK AGO',
    category: 'Computers & Laptops',
    subcategory: 'Computer Accessories',
    brand: 'Keychron',
    condition: 'New',
    featured: false,
    isFavorite: false,
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80',
    ],
    specs: {
      'Brand': 'Keychron',
      'Layout': '75% Compact',
      'Body Material': 'Full CNC Aluminum',
      'Switches': 'Gateron G Pro Red Linear',
      'Connectivity': 'Bluetooth 5.1 & Type-C Cable',
      'Keycaps': 'Double-shot KSA PBT',
    },
    description: `Brand new sealed Keychron Q1 Pro QMK/VIA Wireless Mechanical Keyboard.
Hot-swappable PCB, double-gasket mount design. Premium typing experience for Mac & Windows.`,
    seller: {
      id: 'seller_1',
      name: 'Rohan Sharma',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      memberSince: 'March 2021',
      verified: true,
      phone: '+91 98112 34567',
      rating: 4.9,
    },
  },
];

export const INITIAL_CHAT_THREADS: ChatThread[] = [
  {
    id: 'chat_1',
    itemId: 'item_1',
    itemTitle: 'Apple MacBook Pro M2 Max (16-inch, 32GB RAM, 1TB SSD) Space Grey',
    itemPrice: 185000,
    itemImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
    otherUser: {
      id: 'seller_1',
      name: 'Rohan Sharma',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      isOnline: true,
      role: 'Seller',
    },
    unreadCount: 1,
    lastMessage: 'I can do ₹ 1,78,000 if we meet today at Connaught Place.',
    lastMessageTime: '10:45 AM',
    messages: [
      {
        id: 'm1',
        senderId: 'user_101',
        text: 'Hi Rohan, is the MacBook Pro M2 Max still available for sale?',
        timestamp: '10:15 AM',
      },
      {
        id: 'm2',
        senderId: 'seller_1',
        text: 'Hello Mohammed! Yes it is available. Bill and box are intact.',
        timestamp: '10:20 AM',
      },
      {
        id: 'm3',
        senderId: 'user_101',
        text: 'What is your best final price for a quick local pick up?',
        timestamp: '10:30 AM',
      },
      {
        id: 'm4',
        senderId: 'user_101',
        text: 'Offer of ₹ 1,75,000 sent.',
        timestamp: '10:35 AM',
        isOffer: true,
        offerAmount: 175000,
        offerStatus: 'pending',
      },
      {
        id: 'm5',
        senderId: 'seller_1',
        text: 'I can do ₹ 1,78,000 if we meet today at Connaught Place.',
        timestamp: '10:45 AM',
      },
    ],
  },
  {
    id: 'chat_2',
    itemId: 'item_3',
    itemTitle: 'Dell XPS 15 9530 OLED (i7 13th Gen, 32GB RAM, 1TB SSD)',
    itemPrice: 135000,
    itemImage: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=400&q=80',
    otherUser: {
      id: 'seller_3',
      name: 'Priya Nair',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      isOnline: false,
      role: 'Seller',
    },
    unreadCount: 0,
    lastMessage: 'Yes, courier shipping with escrow payment is supported!',
    lastMessageTime: 'Yesterday',
    messages: [
      {
        id: 'm10',
        senderId: 'user_101',
        text: 'Hello Priya, does this Dell XPS 15 come with US keyboard layout?',
        timestamp: 'Yesterday 4:10 PM',
      },
      {
        id: 'm11',
        senderId: 'seller_3',
        text: 'Yes, standard US ANSI layout with backlit keys!',
        timestamp: 'Yesterday 4:25 PM',
      },
      {
        id: 'm12',
        senderId: 'seller_3',
        text: 'Yes, courier shipping with escrow payment is supported!',
        timestamp: 'Yesterday 4:30 PM',
      },
    ],
  },
];
