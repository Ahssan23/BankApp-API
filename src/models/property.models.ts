import { Table, Column, Model, DataType } from 'sequelize-typescript';

interface PropertyCreationAttrs {
  title: string;
  description: string;
  pricePerNight: number;
  city: string;
  country: string;
  address: string;
  type: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  userId:number;
}

@Table({ tableName: 'properties', timestamps: true })
export class Property extends Model<Property, PropertyCreationAttrs> {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  title: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  description: string;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  pricePerNight: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  city: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  country: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  address: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  type: string; // apartment, house, villa, etc.

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  guests: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  bedrooms: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  bathrooms: number;

  @Column({
    type: DataType.JSON, // works in MySQL & Postgres
    allowNull: true,
  })
  amenities: string[];

  @Column({
    type: DataType.JSON,
    allowNull: true,
  })
  images: string[];

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: true,
  })
  isAvailable: boolean;


   @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  userId: number; // <-- the person who posted this property

}