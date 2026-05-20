import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface QuestionAttributes {
  id?: number;
  examId: string;
  text: string;
  type: "multiple-choice" | "true-false" | "essay";
  options?: string[];
  correctAnswer?: string;
  points: number;
}

export class Question extends Model<QuestionAttributes> implements QuestionAttributes {
  public id!: number;
  public examId!: string;
  public text!: string;
  public type!: "multiple-choice" | "true-false" | "essay";
  public options?: string[];
  public correctAnswer?: string;
  public points!: number;
}

Question.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    examId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    text: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM("multiple-choice", "true-false", "essay"),
      allowNull: false,
    },
    options: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    correctAnswer: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    points: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Question",
    tableName: "questions",
    timestamps: true,
  }
);

export const QuestionModel = {
  getForExam: async (examId: string) => {
    return await Question.findAll({ where: { examId } });
  }
};
