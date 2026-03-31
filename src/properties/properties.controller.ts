import { Controller,Post,Body , Get,Req, Query, Patch, Param, Delete} from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { PropertyDto } from './property.dto';
import type {Request} from  'express';
import { UpdatePropertyDto } from './updateProperty.dto';

//docker upudatescls

@Controller('properties')
export class PropertiesController {
    constructor(private readonly propertiesService:PropertiesService){}

    @Post('create')

    async CreateProperty(@Body() dto:PropertyDto, @Req() req:Request){
        const token = req.cookies['token'];
        
        return await this.propertiesService.createProperty(dto,token);
    }

    @Get('get')
    async GetProperty( ){
        return await this.propertiesService.getProperty()
    }

    @Get('GetSingle')
    async GetSingle(@Query('id') id){
        return await this.propertiesService.getSingleProperty(id);
    }

    @Patch(":id")

    async UpdateProperty(@Param('id') id:string, @Body() dto:UpdatePropertyDto, @Req() req:Request){
        const token = req.cookies['token'];

         return await this.propertiesService.updateProperty(dto,Number(id),token)

    }

    @Delete(":id")
    async DeleteProperty(@Param('id') id:number, @Req() req:Request){
        const token = req.cookies['token'];
        return await this.propertiesService.deleteProperty(id,token);
    }

    @Get("isAvailable/:id")
    async checkAvailibity(@Param('id') id:number){
        return await this.propertiesService.checkAvailable(id);
    } 
}
