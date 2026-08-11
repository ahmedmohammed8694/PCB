export enum MeetupStatus {
  PROPOSED = 'PROPOSED',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export type MeetupLocationType = 'SAFE_SWAP_POINT' | 'PUBLIC_PLACE' | 'POLICE_STATION' | 'SELLER_LOCATION';

export interface SafeSwapPointDto {
  id: string;
  name: string;
  category: 'POLICE_STATION' | 'TECH_PARK' | 'METRO_STATION' | 'VERIFIED_PARTNER_SHOP';
  addressLine: string;
  address?: string;
  city: string;
  pincode: string;
  latitude: number;
  longitude: number;
  isVerified: boolean;
}

export interface MeetupProposalDto {
  id: string;
  listingId: string;
  buyerId: string;
  sellerId: string;
  proposedDate: string;
  proposedTime: string;
  locationName: string;
  latitude: number;
  longitude: number;
  safeSwapPointId?: string;
  status: MeetupStatus;
  createdAt: string;
  updatedAt: string;
}
