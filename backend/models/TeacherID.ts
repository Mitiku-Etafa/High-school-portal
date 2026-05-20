import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface TeacherIDAttributes {
  teacherId: string;
  cardCode: string;
  issuedAt: string;
  expiresAt: string;
  status: "active" | "suspended" | "expired";
}

export class TeacherID extends Model<TeacherIDAttributes> implements TeacherIDAttributes {
  public teacherId!: string;
  public cardCode!: string;
  public issuedAt!: string;
  public expiresAt!: string;
  public status!: "active" | "suspended" | "expired";
}

TeacherID.init(
  {
    teacherId: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    cardCode: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    issuedAt: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    expiresAt: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("active", "suspended", "expired"),
      allowNull: false,
      defaultValue: "active",
    },
  },
  {
    sequelize,
    modelName: "TeacherID",
    tableName: "teacherIDs",
    timestamps: true,
  }
);

export const TeacherIDModel = {
  getForTeacher: async (teacherId: string) => {
    return await TeacherID.findByPk(teacherId);
  }
};
