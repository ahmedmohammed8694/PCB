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

export interface OrderAuditLogDto {
  id: string;
  orderId: string;
  fromStatus: OrderStatus;
  toStatus: OrderStatus;
  actorId: string;
  note?: string;
  createdAt: Date | string;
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
  shippingLabelUrl?: string;
  trackingNumber?: string;
  sellerPackingVideoUrl?: string;
  buyerUnboxingVideoUrl?: string;
  deliveredAt?: Date | string;
  inspectionExpiresAt?: Date | string;
  disputeReason?: string;
  disputeResolution?: DisputeResolution;
  resolvedAt?: Date | string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface CreateOrderInput {
  listingId: string;
  amount: number;
}

/**
 * Calculates PCB Escrow Service Fee (2.0% standard for hardware transactions)
 */
export function calculateEscrowFee(amount: number): { fee: number; total: number } {
  const FEE_PERCENTAGE = 0.02; // 2.0%
  const fee = Math.round(amount * FEE_PERCENTAGE * 100) / 100;
  const total = amount + fee;
  return { fee, total };
}
