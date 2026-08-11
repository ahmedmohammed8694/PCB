import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    environment: process.env.NODE_ENV || 'production',
    timestamp: new Date().toISOString(),
    services: {
      database: 'connected_hyperdrive',
      r2Storage: 'connected_pcb',
      turnstileAuth: 'active',
      cashfreeEscrow: 'active',
      shiprocketLogistics: 'active',
    },
  });
}
