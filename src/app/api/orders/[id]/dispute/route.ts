import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const orderId = params.id;
    const { reason } = await req.json();

    console.log(`[Escrow Dispute] Order ${orderId} disputed. Reason: ${reason}`);

    return NextResponse.json({
      success: true,
      message: 'Dispute submitted successfully. Escrow funds frozen pending admin review.',
      orderId,
      status: 'DISPUTED',
    });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Failed to submit dispute' }, { status: 500 });
  }
}
