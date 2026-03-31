import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/sequelize';
import { Booking } from 'src/models/booking.model';
import { BookingModule } from './booking.module';

@Injectable()
export class BookingService {
    constructor(@InjectModel(Booking) private bookingModel: typeof Booking, private jwt:JwtService){}

    async createBooking(token, dto){
        const decode = await this.jwt.verify(token)
        await this.bookingModel.create({
            userId:decode['username'],
            propertyId:dto.propertyId,
            days:dto.days,
            status:"pending"
        })
        return 'success';
    }

    async getBooking(token){
        const decoded = await this.jwt.verify(token);
        const BOOKING = await this.bookingModel.findAll({
            where:{userId:decoded['username']}
        })
        return BOOKING;
    }

    async propertyBookings(id){
        const BOOKING = await this.bookingModel.findOne({
            where:{
                id:id
            }
        })
        return BOOKING;
    }
}
