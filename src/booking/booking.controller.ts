    import { Body, Controller ,Get,Param,Patch,Post, Req} from '@nestjs/common';
    import { BookingService } from './booking.service';
    import { BookingDto } from './booking.dto';
    import type { Request } from 'express';


    @Controller('booking')
    export class BookingController {
        constructor(private bookingService:BookingService){}

        @Post("create")
        async createBooking(@Body() dto:BookingDto, @Req() req:Request){
            const token = req.cookies['token'];
            console.log(token);

            return await this.bookingService.createBooking(token,dto);
        }

        @Get('BookingUser')
        async getBooking(@Req() req:Request){
            const token = req.cookies['token'];
            return await this.bookingService.getBooking(token);
        }
        
        @Get("propertyBookings/:id")
        async PropertyBookings(@Param('id') id:number, @Req() req:Request){
            
            return await this.bookingService.propertyBookings(id);

        }

        // @Patch()
        // async updateBooking()
        

    }
