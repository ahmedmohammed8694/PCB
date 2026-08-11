export enum OrderStatus {
  CREATED = 'CREATED',
  PAYMENT_HELD_IN_ESCROW = 'PAYMENT_HELD_IN_ESCROW',
  SELLER_PACKING_VIDEO_UPLOADED = 'SELLER_PACKING_VIDEO_UPLOADED',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  BUYER_INSPECTION_WINDOW_OPEN = 'BUYER_INSPECTION_WINDOW_OPEN',
  FUNDS_RELEASED = 'FUNDS_RELEASED',
  DISPUTED = 'DISPUTED',
  RESOLVED_REFUNDED = 'RESOLVED_REFUNDED',
}

export enum DisputeResolution {
  PENDING = 'PENDING',
  RELEASE_TO_SELLER = 'RELEASE_TO_SELLER',
  REFUND_TO_BUYER = 'REFUND_TO_BUYER',
}

export interface OrderDto {
  id: string;
  listingId: string;
  buyerId: string;
  sellerId: string;
  status: OrderStatus;
  amount: number;
  escrowFee: number;
  escrowPaymentId?: string;
  escrowStatus?: string;
  courierShipmentId?: string;
  trackingNumber?: string;
  sellerPackingVideoUrl?: string;
  buyerUnboxingVideoUrl?: string;
  inspectionEndsAt?: string;
  disputeReason?: string;
  disputeResolution?: DisputeResolution;
  createdAt: string;
  updatedAt: string;
}

export interface OrderAuditLogDto {
  id: string;
  orderId: string;
  fromStatus?: OrderStatus;
  toStatus: OrderStatus;
  actorId: string;
  notes?: string;
  createdAt: string;
}

export interface CreateOrderInput {
  listingId: string;
  amount: number;
  shippingAddress: {
    name: string;
    phone: string;
    addressLine: string;
    city: string;
    state: string;
    pincode: string;
  };
}

export function calculateEscrowFee(amount: number): number {
  return Math.round(amount * 0.02);
}
