import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface TeacherAttributes {
  userId: string;
  email: string;
  password: string;
  displayName?: string;
  departmentId?: string;
  isApproved: boolean;
}

export class Teacher extends Model<TeacherAttributes> implements TeacherAttributes {
  public userId!: string;
  public email!: string;
  public password!: string;
  public displayName?: string;
  public departmentId?: string;
  public isApproved!: boolean;
}

Teacher.init(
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
    departmentId: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    isApproved: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize,
    modelName: "Teacher",
    tableName: "teachers",
    timestamps: true,
  }
);

export const TeacherModel = {
  getById: async (id: string) => {
    return await Teacher.findByPk(id);
  },
  getByEmail: async (email: string) => {
    return await Teacher.findOne({ where: { email } });
  }
};
