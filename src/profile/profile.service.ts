import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from 'src/models/user.model';

@Injectable()
export class ProfileService {
    constructor(@InjectModel(User) private userModel:typeof User){}

    async getProfile(dto){
        const USER = await this.userModel.findOne({
            where:{
                username:dto.username
            }
        })
        const username = USER?.dataValues.username;
        const email = USER?.dataValues.email;
        const name = USER?.dataValues.name;

        return {username,email,name};
    }
}
