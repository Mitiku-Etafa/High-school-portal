import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface TeacherAssignmentAttributes {
  id?: number;
  teacherId: string;
  courseId: string;
  semester: string;
  role: "lead" | "assistant";
}

export class TeacherAssignment extends Model<TeacherAssignmentAttributes> implements TeacherAssignmentAttributes {
  public id!: number;
  public teacherId!: string;
  public courseId!: string;
  public semester!: string;
  public role!: "lead" | "assistant";
}

TeacherAssignment.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    teacherId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    courseId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    semester: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("lead", "assistant"),
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "TeacherAssignment",
    tableName: "teacherAssignments",
    timestamps: true,
  }
);

export const TeacherAssignmentModel = {
  getForTeacher: async (teacherId: string) => {
    return await TeacherAssignment.findAll({ where: { teacherId } });
  }
};
