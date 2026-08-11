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
