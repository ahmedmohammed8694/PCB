import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const { order_id, current_status } = payload;

    console.log(`[Shiprocket Tracking Webhook] Order ${order_id} status: ${current_status}`);

    const isDelivered = current_status === 'DELIVERED';
    const now = new Date();
    const inspectionExpiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString();

    return NextResponse.json({
      success: true,
      orderId: order_id,
      mappedStatus: isDelivered ? 'DELIVERED' : 'SHIPPED',
      inspectionExpiresAt: isDelivered ? inspectionExpiresAt : undefined,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Shiprocket webhook error' }, { status: 500 });
  }
}
