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

export enum CpuSocket {
  AM4 = 'AM4',
  AM5 = 'AM5',
  LGA1700 = 'LGA1700',
  LGA1200 = 'LGA1200',
  LGA1151 = 'LGA1151',
  TR4 = 'TR4',
}

export enum GpuVram {
  VRAM_4GB_GDDR6 = '4GB GDDR6',
  VRAM_6GB_GDDR6 = '6GB GDDR6',
  VRAM_8GB_GDDR6 = '8GB GDDR6',
  VRAM_12GB_GDDR6X = '12GB GDDR6X',
  VRAM_16GB_GDDR6X = '16GB GDDR6X',
  VRAM_24GB_GDDR6X = '24GB GDDR6X',
}

export enum GpuPowerPins {
  PIN_NONE = 'None (PCIe 75W)',
  PIN_6PIN = '1x 6-pin',
  PIN_8PIN = '1x 8-pin',
  PIN_8 = '1x 8-pin',
  PIN_8_8 = '2x 8-pin',
  PIN_8_8_8 = '3x 8-pin',
  PIN_2X8PIN = '2x 8-pin',
  PIN_3X8PIN = '3x 8-pin',
  PIN_12VHPWR = '12VHPWR 16-pin',
}

export interface CpuSpecs {
  socket: CpuSocket | string;
  tdp: string;
  coresThreads?: string;
  hasIntegratedGpu?: boolean;
  coolerIncluded?: boolean;
  hasInvoice?: boolean;
  hasOriginalBox?: boolean;
  warrantyExpiry?: string;
}

export interface GpuSpecs {
  vram: GpuVram | string;
  tdp: string;
  lengthMm?: number;
  slotWidth?: string;
  powerPins?: GpuPowerPins | string;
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
  step?: string;
  instruction?: string;
  title?: string;
  description?: string;
  isMandatory?: boolean;
  riskWarning?: string;
}

export function validateCategorySpecs(category: string, specs: any): { valid: boolean; errors: string[] } {
  return { valid: true, errors: [] };
}

export const CATEGORY_TESTING_CHECKLISTS: Record<string, ChecklistItem[]> = {
  DEFAULT: [
    {
      id: 'chk_1',
      title: 'Inspect physical pins & PCB trace condition',
      description: 'Check for bent CPU socket pins, burnt PCB traces, or deep scratch marks near PCIe fingers.',
      isMandatory: true,
    },
    {
      id: 'chk_2',
      title: 'Power-On POST & Stress Test (30 Mins)',
      description: 'Run FurMark or Cinebench stress test to confirm thermal performance under load.',
      isMandatory: true,
    },
  ],
  CPU: [
    {
      id: 'chk_cpu_1',
      title: 'Inspect LGA/AM4 pins & IHS surface',
      description: 'Ensure no bent pins on motherboard/CPU and verify no thermal paste overspill in socket.',
      isMandatory: true,
    },
  ],
};
