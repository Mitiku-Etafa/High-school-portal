import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface ClassSessionAttributes {
  id?: number;
  scheduleId?: string;
  courseId: string;
  date: string;
  room: string;
  topic?: string;
}

export class ClassSession extends Model<ClassSessionAttributes> implements ClassSessionAttributes {
  public id!: number;
  public scheduleId?: string;
  public courseId!: string;
  public date!: string;
  public room!: string;
  public topic?: string;
}

ClassSession.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    scheduleId: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    courseId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    date: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    room: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    topic: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "ClassSession",
    tableName: "classSessions",
    timestamps: true,
  }
);

export const ClassSessionModel = {
  create: async (data: ClassSessionAttributes) => {
    return await ClassSession.create(data);
  },
  getForCourse: async (courseId: string, date?: string) => {
    const where: any = { courseId };
    if (date) {
      where.date = date;
    }
    return await ClassSession.findAll({ where });
  }
};
