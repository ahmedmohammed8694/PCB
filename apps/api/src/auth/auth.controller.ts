import { Controller, Post, UseGuards, Req, Body } from '@nestjs/common';
import { FirebaseAuthGuard } from './firebase-auth.guard';
import { UsersService } from '../users/users.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly usersService: UsersService) {}

  @Post('session')
  @UseGuards(FirebaseAuthGuard)
  async handleSession(@Req() req: any, @Body() body: { fullName?: string }) {
    const { uid, phoneNumber } = req.user;
    
    // Auto-provision or fetch user record in database
    const user = await this.usersService.findOrCreateByPhone({
      firebaseUid: uid,
      phoneNumber,
      fullName: body?.fullName,
    });

    return {
      message: 'Authentication successful',
      user,
    };
  }
}
