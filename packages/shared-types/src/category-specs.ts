export enum CpuSocket {
  AM4 = 'AM4',
  AM5 = 'AM5',
  LGA1700 = 'LGA1700',
  LGA1200 = 'LGA1200',
  LGA1151 = 'LGA1151',
  TR4 = 'TR4',
  OTHER = 'OTHER',
}

export interface CpuTechnicalSpecs {
  socket: CpuSocket | string;
  tdp?: string; // e.g. "65W", "105W", "125W"
  coresThreads?: string; // e.g. "8C/16T"
  hasIntegratedGraphics?: boolean;
  hasStockCooler?: boolean;
  hasInvoice?: boolean;
  invoiceDate?: string;
  hasOriginalBox?: boolean;
  warrantyExpiry?: string;
}

export enum GpuVram {
  VRAM_4GB = '4GB',
  VRAM_6GB = '6GB',
  VRAM_8GB_GDDR6 = '8GB GDDR6',
  VRAM_12GB_GDDR6X = '12GB GDDR6X',
  VRAM_16GB_GDDR6X = '16GB GDDR6X',
  VRAM_24GB_GDDR6X = '24GB GDDR6X',
}

export enum GpuPowerPins {
  PIN_8 = '1x 8-pin',
  PIN_8_8 = '2x 8-pin',
  PIN_8_8_8 = '3x 8-pin',
  PIN_12VHPWR = '12VHPWR 16-pin',
}

export interface GpuTechnicalSpecs {
  vram: GpuVram | string;
  tdp?: string; // e.g. "200W", "285W", "450W"
  powerPins?: GpuPowerPins | string;
  lengthMm?: number; // GPU length clearance in mm
  slotWidth?: string; // e.g. "2-Slot", "2.5-Slot", "3-Slot"
  hasInvoice?: boolean;
  invoiceDate?: string;
  hasOriginalBox?: boolean;
  warrantyExpiry?: string;
}

export function validateCategorySpecs(category: string, specs: Record<string, any>): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (category === 'CPU') {
    if (!specs.socket) {
      errors.push('Socket type is required for CPU listings (e.g. AM4, LGA1700, AM5)');
    }
  } else if (category === 'GPU') {
    if (!specs.vram) {
      errors.push('VRAM capacity is required for GPU listings (e.g. 8GB GDDR6, 16GB GDDR6X)');
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
