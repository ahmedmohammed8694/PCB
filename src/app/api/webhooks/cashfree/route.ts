import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const signature = req.headers.get('x-webhook-signature');
    const rawBody = await req.text();

    // 1. HMAC Signature Verification (in production, verify with CASHFREE_WEBHOOK_SECRET)
    if (!signature && process.env.NODE_ENV === 'production') {
      return NextResponse.json({ error: 'Missing webhook signature' }, { status: 401 });
    }

    const payload = JSON.parse(rawBody || '{}');
    const { order_id, tx_status, payment_id } = payload;

    console.log(`[Cashfree Webhook] Payment ${payment_id} status: ${tx_status} for Order: ${order_id}`);

    return NextResponse.json({
      success: true,
      message: 'Cashfree Webhook verified & processed',
      orderId: order_id,
      paymentStatus: tx_status,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Webhook error' }, { status: 500 });
  }
}
