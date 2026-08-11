import { NextResponse } from 'next/server';
import { validateCategorySpecs } from '@pcb/shared-types';

export const runtime = 'edge';

// Mock in-memory store for edge preview runtime
const MOCK_LISTINGS_STORE: any[] = [
  {
    id: 'IND-PC-99104',
    sellerId: 'usr_441209',
    title: 'AMD Ryzen 7 5800X3D Processor (AM4 Socket, 3D V-Cache)',
    description: 'Mint condition CPU used in desktop for 6 months. Comes with original GST invoice from PrimeABGB.',
    price: 19500,
    category: 'CPU',
    condition: 'PRE_OWNED',
    technicalSpecs: {
      socket: 'AM4',
      tdp: '105W',
      coresThreads: '8C/16T',
      hasIntegratedGraphics: false,
      hasStockCooler: false,
      hasInvoice: true,
      hasOriginalBox: true,
    },
    contactPreferences: {
      phone_call_enabled: true,
      whatsapp_enabled: true,
      in_app_chat_enabled: true,
      use_masked_calling: false,
      call_available_hours: { start: '10:00', end: '20:00' },
    },
    securityMetadata: {
      phone_verified_via_otp: true,
      daily_reveal_count: 4,
    },
    fulfillmentTracks: ['LOCAL_PICKUP', 'COURIER_ESCROW'],
    location: {
      latitude: 12.9716,
      longitude: 77.5946,
      city: 'Bengaluru',
      pincode: '560001',
      state: 'Karnataka',
    },
    seller: {
      id: 'usr_441209',
      fullName: 'Rahul Sharma',
      phoneNumber: '+91 **********', // STRICTLY MASKED IN PUBLIC PAYLOAD
      rawPhone: '+919876543210',
      isVerifiedRetailer: false,
    },
    status: 'ACTIVE',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'IND-PC-99105',
    sellerId: 'usr_882103',
    title: 'NVIDIA RTX 4070 Ti Super 16GB GDDR6X (Open-Box)',
    description: 'Open-box unit tested for benchmarks only. 3 Years Brand Warranty.',
    price: 68500,
    category: 'GPU',
    condition: 'OPEN_BOX',
    technicalSpecs: {
      vram: '16GB GDDR6X',
      tdp: '285W',
      powerPins: '12VHPWR 16-pin',
      lengthMm: 304,
      slotWidth: '3-Slot',
      hasInvoice: true,
      hasOriginalBox: true,
    },
    contactPreferences: {
      phone_call_enabled: true,
      whatsapp_enabled: true,
      in_app_chat_enabled: true,
      use_masked_calling: false,
      call_available_hours: { start: '09:00', end: '21:00' },
    },
    securityMetadata: {
      phone_verified_via_otp: true,
      daily_reveal_count: 2,
    },
    fulfillmentTracks: ['COURIER_ESCROW'],
    location: {
      latitude: 19.0760,
      longitude: 72.8777,
      city: 'Mumbai',
      pincode: '400001',
      state: 'Maharashtra',
    },
    seller: {
      id: 'usr_882103',
      fullName: 'Venkatesh Tech Hub',
      phoneNumber: '+91 **********', // STRICTLY MASKED IN PUBLIC PAYLOAD
      rawPhone: '+919988776655',
      isVerifiedRetailer: true,
    },
    status: 'ACTIVE',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category');
  const city = searchParams.get('city');

  let filtered = MOCK_LISTINGS_STORE;
  if (category && category !== 'ALL') {
    filtered = filtered.filter((l) => l.category === category);
  }
  if (city) {
    filtered = filtered.filter((l) => l.city.toLowerCase() === city.toLowerCase());
  }

  // Ensure seller phone number is strictly masked before returning
  const sanitizedListings = filtered.map(({ seller, ...rest }) => ({
    ...rest,
    seller: {
      id: seller.id,
      fullName: seller.fullName,
      phoneNumber: '+91 **********', // MASKED FOR PUBLIC SAFETY / OTP WALL
      isVerifiedRetailer: seller.isVerifiedRetailer,
    },
  }));

  return NextResponse.json(sanitizedListings);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      title,
      description,
      price,
      category,
      condition,
      technicalSpecs,
      contactPreferences,
      fulfillmentTracks,
      location,
    } = body;

    // 1. Validate category-specific technical specs
    const validation = validateCategorySpecs(category, technicalSpecs || {});
    if (!validation.valid) {
      return NextResponse.json(
        { error: 'Category technical spec validation failed', details: validation.errors },
        { status: 400 }
      );
    }

    const newListing = {
      id: `IND-PC-${Math.floor(10000 + Math.random() * 90000)}`,
      sellerId: 'usr_current_buyer',
      title,
      description,
      price: Number(price),
      category,
      condition,
      technicalSpecs,
      contactPreferences: {
        phone_call_enabled: contactPreferences?.phone_call_enabled ?? true,
        whatsapp_enabled: contactPreferences?.whatsapp_enabled ?? true,
        in_app_chat_enabled: contactPreferences?.in_app_chat_enabled ?? true,
        use_masked_calling: contactPreferences?.use_masked_calling ?? false,
        call_available_hours: contactPreferences?.call_available_hours || { start: '10:00', end: '20:00' },
      },
      securityMetadata: {
        phone_verified_via_otp: true,
        daily_reveal_count: 0,
      },
      fulfillmentTracks: fulfillmentTracks || ['LOCAL_PICKUP'],
      location: location || {
        latitude: 12.9716,
        longitude: 77.5946,
        city: 'Bengaluru',
        pincode: '560001',
        state: 'Karnataka',
      },
      seller: {
        id: 'usr_current_buyer',
        fullName: 'Verified Seller',
        phoneNumber: '+91 **********',
        rawPhone: '+919876543210',
        isVerifiedRetailer: false,
      },
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    MOCK_LISTINGS_STORE.unshift(newListing);

    return NextResponse.json(newListing, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Failed to create listing' }, { status: 500 });
  }
}
