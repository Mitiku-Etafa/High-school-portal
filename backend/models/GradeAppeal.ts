import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface GradeAppealAttributes {
  id?: number;
  gradeId: string;
  studentId: string;
  reason: string;
  status: "pending" | "reviewed" | "resolved" | "rejected";
  teacherComments?: string;
  adminComments?: string;
}

export class GradeAppeal extends Model<GradeAppealAttributes> implements GradeAppealAttributes {
  public id!: number;
  public gradeId!: string;
  public studentId!: string;
  public reason!: string;
  public status!: "pending" | "reviewed" | "resolved" | "rejected";
  public teacherComments?: string;
  public adminComments?: string;
}

GradeAppeal.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    gradeId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    studentId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    reason: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("pending", "reviewed", "resolved", "rejected"),
      allowNull: false,
      defaultValue: "pending",
    },
    teacherComments: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    adminComments: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "GradeAppeal",
    tableName: "gradeAppeals",
    timestamps: true,
  }
);

export const GradeAppealModel = {
  getForStudent: async (studentId: string) => {
    return await GradeAppeal.findAll({ where: { studentId } });
  }
};
