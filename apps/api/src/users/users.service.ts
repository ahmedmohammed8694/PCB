import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { prisma, UserRole, KycStatus } from '@pcb/database';
import { ContactRevealStatus } from '@pcb/shared-types';

@Injectable()
export class UsersService {
  async findOrCreateByPhone(params: {
    firebaseUid: string;
    phoneNumber: string;
    fullName?: string;
  }) {
    const { firebaseUid, phoneNumber, fullName } = params;

    let user = await prisma.user.findUnique({
      where: { firebaseUid },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          firebaseUid,
          phoneNumber,
          fullName: fullName || null,
          role: UserRole.BUYER,
          kycStatus: KycStatus.NOT_STARTED,
          isVerifiedRetailer: false,
          dailyRevealCount: 0,
        },
      });
    }

    return user;
  }

  async findById(id: string) {
    const user = await prisma.user.findUnique({
      where: { id },
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  /**
   * Enforces the 10-reveals-per-24h rate limit rule for seller contact info
   */
  async checkAndIncrementRevealLimit(userId: string): Promise<ContactRevealStatus> {
    const MAX_REVEALS_PER_DAY = 10;
    const user = await this.findById(userId);
    const now = new Date();

    let revealCount = user.dailyRevealCount;
    let lastReset = user.lastRevealResetAt ? new Date(user.lastRevealResetAt) : null;

    // Reset counter if 24 hours have passed since last reset
    if (!lastReset || now.getTime() - lastReset.getTime() > 24 * 60 * 60 * 1000) {
      revealCount = 0;
      lastReset = now;
    }

    if (revealCount >= MAX_REVEALS_PER_DAY) {
      const nextReset = new Date(lastReset.getTime() + 24 * 60 * 60 * 1000);
      return {
        allowed: false,
        revealsRemaining: 0,
        resetAt: nextReset,
      };
    }

    // Increment count
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        dailyRevealCount: revealCount + 1,
        lastRevealResetAt: lastReset,
      },
    });

    const remaining = MAX_REVEALS_PER_DAY - updatedUser.dailyRevealCount;
    const resetAt = new Date(lastReset.getTime() + 24 * 60 * 60 * 1000);

    return {
      allowed: true,
      revealsRemaining: remaining,
      resetAt,
    };
  }
}
