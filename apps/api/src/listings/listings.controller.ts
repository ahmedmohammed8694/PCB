import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { ListingsService } from './listings.service';
import { FirebaseAuthGuard } from '../auth/firebase-auth.guard';
import { UsersService } from '../users/users.service';
import { ListingCategory } from '@pcb/database';
import { CreateListingInput } from '@pcb/shared-types';

@Controller('listings')
export class ListingsController {
  constructor(
    private readonly listingsService: ListingsService,
    private readonly usersService: UsersService,
  ) {}

  @Get()
  async findAll(
    @Query('category') category?: ListingCategory,
    @Query('city') city?: string,
  ) {
    return this.listingsService.findAll({ category, city });
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.listingsService.findOne(id);
  }

  @Post()
  @UseGuards(FirebaseAuthGuard)
  async create(@Req() req: any, @Body() body: CreateListingInput) {
    const user = await this.usersService.findOrCreateByPhone({
      firebaseUid: req.user.uid,
      phoneNumber: req.user.phoneNumber,
    });

    return this.listingsService.createListing(user.id, body);
  }
}
