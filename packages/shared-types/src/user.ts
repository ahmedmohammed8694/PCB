export enum UserRole {
  BUYER = 'BUYER',
  SELLER = 'SELLER',
  RETAILER = 'RETAILER',
  ADMIN = 'ADMIN',
}

export enum KycStatus {
  NOT_STARTED = 'NOT_STARTED',
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED',
}

export interface UserDto {
  id: string;
  phoneNumber: string;
  firebaseUid: string;
  fullName?: string;
  email?: string;
  role: UserRole;
  kycStatus: KycStatus;
  isVerifiedRetailer: boolean;
  dailyRevealCount: number;
  lastRevealResetAt?: Date | string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface ContactRevealStatus {
  allowed: boolean;
  revealsRemaining: number;
  resetAt: Date | string;
}
