import { Injectable } from '@nestjs/common';
import { Property } from '../models/property.models';
import { InjectModel } from '@nestjs/sequelize';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class PropertiesService {
    constructor(@InjectModel(Property) private properyModel:typeof Property, private jwt:JwtService){}

    async createProperty(dto,token){
        const decoded= await this.jwt.verify(token)
        
        
        await this.properyModel.create({
            title:dto.title,
            description:dto.description,
            pricePerNight:dto.pricePerNight,
            city:dto.city,
            country:dto.country,
            address:dto.address,
            type:dto.type,
            guests:dto.guests,
            bedrooms:dto.bedrooms,
            bathrooms:dto.bathrooms,
            userId:decoded['username']
            
        })
        return 'success';
    }

    async getProperty(){
        const PROPERTIES = await this.properyModel.findAll();
        return PROPERTIES;        
    }

    async getSingleProperty(id){
        const PROPERTY = await this.properyModel.findOne({
            where:{
                id:id
            }
        })
        return PROPERTY;
    }

    async updateProperty(dto, id, token){
        const decoded = await this.jwt.decode(token);
        const PROPERTY = await this.properyModel.findOne({
            where:{id:id}
        })
        if(!PROPERTY) return null;
        if (PROPERTY.dataValues.userId === id ) {

            
            await this.properyModel.update(dto,{
                where:{id}
            });   
            return {status:200, message:"update successfully"};
        }

        

    }

    async deleteProperty(id,token){
        const decoded = await this.jwt.verify(token);
        const property = await this.properyModel.findOne({where:{id:id}})
        console.log(decoded, property?.dataValues.id)
        if(decoded['username'] === property?.dataValues.userId) {
            await this.properyModel.destroy({where:{id}})
            return {status:200, message:"property deleted"};
        }
        
    }

    async checkAvailable(id){
        const PROPERTY = await this.properyModel.findOne({where:{id:id}});
        if (PROPERTY === null) return {status:500, message:"some error occured"}

        if(PROPERTY.dataValues.isAvailable === true)return true;
        else return false;
    }
}
