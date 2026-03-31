import { Table, Column,Model,DataType } from "sequelize-typescript";

interface ReviewsCreationAttr{
  userId:number,
  bookingId:number,
  propertyId:number,
  rating:number,
  comment:string 
}



@Table({tableName:'reviews', timestamps:true})

export class Reviews extends Model<Reviews, ReviewsCreationAttr> {
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  userId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  bookingId: number;

   @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  propertyId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    unique: true,
  })
  comment: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  rating: number;
}
