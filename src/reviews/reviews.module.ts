import { Module } from '@nestjs/common';
import { ReviewsController } from './reviews.controller';
import { ReviewsService } from './reviews.service';
import { Reviews } from '../models/reviews.model';
import { Booking } from '../models/booking.model';
import { JwtModule } from '@nestjs/jwt';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports :[SequelizeModule.forFeature([Reviews])
  ,SequelizeModule.forFeature([Booking]),
JwtModule.register({secret:"supersecet"})
],
  controllers: [ReviewsController],
  providers: [ReviewsService]
})
export class ReviewsModule {}
