import { NextResponse } from 'next/server';

export const runtime = 'edge';

// Mock in-memory Safe Swap Points database
const MOCK_SAFE_SWAP_POINTS = [
  {
    id: 'ssp_sp_road',
    name: 'FixIT Tech Lab - Safe Swap Point',
    address: '#42, SP Road, Hardware Hub',
    city: 'Bengaluru',
    pincode: '560002',
    state: 'Karnataka',
    latitude: 12.9658,
    longitude: 77.5815,
    isVerified: true,
  },
  {
    id: 'ssp_nehru_place',
    name: 'Nehru Place Hardware Hub Point',
    address: 'Shop 104, Nehru Place Market',
    city: 'Delhi',
    pincode: '110019',
    state: 'Delhi',
    latitude: 28.5494,
    longitude: 77.2517,
    isVerified: true,
  },
  {
    id: 'ssp_lamington_road',
    name: 'Lamington Road Swap Station',
    address: 'Grant Road, Lamington Road',
    city: 'Mumbai',
    pincode: '400007',
    state: 'Maharashtra',
    latitude: 18.9616,
    longitude: 72.8172,
    isVerified: true,
  },
];

export async function GET() {
  return NextResponse.json(MOCK_SAFE_SWAP_POINTS);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, address, city, pincode, state, latitude, longitude } = body;

    if (!name || !address || !city) {
      return NextResponse.json({ error: 'Name, address, and city are required' }, { status: 400 });
    }

    const newPoint = {
      id: `ssp_${Date.now()}`,
      name,
      address,
      city,
      pincode: pincode || '560001',
      state: state || 'Karnataka',
      latitude: Number(latitude) || 12.9716,
      longitude: Number(longitude) || 77.5946,
      isVerified: true,
    };

    MOCK_SAFE_SWAP_POINTS.push(newPoint);

    return NextResponse.json(newPoint, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Failed to add Safe Swap Point' }, { status: 500 });
  }
}
