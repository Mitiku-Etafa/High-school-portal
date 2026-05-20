import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface AttendanceAttributes {
  id?: number;
  studentId: string;
  courseId: string;
  date: string;
  status: "present" | "absent";
}

export class Attendance extends Model<AttendanceAttributes> implements AttendanceAttributes {
  public id!: number;
  public studentId!: string;
  public courseId!: string;
  public date!: string;
  public status!: "present" | "absent";
}

Attendance.init(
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
    date: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("present", "absent"),
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Attendance",
    tableName: "attendance",
    timestamps: true,
  }
);

export const AttendanceModel = {
  record: async (data: AttendanceAttributes) => {
    return await Attendance.create(data);
  },
  getForStudent: async (studentId: string, courseId?: string) => {
    const where: any = { studentId };
    if (courseId) {
      where.courseId = courseId;
    }
    return await Attendance.findAll({ where });
  }
};
