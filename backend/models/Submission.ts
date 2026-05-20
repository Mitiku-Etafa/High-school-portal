import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface SubmissionAttributes {
  id?: number;
  assignmentId: string;
  studentId: string;
  content?: string;
  fileUrl?: string;
  submittedAt: string;
  grade?: number;
  feedback?: string;
}

export class Submission extends Model<SubmissionAttributes> implements SubmissionAttributes {
  public id!: number;
  public assignmentId!: string;
  public studentId!: string;
  public content?: string;
  public fileUrl?: string;
  public submittedAt!: string;
  public grade?: number;
  public feedback?: string;
}

Submission.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    assignmentId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    studentId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    fileUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    submittedAt: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    grade: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    feedback: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Submission",
    tableName: "submissions",
    timestamps: true,
  }
);

export const SubmissionModel = {
  getForAssignment: async (assignmentId: string) => {
    return await Submission.findAll({ where: { assignmentId } });
  }
};
