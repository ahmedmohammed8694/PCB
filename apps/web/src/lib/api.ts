import { ListingDto, ContactRevealStatus } from '@pcb/shared-types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export async function fetchListings(category?: string, city?: string): Promise<ListingDto[]> {
  const url = new URL(`${API_BASE_URL}/listings`);
  if (category) url.searchParams.append('category', category);
  if (city) url.searchParams.append('city', city);

  const res = await fetch(url.toString(), { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch listings');
  return res.json();
}

export async function fetchListingById(id: string): Promise<ListingDto> {
  const res = await fetch(`${API_BASE_URL}/listings/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Listing not found');
  return res.json();
}

export async function requestContactReveal(token: string): Promise<ContactRevealStatus> {
  const res = await fetch(`${API_BASE_URL}/users/me/reveal-limit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error('Failed to reveal contact information');
  return res.json();
}
