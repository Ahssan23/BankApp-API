import {IsString,IsNumber, IsEmail, IsISBN, isString} from 'class-validator';



export class reviewsDto{
    @IsNumber()
    propertyId: number
    
    @IsNumber()
    rating:number

    @IsString()
    comment:string



};

