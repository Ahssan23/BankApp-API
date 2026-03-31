import { Table, Column,Model,DataType } from "sequelize-typescript";

interface UserCreationAttrs{
  name:string,
  username:string,
  email:string,
  password:string,
  type:string 
}



@Table({tableName:'users', timestamps:true})

export class User extends Model<User, UserCreationAttrs> {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  username: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

   @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  type: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  email: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  password: string;
}
