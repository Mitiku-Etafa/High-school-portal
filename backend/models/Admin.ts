import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface AdminAttributes {
  id: string;
  email: string;
  password: string;
  displayName?: string;
  lastLogin?: string;
}

export class Admin extends Model<AdminAttributes> implements AdminAttributes {
  public id!: string;
  public email!: string;
  public password!: string;
  public displayName?: string;
  public lastLogin?: string;
}

Admin.init(
  {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    displayName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    lastLogin: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Admin",
    tableName: "admins",
    timestamps: true,
  }
);

export const AdminModel = {
  getById: async (id: string) => {
    return await Admin.findByPk(id);
  },
  getByEmail: async (email: string) => {
    return await Admin.findOne({ where: { email } });
  }
};
