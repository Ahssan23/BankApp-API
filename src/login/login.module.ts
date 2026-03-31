import { Module } from '@nestjs/common';
import { LoginController } from './login.controller';
import { LoginService } from './login.service';
import { Sequelize } from 'sequelize';
import { SequelizeModule } from '@nestjs/sequelize';
import {User} from "../models/user.model";
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';


@Module({
  imports:[
    ConfigModule.forRoot({isGlobal:true}),
    JwtModule.register({secret:"supersecet",
    signOptions:{expiresIn:"1h"}
  }),
    SequelizeModule.forFeature([User])
  ],
  controllers: [LoginController],
  providers: [LoginService]
})
export class LoginModule {}
