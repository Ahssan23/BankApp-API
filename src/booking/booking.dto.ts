import {IsString, IsNumber, isNumber} from 'class-validator';



export class BookingDto{


    @IsNumber()
    propertyId:number

    @IsNumber()
    days:number

};

