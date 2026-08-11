import { ListingCategory, ListingCondition, TechnicalSpecs } from './category-specs';

export enum FulfillmentTrack {
  LOCAL_PICKUP = 'LOCAL_PICKUP',
  COURIER_ESCROW = 'COURIER_ESCROW',
}

export interface ListingLocation {
  latitude: number;
  longitude: number;
  city: string;
  pincode: string;
  state?: string;
  addressLine?: string;
}

export interface SellerContactPreferences {
  phone_call_enabled: boolean;
  whatsapp_enabled: boolean;
  in_app_chat_enabled: boolean;
  use_masked_calling: boolean;
  call_available_hours?: {
    start: string; // e.g. "09:00"
    end: string; // e.g. "21:00"
  };
}

export type ContactPreferences = SellerContactPreferences;

export interface SellerSecurityMetadata {
  phone_verified_via_otp: boolean;
  daily_reveal_count: number;
}

export interface ListingDto {
  id: string;
  sellerId: string;
  title: string;
  description: string;
  price: number;
  category: ListingCategory;
  condition: ListingCondition;
  technicalSpecs: TechnicalSpecs;
  contactPreferences: SellerContactPreferences;
  securityMetadata: SellerSecurityMetadata;
  fulfillmentTracks: FulfillmentTrack[];
  location: ListingLocation;
  status: 'ACTIVE' | 'PENDING' | 'SOLD' | 'EXPIRED';
  createdAt: string;
  updatedAt: string;
}
