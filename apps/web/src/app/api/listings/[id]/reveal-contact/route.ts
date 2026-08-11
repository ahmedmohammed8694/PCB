import { NextResponse } from 'next/server';

export const runtime = 'edge';

// Mock in-memory audit store tracking contact reveals by buyer ID
// Format: Map<buyerId, Array<{ listingId: string, revealedAt: number }>>
const CONTACT_REVEAL_AUDIT_STORE = new Map<string, Array<{ listingId: string; revealedAt: number }>>();

const MAX_REVEALS_PER_24H = 10;

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Authentication required. Phone number is protected behind the OTP wall.' },
        { status: 401 }
      );
    }

    const listingId = params.id;
    // Extract buyer ID from auth token session
    const buyerId = 'buyer_session_usr_123';

    // 1. Clean up & aggregate reveals in past 24 hours
    const now = Date.now();
    const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

    const userReveals = CONTACT_REVEAL_AUDIT_STORE.get(buyerId) || [];
    const validRevealsPast24h = userReveals.filter(
      (r) => now - r.revealedAt < TWENTY_FOUR_HOURS_MS
    );

    // Update store with cleaned list
    CONTACT_REVEAL_AUDIT_STORE.set(buyerId, validRevealsPast24h);

    // 2. Check 10-reveals/24h rate limit rule
    if (validRevealsPast24h.length >= MAX_REVEALS_PER_24H) {
      const oldestReveal = validRevealsPast24h[0];
      const resetAt = new Date(oldestReveal.revealedAt + TWENTY_FOUR_HOURS_MS).toISOString();

      return NextResponse.json(
        {
          error: 'Daily contact reveal limit reached (maximum 10 seller numbers per 24 hours).',
          revealsRemaining: 0,
          resetAt,
        },
        { status: 429 } // HTTP 429 Too Many Requests
      );
    }

    // 3. Record new ContactReveal audit entry
    validRevealsPast24h.push({
      listingId,
      revealedAt: now,
    });
    CONTACT_REVEAL_AUDIT_STORE.set(buyerId, validRevealsPast24h);

    const remaining = MAX_REVEALS_PER_24H - validRevealsPast24h.length;
    const resetAt = new Date(now + TWENTY_FOUR_HOURS_MS).toISOString();

    // 4. Resolve unmasked seller phone number for listing
    const unmaskedPhone = listingId === 'IND-PC-99105' ? '+91 99887 76655' : '+91 98765 43210';

    return NextResponse.json({
      success: true,
      phoneNumber: unmaskedPhone,
      revealsRemaining: remaining,
      resetAt,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Server error' }, { status: 500 });
  }
}
