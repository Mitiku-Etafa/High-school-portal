import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface ParentAttributes {
  userId: string;
  email: string;
  password: string;
  displayName?: string;
  linkedStudentIds: string[];
  emergencyContact?: string;
}

export class Parent extends Model<ParentAttributes> implements ParentAttributes {
  public userId!: string;
  public email!: string;
  public password!: string;
  public displayName?: string;
  public linkedStudentIds!: string[];
  public emergencyContact?: string;
}

Parent.init(
  {
    userId: {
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
    linkedStudentIds: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    emergencyContact: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Parent",
    tableName: "parents",
    timestamps: true,
  }
);

export const ParentModel = {
  getById: async (id: string) => {
    return await Parent.findByPk(id);
  },
  getByEmail: async (email: string) => {
    return await Parent.findOne({ where: { email } });
  }
};
