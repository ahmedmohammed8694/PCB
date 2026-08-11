import { Injectable, NotFoundException } from '@nestjs/common';
import { prisma, ListingCategory, ListingCondition, FulfillmentTrack, ListingStatus } from '@pcb/database';
import { CreateListingInput } from '@pcb/shared-types';

@Injectable()
export class ListingsService {
  async createListing(sellerId: string, input: CreateListingInput) {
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
    } = input;

    // Standard initial security metadata
    const securityMetadata = {
      phone_verified_via_otp: true,
      daily_reveal_count: 0,
    };

    const listing = await prisma.listing.create({
      data: {
        sellerId,
        title,
        description,
        price,
        category: category as ListingCategory,
        condition: condition as ListingCondition,
        technicalSpecs: technicalSpecs as any,
        contactPreferences: contactPreferences as any,
        securityMetadata: securityMetadata as any,
        fulfillmentTracks: fulfillmentTracks as FulfillmentTrack[],
        latitude: location.latitude,
        longitude: location.longitude,
        city: location.city,
        pincode: location.pincode,
        state: location.state,
        status: ListingStatus.ACTIVE,
      },
    });

    return listing;
  }

  async findAll(params?: { category?: ListingCategory; city?: string }) {
    const where: any = { status: ListingStatus.ACTIVE };
    if (params?.category) where.category = params.category;
    if (params?.city) where.city = params.city;

    return prisma.listing.findMany({
      where,
      include: {
        seller: {
          select: {
            id: true,
            fullName: true,
            isVerifiedRetailer: true,
            kycStatus: true,
            createdAt: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const listing = await prisma.listing.findUnique({
      where: { id },
      include: {
        seller: {
          select: {
            id: true,
            fullName: true,
            phoneNumber: true,
            isVerifiedRetailer: true,
            kycStatus: true,
            createdAt: true,
          },
        },
      },
    });

    if (!listing) throw new NotFoundException('Listing not found');
    return listing;
  }
}
