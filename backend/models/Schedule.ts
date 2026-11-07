import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface ScheduleAttributes {
  id?: number;
  courseId: string;
  teacherId: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  room: string;
}

export class Schedule extends Model<ScheduleAttributes> implements ScheduleAttributes {
  public id!: number;
  public courseId!: string;
  public teacherId!: string;
  public dayOfWeek!: string;
  public startTime!: string;
  public endTime!: string;
  public room!: string;
}

Schedule.init(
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
    teacherId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    dayOfWeek: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    startTime: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    endTime: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    room: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Schedule",
    tableName: "schedules",
    timestamps: true,
  }
);

export const ScheduleModel = {
  getAll: async () => {
    return await Schedule.findAll();
  },
  getForTeacher: async (teacherId: string) => {
    return await Schedule.findAll({ where: { teacherId } });
  },
  getForCourse: async (courseId: string) => {
    return await Schedule.findAll({ where: { courseId } });
  }
};
