import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface AssignmentAttributes {
  id?: number;
  courseId: string;
  teacherId: string;
  title: string;
  description: string;
  dueDate: string;
  maxPoints: number;
}

export class Assignment extends Model<AssignmentAttributes> implements AssignmentAttributes {
  public id!: number;
  public courseId!: string;
  public teacherId!: string;
  public title!: string;
  public description!: string;
  public dueDate!: string;
  public maxPoints!: number;
}

Assignment.init(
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
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    dueDate: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    maxPoints: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Assignment",
    tableName: "assignments",
    timestamps: true,
  }
);

export const AssignmentModel = {
  create: async (data: AssignmentAttributes) => {
    return await Assignment.create(data);
  },
  getByCourse: async (courseId: string) => {
    return await Assignment.findAll({ where: { courseId } });
  }
};
