import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface GradeAttributes {
  id?: number;
  studentId: string;
  courseId: string;
  teacherId: string;
  grade: string;
  score: number;
  semester: string;
  status: "pending" | "approved";
}

export class Grade extends Model<GradeAttributes> implements GradeAttributes {
  public id!: number;
  public studentId!: string;
  public courseId!: string;
  public teacherId!: string;
  public grade!: string;
  public score!: number;
  public semester!: string;
  public status!: "pending" | "approved";
}

Grade.init(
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
    courseId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    teacherId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    grade: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    score: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    semester: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("pending", "approved"),
      allowNull: false,
      defaultValue: "pending",
    },
  },
  {
    sequelize,
    modelName: "Grade",
    tableName: "grades",
    timestamps: true,
  }
);

export const GradeModel = {
  getByStudent: async (studentId: string, semester?: string) => {
    const where: any = { studentId };
    if (semester) {
      where.semester = semester;
    }
    return await Grade.findAll({ where });
  }
};
