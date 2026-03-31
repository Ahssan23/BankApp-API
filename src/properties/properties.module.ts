import { Module } from '@nestjs/common';
import { PropertiesController } from './properties.controller';
import { PropertiesService } from './properties.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Property } from 'src/models/property.models';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports:[SequelizeModule.forFeature([Property]),
  JwtModule.register({secret:"supersecet"})

],
  controllers: [PropertiesController],
  providers: [PropertiesService]
})
export class PropertiesModule {}
