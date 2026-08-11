import { NextResponse } from 'next/server';

export const runtime = 'edge';

// Haversine formula to compute distance in km between two lat/lng points
function calculateHaversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const lat = parseFloat(searchParams.get('lat') || '12.9716');
  const lng = parseFloat(searchParams.get('lng') || '77.5946');
  const radiusKm = parseFloat(searchParams.get('radiusKm') || '15');
  const category = searchParams.get('category');

  const mockListings = [
    {
      id: 'IND-PC-99104',
      title: 'AMD Ryzen 7 5800X3D Processor (AM4 Socket)',
      price: 19500,
      category: 'CPU',
      condition: 'PRE_OWNED',
      realLat: 12.9716,
      realLng: 77.5946,
      // 500m Deterministic Fuzzy Offset for Privacy
      fuzzyLatitude: 12.9742,
      fuzzyLongitude: 77.5971,
      city: 'Bengaluru',
      pincode: '560001',
      fulfillmentTracks: ['LOCAL_PICKUP', 'COURIER_ESCROW'],
    },
    {
      id: 'IND-PC-99105',
      title: 'NVIDIA RTX 4070 Ti Super 16GB GDDR6X',
      price: 68500,
      category: 'GPU',
      condition: 'OPEN_BOX',
      realLat: 12.9800,
      realLng: 77.6000,
      fuzzyLatitude: 12.9831,
      fuzzyLongitude: 77.6025,
      city: 'Bengaluru',
      pincode: '560008',
      fulfillmentTracks: ['COURIER_ESCROW'],
    },
  ];

  // Filter listings by spatial radius & category
  const results = mockListings
    .map((listing) => {
      const distanceKm = calculateHaversineDistance(
        lat,
        lng,
        listing.realLat,
        listing.realLng
      );
      return {
        ...listing,
        distanceKm: Math.round(distanceKm * 10) / 10,
      };
    })
    .filter((l) => l.distanceKm <= radiusKm)
    .filter((l) => (!category || category === 'ALL' ? true : l.category === category));

  // Sanitize response to omit real exact coordinates
  const sanitizedResults = results.map(({ realLat, realLng, ...rest }) => rest);

  return NextResponse.json({
    searchCenter: { lat, lng, radiusKm },
    totalResults: sanitizedResults.length,
    listings: sanitizedResults,
  });
}
