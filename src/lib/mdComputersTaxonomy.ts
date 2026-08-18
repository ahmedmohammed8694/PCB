/**
 * MD Computers (mdcomputers.in) Official Full Category & Subcategory Structure
 * Directly mapped from MD Computers live menu system and user uploaded screenshots.
 */

export interface MdCategory {
  id: string;
  name: string;
  slug: string;
  icon: string;
  sections: MdSubSection[];
}

export interface MdSubSection {
  title: string;
  items: string[];
}

export const MD_COMPUTERS_EXACT_CATEGORIES: MdCategory[] = [
  {
    id: 'cat_custom_cooling',
    name: 'Custom Cooling',
    slug: 'custom-cooling',
    icon: '🌊',
    sections: [
      {
        title: 'DIY COOLING',
        items: [
          'CPU Water Block',
          'GPU Water Block',
          'Pump & Reservoir',
          'Fitting Adapter',
          'Tubing',
          'Coolant',
          'Radiator',
          'Distro Plate',
          'Custom Cooling Accessories',
        ],
      },
      {
        title: 'BRANDS',
        items: ['EKWB', 'Corsair Hydro X Series', 'Bykski', 'Barrow', 'Thermaltake'],
      },
    ],
  },
  {
    id: 'cat_processor',
    name: 'Processor',
    slug: 'processor',
    icon: '⚙️',
    sections: [
      {
        title: 'AMD PROCESSORS',
        items: ['RYZEN 3', 'RYZEN 5', 'RYZEN 7', 'RYZEN 9', 'RYZEN THREADRIPPER'],
      },
      {
        title: 'AMD SERIES',
        items: ['AMD 9000 Series', 'AMD 8000 Series', 'AMD 7000 Series', 'AMD 5000 Series', 'AMD 4000 Series', 'AMD 3000 Series'],
      },
      {
        title: 'INTEL PROCESSORS',
        items: ['CORE i3', 'CORE i5', 'CORE i7', 'CORE i9', 'CORE ULTRA 5', 'CORE ULTRA 7', 'CORE ULTRA 9'],
      },
      {
        title: 'INTEL GENERATION',
        items: ['INTEL 14th Gen', 'INTEL 13th Gen', 'INTEL 12th Gen', 'INTEL 11th Gen', 'INTEL 10th Gen'],
      },
    ],
  },
  {
    id: 'cat_cpu_cooler',
    name: 'CPU Cooler',
    slug: 'cpu-cooler',
    icon: '❄️',
    sections: [
      {
        title: 'COOLER TYPE',
        items: ['Air Cooler', 'Liquid Cooler (AIO)', 'Laptop Cooler Pad', 'Thermal Compound / Paste', 'Thermal Pad'],
      },
      {
        title: 'LIQUID COOLER RADIATOR SIZE',
        items: ['120mm Radiator', '240mm Radiator', '280mm Radiator', '360mm Radiator', '420mm Radiator'],
      },
      {
        title: 'AIR COOLER TYPE',
        items: ['Single Tower', 'Dual Tower', 'Low Profile / ITX'],
      },
      {
        title: 'BRANDS',
        items: ['Deepcool', 'Corsair', 'NZXT', 'Lian Li', 'Thermalright', 'Noctua', 'Cooler Master', 'Ant Esports', 'Arctic'],
      },
    ],
  },
  {
    id: 'cat_motherboard',
    name: 'Motherboard',
    slug: 'motherboard',
    icon: '🔌',
    sections: [
      {
        title: 'AMD CHIPSET',
        items: ['A520', 'A620', 'B450', 'B550', 'B650', 'X870', 'X670'],
      },
      {
        title: 'INTEL CHIPSET',
        items: ['B760', 'H610', 'H510', 'Z790', 'Z890'],
      },
      {
        title: 'SHOP BY BRAND',
        items: ['ASUS', 'ASROCK', 'GIGABYTE', 'MSI', 'NZXT', 'BIOSTAR'],
      },
      {
        title: 'FORM FACTOR',
        items: ['E-ATX', 'ATX', 'Micro-ATX', 'Mini-ITX'],
      },
    ],
  },
  {
    id: 'cat_graphics_card',
    name: 'Graphics Card',
    slug: 'graphics-card',
    icon: '🖥️',
    sections: [
      {
        title: 'NVIDIA GEFORCE',
        items: [
          'GeForce RTX 4090 24GB',
          'GeForce RTX 4080 Super / 4080 16GB',
          'GeForce RTX 4070 Ti Super 16GB',
          'GeForce RTX 4070 Super / 4070 12GB',
          'GeForce RTX 4060 Ti 16GB / 8GB',
          'GeForce RTX 4060 8GB',
          'GeForce RTX 3060 12GB',
          'GeForce RTX 3050 8GB / 6GB',
          'GeForce GT 710 / GT 1030',
        ],
      },
      {
        title: 'AMD RADEON',
        items: [
          'Radeon RX 7900 XTX 24GB',
          'Radeon RX 7900 XT 20GB',
          'Radeon RX 7900 GRE 16GB',
          'Radeon RX 7800 XT 16GB',
          'Radeon RX 7700 XT 12GB',
          'Radeon RX 7600 XT 16GB',
          'Radeon RX 7600 8GB',
          'Radeon RX 6600 8GB',
        ],
      },
      {
        title: 'INTEL ARC',
        items: ['Arc A770 16GB', 'Arc A750 8GB', 'Arc A580 8GB', 'Arc A380 6GB'],
      },
      {
        title: 'BRANDS',
        items: ['ASUS', 'MSI', 'Gigabyte', 'Zotac', 'Sapphire', 'PowerColor', 'Inno3D', 'Galax', 'PNY', 'ASRock'],
      },
    ],
  },
  {
    id: 'cat_ram',
    name: 'RAM',
    slug: 'ram',
    icon: '💾',
    sections: [
      {
        title: 'DESKTOP RAM TYPE',
        items: ['DDR5 Desktop RAM', 'DDR4 Desktop RAM', 'DDR3 Desktop RAM'],
      },
      {
        title: 'LAPTOP RAM TYPE',
        items: ['DDR5 Laptop RAM (SO-DIMM)', 'DDR4 Laptop RAM (SO-DIMM)'],
      },
      {
        title: 'FREQUENCY SPEED',
        items: ['DDR5 5200MHz', 'DDR5 5600MHz', 'DDR5 6000MHz (EXPO / XMP)', 'DDR5 6400MHz+', 'DDR4 3200MHz', 'DDR4 3600MHz'],
      },
      {
        title: 'RAM CAPACITY',
        items: ['8GB Single Stick', '16GB Kit (2x8GB)', '32GB Kit (2x16GB)', '64GB Kit (2x32GB)', '96GB Kit (2x48GB)'],
      },
      {
        title: 'BRANDS',
        items: ['Corsair', 'G.Skill', 'Kingston', 'TeamGroup', 'Crucial', 'Adata XPG'],
      },
    ],
  },
  {
    id: 'cat_storage',
    name: 'Storage',
    slug: 'storage',
    icon: '💿',
    sections: [
      {
        title: 'SOLID STATE DRIVES (SSD)',
        items: [
          'M.2 NVMe PCIe Gen5 SSD',
          'M.2 NVMe PCIe Gen4 SSD',
          'M.2 NVMe PCIe Gen3 SSD',
          '2.5 Inch SATA SSD',
          'Portable External SSD',
        ],
      },
      {
        title: 'HARD DISK DRIVES (HDD)',
        items: [
          '3.5 Inch Internal Desktop HDD',
          '2.5 Inch Internal Laptop HDD',
          'Surveillance DVR Hard Drive',
          'NAS Server Hard Drive',
          'Portable External HDD',
        ],
      },
      {
        title: 'CAPACITY',
        items: ['250GB / 256GB', '500GB / 512GB', '1TB', '2TB', '4TB', '8TB+'],
      },
      {
        title: 'BRANDS',
        items: ['Samsung', 'Western Digital (WD)', 'Crucial', 'Kingston', 'Seagate', 'Corsair', 'Adata XPG'],
      },
    ],
  },
  {
    id: 'cat_smps',
    name: 'SMPS (Power Supply Unit)',
    slug: 'smps',
    icon: '⚡',
    sections: [
      {
        title: 'WATTAGE',
        items: ['450W - 550W', '600W - 650W', '700W - 750W', '800W - 850W', '1000W - 1200W', '1300W - 1600W+'],
      },
      {
        title: 'EFFICIENCY RATING',
        items: ['80 Plus Titanium', '80 Plus Platinum', '80 Plus Gold', '80 Plus Bronze', '80 Plus White / Standard'],
      },
      {
        title: 'MODULARITY & CONNECTOR',
        items: ['Full Modular', 'Semi-Modular', 'Non-Modular', 'ATX 3.0 / PCIe 5.0 (12VHPWR Native)'],
      },
      {
        title: 'BRANDS',
        items: ['Corsair', 'Cooler Master', 'Deepcool', 'MSI', 'Gigabyte', 'ASUS ROG / TUF', 'Antec', 'Seasonic'],
      },
    ],
  },
  {
    id: 'cat_cabinet',
    name: 'Cabinet (PC Cases)',
    slug: 'cabinet',
    icon: '🏗️',
    sections: [
      {
        title: 'CHASSIS TYPE',
        items: [
          'Mid Tower Cabinet',
          'Full Tower Cabinet',
          'Mini-ITX / SFF Cabinet',
          'Dual Chamber Aquarium / Glass Cabinet',
          'High Airflow Mesh Cabinet',
        ],
      },
      {
        title: 'FEATURES',
        items: ['Pre-Installed ARGB Fans', 'Built-In LCD Temperature Screen', 'Vertical GPU Mounting Support'],
      },
      {
        title: 'BRANDS',
        items: ['Lian Li', 'NZXT', 'Corsair', 'Deepcool', 'Antec', 'Cooler Master', 'Ant Esports', 'MSI', 'Phanteks', 'Fractal Design'],
      },
    ],
  },
  {
    id: 'cat_monitor',
    name: 'Monitor',
    slug: 'monitor',
    icon: '🖥️',
    sections: [
      {
        title: 'PANEL TYPE',
        items: ['OLED Gaming Monitor', 'Fast IPS Gaming Monitor', 'VA Curved Monitor', 'TN Esports Monitor'],
      },
      {
        title: 'RESOLUTION',
        items: ['1920x1080 Full HD (FHD)', '2560x1440 2K Quad HD (QHD)', '3840x2160 4K Ultra HD (UHD)', '3440x1440 Ultrawide'],
      },
      {
        title: 'REFRESH RATE',
        items: ['75Hz - 100Hz', '144Hz - 180Hz', '240Hz', '360Hz - 540Hz'],
      },
      {
        title: 'BRANDS',
        items: ['LG', 'ASUS ROG / TUF', 'BenQ ZOWIE / MOBIUZ', 'MSI', 'Gigabyte', 'Acer', 'Samsung Odyssey', 'ViewSonic'],
      },
    ],
  },
  {
    id: 'cat_peripherals',
    name: 'Peripherals',
    slug: 'peripherals',
    icon: '⌨️',
    sections: [
      {
        title: 'KEYBOARD',
        items: ['Mechanical', 'Gaming', 'Wireless Keyboard', 'Wired Keyboard', 'Keyboard Mouse Combo'],
      },
      {
        title: 'MOUSE',
        items: ['Gaming Mouse', 'RGB Mouse', 'Wired Mouse', 'Wireless Mouse', 'Mouse & Matz Combo'],
      },
      {
        title: 'MOUSE MATZ',
        items: ['RGB Matz', 'Extended Size', 'Large Size', 'Medium Size', 'Small Size'],
      },
      {
        title: 'NETWORKING',
        items: ['Router', 'Switch', 'Cable', 'Adapter', 'Accessories'],
      },
      {
        title: 'PRINTER & SCANNER',
        items: ['Barcode Scanner', 'Cartridge', 'Printer', 'Scanner', 'Toner'],
      },
      {
        title: 'MODULAR CABLES',
        items: ['GPU PCIe Power 8-Pin Cable', 'Riser Cable', 'Modular Cable', 'PSU Extension Cable', 'Motherboard ATX 24-Pin Cable'],
      },
      {
        title: 'HEADSETS',
        items: ['Bluetooth Earphone', 'Wired Earphone', 'Wired Headphone', 'Wireless Headphone', 'Headset Accessories'],
      },
      {
        title: 'DESKTOP ACCESSORIES',
        items: ['Webcam', 'UPS', 'Surge Protector', 'Pen Tablet', 'Speaker'],
      },
    ],
  },
  {
    id: 'cat_laptop',
    name: 'Laptop',
    slug: 'laptop',
    icon: '💻',
    sections: [
      {
        title: 'LAPTOP CATEGORY',
        items: ['Gaming Laptop', 'Thin & Light Laptop', 'Content Creator / Workstation Laptop', 'Student / Office Laptop'],
      },
      {
        title: 'BRANDS',
        items: ['ASUS (ROG / TUF)', 'MSI', 'Lenovo (Legion / LOQ)', 'HP (Omen / Victus)', 'Acer (Predator / Nitro)', 'Dell / Alienware'],
      },
    ],
  },
  {
    id: 'cat_mini_pc',
    name: 'Mini PC',
    slug: 'mini-pc',
    icon: '📦',
    sections: [
      {
        title: 'MINI PC CATEGORY',
        items: ['Intel NUC Barebone', 'Pre-Built Windows Mini PC', 'AMD Ryzen Mini PC', 'Office / POS Mini PC'],
      },
      {
        title: 'BRANDS',
        items: ['ASUS Mini PC', 'MSI Cubi', 'Intel NUC', 'Minisforum', 'Gigabyte BRIX'],
      },
    ],
  },
];
