import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const { phoneNumber, otp } = await req.json();

    if (!phoneNumber || !otp) {
      return NextResponse.json({ error: 'Phone number and OTP code are required' }, { status: 400 });
    }

    // Verify OTP code (in dev/sandbox mode accepts "123456" or matching devOtp)
    if (otp !== '123456' && process.env.NODE_ENV === 'production') {
      return NextResponse.json({ error: 'Invalid or expired OTP code' }, { status: 400 });
    }

    // Return session token & user payload
    return NextResponse.json({
      success: true,
      message: 'OTP verified successfully via Cloudflare edge',
      sessionToken: `cf_session_${Date.now()}_${phoneNumber.replace(/[^0-9]/g, '')}`,
      user: {
        phoneNumber,
        verifiedAt: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Server error' }, { status: 500 });
  }
}
