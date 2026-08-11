import { Controller, Get, Post, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { FirebaseAuthGuard } from '../auth/firebase-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @UseGuards(FirebaseAuthGuard)
  async getProfile(@Req() req: any) {
    const { uid } = req.user;
    return this.usersService.findOrCreateByPhone({ firebaseUid: uid, phoneNumber: req.user.phoneNumber });
  }

  @Post('me/reveal-limit')
  @UseGuards(FirebaseAuthGuard)
  async consumeContactReveal(@Req() req: any) {
    const user = await this.usersService.findOrCreateByPhone({ firebaseUid: req.user.uid, phoneNumber: req.user.phoneNumber });
    return this.usersService.checkAndIncrementRevealLimit(user.id);
  }
}
