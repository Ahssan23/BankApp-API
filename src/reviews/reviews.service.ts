import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Reviews } from 'src/models/reviews.model';
import { JwtService } from '@nestjs/jwt';
import { Booking } from '../models/booking.model';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectModel(Reviews) private reviewModel: typeof Reviews,
    @InjectModel(Booking) private bookingModel: typeof Booking,
    private jwt: JwtService
  ) {}

  async SubmitReview(dto, token) {
    try {
      const decoded = await this.jwt.verify(token);
      console.log(decoded)

      const getBooking = await this.bookingModel.findOne({
        where: {
          userId: decoded['username'],
        },
      });

      return getBooking;
    } catch (err) {
      if(err.name === "TokenExpiredError") return {status:401}
      else return {status:500}
    }

  }
}