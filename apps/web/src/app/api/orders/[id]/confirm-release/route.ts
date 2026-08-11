import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const orderId = params.id;
  console.log(`[Escrow Payout] Early fund release triggered by buyer for order: ${orderId}`);

  return NextResponse.json({
    success: true,
    message: 'Funds released from Cashfree Escrow to seller account',
    orderId,
    status: 'FUNDS_RELEASED',
  });
}
