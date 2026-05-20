import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface StudentAttributes {
  userId: string;
  email: string;
  password: string;
  displayName?: string;
  studentId: string;
  departmentId?: string;
  department?: string;
  academicYear?: string;
  semester?: string;
  year?: string;
  gpa?: number;
  academicStanding?: string;
  emergencyContact?: string;
  advisorId?: string;
  advisorName?: string;
}

export class Student extends Model<StudentAttributes> implements StudentAttributes {
  public userId!: string;
  public email!: string;
  public password!: string;
  public displayName?: string;
  public studentId!: string;
  public departmentId?: string;
  public academicYear?: string;
  public semester?: string;
  public year?: string;
  public gpa?: number;
  public academicStanding?: string;
  public emergencyContact?: string;
  public advisorId?: string;
  public advisorName?: string;
}

Student.init(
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
    studentId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    departmentId: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    department: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    academicYear: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    semester: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    year: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    gpa: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    academicStanding: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    emergencyContact: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    advisorId: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    advisorName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Student",
    tableName: "students",
    timestamps: true,
  }
);

export const StudentModel = {
  getAll: async () => {
    return await Student.findAll({
      order: [["createdAt", "DESC"]],
      attributes: ["userId", "email", "displayName", "studentId"]
    });
  },
  getByUserId: async (userId: string) => {
    return await Student.findByPk(userId);
  },
  getByStudentId: async (studentId: string) => {
    return await Student.findOne({ where: { studentId } });
  },
  getByEmail: async (email: string) => {
    return await Student.findOne({ where: { email } });
  }
};
