import { Module } from '@nestjs/common';
import { ListingsService } from './listings.service';
import { ListingsController } from './listings.controller';
import { UsersModule } from '../users/users.module';
import { FirebaseService } from '../auth/firebase.service';

@Module({
  imports: [UsersModule],
  controllers: [ListingsController],
  providers: [ListingsService, FirebaseService],
  exports: [ListingsService],
})
export class ListingsModule {}
