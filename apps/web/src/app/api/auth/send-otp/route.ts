import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const { phoneNumber, turnstileToken } = await req.json();

    if (!phoneNumber || !turnstileToken) {
      return NextResponse.json(
        { error: 'Phone number and Turnstile verification token are required' },
        { status: 400 }
      );
    }

    // 1. Verify Turnstile token with Cloudflare Turnstile API
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY || '1x0000000000000000000000000000000AA';
    const turnstileRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: turnstileSecret,
        response: turnstileToken,
      }),
    });

    const turnstileResult = await turnstileRes.json();
    if (!turnstileResult.success && process.env.NODE_ENV === 'production') {
      return NextResponse.json({ error: 'Cloudflare Turnstile bot verification failed' }, { status: 403 });
    }

    // 2. Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // 3. In production, store in Cloudflare KV with 5-min TTL & trigger SMS API (Msg91/Twilio)
    // For demo/test environment: log OTP or return mock confirmation
    console.log(`[Cloudflare OTP Engine] Generated OTP ${otp} for ${phoneNumber}`);

    return NextResponse.json({
      success: true,
      message: 'OTP sent successfully to mobile number',
      // In dev mode, provide sandbox code for instant testing
      devOtp: process.env.NODE_ENV !== 'production' ? otp : undefined,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Server error' }, { status: 500 });
  }
}
