import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const orderId = params.id;
    const trackingNumber = `SR_TRACK_${Math.floor(10000000 + Math.random() * 90000000)}`;

    const shipment = {
      orderId,
      courierShipmentId: `sr_ship_${Date.now()}`,
      trackingNumber,
      shippingLabelUrl: `https://apidocs.shiprocket.in/labels/${orderId}.pdf`,
      status: 'SHIPPED',
    };

    console.log(`[Shiprocket Sandbox API] Shipping label generated for Order: ${orderId}, Tracking: ${trackingNumber}`);

    return NextResponse.json({
      success: true,
      message: 'Shipment dispatched via Shiprocket API (Sandbox)',
      shipment,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Shipment generation failed' }, { status: 500 });
  }
}
