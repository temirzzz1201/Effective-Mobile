import { Model, DataTypes, Optional } from "sequelize";
import { sequelize } from "../config/config";

export interface UserAttributes {
  id: number;
  fullName: string;
  birthDate: Date;
  email: string;
  password: string;
  role: "admin" | "user";
  isActive: boolean;
}

interface UserCreationAttributes extends Optional<
  UserAttributes,
  "id" | "role" | "isActive"
> {}

export class User
  extends Model<UserAttributes, UserCreationAttributes>
  implements UserAttributes
{
  public id!: number;
  public fullName!: string;
  public birthDate!: Date;
  public email!: string;
  public password!: string;
  public role!: "admin" | "user";
  public isActive!: boolean;
}

User.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    fullName: { type: DataTypes.STRING, allowNull: false },

    birthDate: { type: DataTypes.DATEONLY, allowNull: false },

    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },

    password: { type: DataTypes.STRING, allowNull: false },

    role: {
      type: DataTypes.ENUM("admin", "user"),
      defaultValue: "user",
    },

    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: "users",
  },
);
