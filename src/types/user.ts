export enum UserRole {
  BUYER = 'BUYER',
  SELLER = 'SELLER',
  VERIFIED_RETAILER = 'VERIFIED_RETAILER',
  ADMIN = 'ADMIN',
}

export enum ContactRevealStatus {
  ALLOWED = 'ALLOWED',
  LIMIT_EXCEEDED = 'LIMIT_EXCEEDED',
  BLOCKED = 'BLOCKED',
}

export interface UserDto {
  id: string;
  phoneNumber: string;
  isPhoneVerified: boolean;
  name?: string;
  email?: string;
  role: UserRole;
  storeName?: string;
  locationCity?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContactRevealDto {
  id: string;
  buyerId: string;
  sellerId: string;
  listingId: string;
  revealedAt: string;
  ipAddress?: string;
}
