import { NextResponse } from 'next/server';
import { calculateEscrowFee } from '@/types';

export const runtime = 'edge';

const MOCK_ORDERS_STORE = new Map<string, any>();

export async function POST(req: Request) {
  try {
    const { listingId, amount } = await req.json();

    if (!listingId || !amount) {
      return NextResponse.json({ error: 'Listing ID and amount are required' }, { status: 400 });
    }

    const fee = calculateEscrowFee(amount);
    const total = amount + fee;
    const orderId = `ORD-PCB-${Math.floor(100000 + Math.random() * 900000)}`;

    const order = {
      id: orderId,
      listingId,
      buyerId: 'buyer_usr_123',
      sellerId: 'seller_usr_456',
      status: 'PAYMENT_HELD_IN_ESCROW', // Auto-transition in sandbox mode
      amount,
      escrowFee: fee,
      total,
      escrowPaymentId: `cf_pay_sb_${Date.now()}`,
      escrowStatus: 'HELD_IN_NODAL_ESCROW',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      auditLogs: [
        {
          id: `aud_${Date.now()}`,
          orderId,
          fromStatus: 'CREATED',
          toStatus: 'PAYMENT_HELD_IN_ESCROW',
          actorId: 'buyer_usr_123',
          note: 'Payment held in Cashfree Nodal Escrow Account (Sandbox)',
          createdAt: new Date().toISOString(),
        },
      ],
    };

    MOCK_ORDERS_STORE.set(orderId, order);

    return NextResponse.json({
      success: true,
      message: 'Escrow transaction initiated in Cashfree Sandbox mode',
      paymentUrl: `https://sandbox.cashfree.com/checkout/${order.escrowPaymentId}`,
      order,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Checkout failed' }, { status: 500 });
  }
}
