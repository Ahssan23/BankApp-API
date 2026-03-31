import { Module } from '@nestjs/common';
import { SignupController } from './signup.controller';
import { SignupService } from './signup.service';
import { User } from '../models/user.model';
import { SequelizeModule } from '@nestjs/sequelize';


@Module({
  imports:[
    SequelizeModule.forFeature([User])],
  controllers: [SignupController],
  providers:[SignupService
  ]
})
export class SignupModule {}
