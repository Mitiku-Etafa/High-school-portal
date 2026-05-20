import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface ExamAttributes {
  id?: number;
  courseId: string;
  title: string;
  type: "midterm" | "final" | "quiz";
  date: string;
  durationMinutes: number;
  totalMarks: number;
}

export class Exam extends Model<ExamAttributes> implements ExamAttributes {
  public id!: number;
  public courseId!: string;
  public title!: string;
  public type!: "midterm" | "final" | "quiz";
  public date!: string;
  public durationMinutes!: number;
  public totalMarks!: number;
}

Exam.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    courseId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM("midterm", "final", "quiz"),
      allowNull: false,
    },
    date: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    durationMinutes: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    totalMarks: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Exam",
    tableName: "exams",
    timestamps: true,
  }
);

export const ExamModel = {
  getByCourse: async (courseId: string) => {
    return await Exam.findAll({ where: { courseId } });
  }
};
