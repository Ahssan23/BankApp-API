import { Module } from '@nestjs/common';
import { SignupModule } from './signup/signup.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './models/user.model';
import { ConfigModule } from '@nestjs/config';
import { LoginModule } from './login/login.module';
import { ProfileModule } from './profile/profile.module';
import { PropertiesModule } from './properties/properties.module';
import { BookingModule } from './booking/booking.module';
import { ReviewsModule } from './reviews/reviews.module';

@Module({
  imports: [SequelizeModule.forRoot({
    dialect:'postgres',
    host:'localhost',
    port :5432,
    username:'postgres',
    password:'root',
    database:'airbnb_nestjs',
    autoLoadModels:true,
    synchronize:true,
    logging:true
  })  ,
  ConfigModule.forRoot({isGlobal:true}),
    SignupModule,
    LoginModule,
    ProfileModule,
    PropertiesModule,
    BookingModule,
    ReviewsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
