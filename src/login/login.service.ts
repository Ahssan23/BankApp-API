import {  Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from '../models/user.model';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from "bcrypt";
import {Op} from "sequelize";


@Injectable()
export class LoginService {
            constructor(@InjectModel(User) private userModel:typeof User, private jwt :JwtService){}

    async login(dto){
        // finding user account
        const CREDENTIALS = await this.userModel.findOne({
            where:{
                [Op.or]:[
                    {username:dto.username},
                    {email:dto.username}
                ]
            }
            })
        // comparing password
        if(CREDENTIALS === null || CREDENTIALS === undefined) return {status:401, message:"wrong username"}

        
        if(CREDENTIALS != undefined){
            const isMatch = await bcrypt.compare(dto.password, CREDENTIALS?.dataValues.password);
            if (isMatch === false) return {status:401, message:"wrong passwords"}
           const USER_ID = await this.userModel.findOne({
            where:{
                [Op.or]:[
                    {username:dto.username},
                    {email:dto.username}
                ]
            }
            })

            const payload = {username:USER_ID?.dataValues.id};
            const jwt = await this.jwt.sign(payload);

            return {status:200, message:"login successfull", jwt};
        }
        }
}
