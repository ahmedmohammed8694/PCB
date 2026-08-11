export enum ListingCategory {
  CPU = 'CPU',
  GPU = 'GPU',
  RAM = 'RAM',
  MOTHERBOARD = 'MOTHERBOARD',
  STORAGE = 'STORAGE',
  PSU = 'PSU',
  CABINET = 'CABINET',
  COOLER = 'COOLER',
  ACCESSORY = 'ACCESSORY',
  COMPLETE_BUILD = 'COMPLETE_BUILD',
}

export enum ListingCondition {
  NEW = 'NEW',
  OPEN_BOX = 'OPEN_BOX',
  REFURBISHED = 'REFURBISHED',
  PRE_OWNED = 'PRE_OWNED',
  FOR_PARTS = 'FOR_PARTS',
}

export interface CpuSpecs {
  socket: string; // e.g. AM4, AM5, LGA1700, LGA1200
  tdp: string; // e.g. 65W, 105W, 125W
  coresThreads?: string; // e.g. 8C/16T
  hasIntegratedGpu?: boolean;
  coolerIncluded?: boolean;
  hasInvoice?: boolean;
  hasOriginalBox?: boolean;
  warrantyExpiry?: string;
}

export interface GpuSpecs {
  vram: string; // e.g. 8GB GDDR6, 12GB GDDR6X, 16GB GDDR6X
  tdp: string; // e.g. 220W, 285W, 450W
  lengthMm?: number; // e.g. 304mm (for cabinet clearance)
  slotWidth?: string; // e.g. 2-Slot, 2.5-Slot, 3-Slot
  powerPins?: string; // e.g. 1x 8-pin, 2x 8-pin, 12VHPWR 16-pin
  hasInvoice?: boolean;
  hasOriginalBox?: boolean;
  warrantyExpiry?: string;
}

export interface GenericSpecs {
  [key: string]: any;
}

export type TechnicalSpecs = CpuSpecs | GpuSpecs | GenericSpecs;

export interface ChecklistItem {
  id: string;
  step: string;
  instruction: string;
  riskWarning?: string;
}

export const CATEGORY_TESTING_CHECKLISTS: Record<string, ChecklistItem[]> = {
  CPU: [
    { id: 'cpu-1', step: 'Physical Inspection', instruction: 'Check socket pins on motherboard (LGA) or CPU pins (PGA) for bends.' },
    { id: 'cpu-2', step: 'BIOS POST & Boot', instruction: 'Verify CPU model, core count, and base clock in BIOS.' },
    { id: 'cpu-3', step: 'Cinebench Stress Test', instruction: 'Run Cinebench R23 for 10 mins; monitor max package temperature (<85°C).' },
  ],
  GPU: [
    { id: 'gpu-1', step: 'PCIe Connector Check', instruction: 'Inspect gold contacts for burn marks or heavy scratches.' },
    { id: 'gpu-2', step: 'FurMark Stress Test', instruction: 'Run FurMark stress test for 15 mins. Verify fans spin smoothly and hotspot temp <95°C.' },
    { id: 'gpu-3', step: 'Display Output Ports', instruction: 'Test all DisplayPort and HDMI ports under 4K 144Hz load.' },
  ],
  RAM: [
    { id: 'ram-1', step: 'MemTest86 Pass', instruction: 'Run MemTest86 for 4 passes to verify zero memory address errors.' },
    { id: 'ram-2', step: 'XMP / EXPO Profile', instruction: 'Enable XMP/EXPO in BIOS and verify rated speed in Task Manager.' },
  ],
  STORAGE: [
    { id: 'ssd-1', step: 'CrystalDiskInfo Health', instruction: 'Check S.M.A.R.T. health percentage (>80%) and total bytes written (TBW).' },
    { id: 'ssd-2', step: 'CrystalDiskMark Speed', instruction: 'Verify sequential read/write speeds match manufacturer specs.' },
  ],
};

export function validateCategorySpecs(category: ListingCategory, specs: any): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (category === ListingCategory.CPU) {
    if (!specs?.socket) errors.push('CPU Socket Type is required (e.g. AM4, LGA1700)');
  }
  if (category === ListingCategory.GPU) {
    if (!specs?.vram) errors.push('GPU VRAM size is required (e.g. 12GB GDDR6X)');
  }
  return { valid: errors.length === 0, errors };
}

export type CpuSocket = string;
export type GpuVram = string;
export type GpuPowerPins = string;
