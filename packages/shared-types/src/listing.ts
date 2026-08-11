export enum ListingCategory {
  CPU = 'CPU',
  GPU = 'GPU',
  RAM = 'RAM',
  MOTHERBOARD = 'MOTHERBOARD',
  STORAGE = 'STORAGE',
  PSU = 'PSU',
  CABINET = 'CABINET',
  COOLING = 'COOLING',
  COMPLETE_BUILD = 'COMPLETE_BUILD',
  ACCESSORIES = 'ACCESSORIES',
}

export enum ListingCondition {
  NEW = 'NEW',
  OPEN_BOX = 'OPEN_BOX',
  REFURBISHED = 'REFURBISHED',
  PRE_OWNED = 'PRE_OWNED',
}

export enum FulfillmentTrack {
  LOCAL_PICKUP = 'LOCAL_PICKUP',
  COURIER_ESCROW = 'COURIER_ESCROW',
}

export enum ListingStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  SOLD = 'SOLD',
  PAUSED = 'PAUSED',
  DELETED = 'DELETED',
}

export interface CallAvailableHours {
  start: string; // e.g. "10:00"
  end: string;   // e.g. "20:00"
}

export interface ContactPreferences {
  phone_call_enabled: boolean;
  whatsapp_enabled: boolean;
  in_app_chat_enabled: boolean;
  use_masked_calling: boolean;
  call_available_hours?: CallAvailableHours;
}

export interface SecurityMetadata {
  phone_verified_via_otp: boolean;
  daily_reveal_count: number;
}

export interface ListingTechnicalSpecs {
  socket?: string;         // e.g. "AM4", "LGA1700"
  vram?: string;           // e.g. "16GB GDDR6X"
  ramGeneration?: string;  // e.g. "DDR4", "DDR5"
  formFactor?: string;     // e.g. "ATX", "Micro-ATX"
  wattage?: string;        // e.g. "750W 80+ Gold"
  hasInvoice?: boolean;
  invoiceDate?: string;
  hasOriginalBox?: boolean;
  warrantyExpiry?: string;
  [key: string]: any;
}

export interface ListingLocation {
  latitude: number;
  longitude: number;
  city: string;
  pincode: string;
  state: string;
}

export interface ListingDto {
  id: string;
  sellerId: string;
  title: string;
  description: string;
  price: number; // In INR
  category: ListingCategory;
  condition: ListingCondition;
  technicalSpecs: ListingTechnicalSpecs;
  contactPreferences: ContactPreferences;
  securityMetadata: SecurityMetadata;
  fulfillmentTracks: FulfillmentTrack[];
  location: ListingLocation;
  status: ListingStatus;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface CreateListingInput {
  title: string;
  description: string;
  price: number;
  category: ListingCategory;
  condition: ListingCondition;
  technicalSpecs: ListingTechnicalSpecs;
  contactPreferences: ContactPreferences;
  fulfillmentTracks: FulfillmentTrack[];
  location: ListingLocation;
}
