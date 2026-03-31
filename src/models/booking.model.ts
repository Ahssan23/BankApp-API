import { Table, Column,Model,DataType, AllowNull } from "sequelize-typescript";

interface BookingCreationAttrs{
  propertyId:number,
  userId:number,
  days:number,
  status:string

}



@Table({tableName:'booking', timestamps:true})

export class Booking extends Model<Booking, BookingCreationAttrs> {
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  propertyId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  userId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  days: number;

  @Column({
    type:DataType.STRING,
    allowNull:false,
    
  })
  status:string;

}
