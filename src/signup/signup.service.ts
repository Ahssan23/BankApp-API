import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from '../models/user.model';
import * as bcrypt from "bcrypt";
import { ConfigService } from '@nestjs/config';


@Injectable()
export class SignupService {
        constructor(@InjectModel(User) private userModel:typeof User, private config :ConfigService){}
    async createUser(body){
        try{

            // storing credentials into database
            const salts = 10;
            const hash = await bcrypt.hash(body.password, salts);
            // console.log(hash)
            
             await this.userModel.create({
                name:body.name,
                username:body.username,
                password:hash,
                email:body.email,
                type:body.type
            });
          
            return {status:200, message:"user created successfully"};
        }catch(err){
            console.log(err)
            return {status:400, message:"user not created"};
        }

    }
}
