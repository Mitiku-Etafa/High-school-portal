import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface StudentReportAttributes {
  id?: number;
  studentId: string;
  type: "semester" | "annual" | "conduct";
  date: string;
  content: string;
  generatedBy: string;
}

export class StudentReport extends Model<StudentReportAttributes> implements StudentReportAttributes {
  public id!: number;
  public studentId!: string;
  public type!: "semester" | "annual" | "conduct";
  public date!: string;
  public content!: string;
  public generatedBy!: string;
}

StudentReport.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    studentId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM("semester", "annual", "conduct"),
      allowNull: false,
    },
    date: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    generatedBy: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "StudentReport",
    tableName: "studentReports",
    timestamps: true,
  }
);

export const StudentReportModel = {
  getForStudent: async (studentId: string) => {
    return await StudentReport.findAll({ where: { studentId } });
  }
};
