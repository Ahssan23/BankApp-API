import {IsString} from 'class-validator';



export class ProfileDto{
    @IsString()
    username:string

};

