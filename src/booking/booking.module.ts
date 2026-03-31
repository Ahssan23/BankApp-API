import { Module } from '@nestjs/common';
import { BookingService } from './booking.service';
import { BookingController } from './booking.controller';
import { JwtModule } from '@nestjs/jwt';
import { Booking } from '../models/booking.model';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports :[
    SequelizeModule.forFeature([Booking]),
    JwtModule.register({
    secret:'supersecet'
  })],
  providers: [BookingService],
  controllers: [BookingController]
})
export class BookingModule {}
