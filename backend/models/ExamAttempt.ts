import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface ExamAttemptAttributes {
  id?: number;
  studentId: string;
  examId: string;
  startTime: string;
  endTime?: string;
  score?: number;
  responses?: any;
  status: "in-progress" | "submitted" | "graded";
}

export class ExamAttempt extends Model<ExamAttemptAttributes> implements ExamAttemptAttributes {
  public id!: number;
  public studentId!: string;
  public examId!: string;
  public startTime!: string;
  public endTime?: string;
  public score?: number;
  public responses?: any;
  public status!: "in-progress" | "submitted" | "graded";
}

ExamAttempt.init(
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
    examId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    startTime: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    endTime: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    score: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    responses: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("in-progress", "submitted", "graded"),
      allowNull: false,
      defaultValue: "in-progress",
    },
  },
  {
    sequelize,
    modelName: "ExamAttempt",
    tableName: "examAttempts",
    timestamps: true,
  }
);

export const ExamAttemptModel = {
  getByStudent: async (studentId: string) => {
    return await ExamAttempt.findAll({ where: { studentId } });
  }
};
