import {IsString, IsEmail, IsISBN, isString} from 'class-validator';



export class CreateUserDto{
    @IsString()
    username:string

    @IsString()
    name:string

    @IsString()
    type:string;

    @IsEmail()
    email:string

    
    @IsString()
    password:string


};

