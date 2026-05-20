import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export type GradeReportStatus = "pending" | "approved" | "rejected";

export interface GradeReportAttributes {
  id?: number;
  teacherId: string;
  studentId: string;
  academicYear: string;
  semester: string;
  courseName: string;
  courseCode?: string;
  grade: string;
  score: number;
  remarks?: string;
  status: GradeReportStatus;
  approvedBy?: string;
  approvedAt?: Date;
  visibleToStudent: boolean;
  visibleToParent: boolean;
}

export class GradeReport extends Model<GradeReportAttributes> implements GradeReportAttributes {
  public id!: number;
  public teacherId!: string;
  public studentId!: string;
  public academicYear!: string;
  public semester!: string;
  public courseName!: string;
  public courseCode?: string;
  public grade!: string;
  public score!: number;
  public remarks?: string;
  public status!: GradeReportStatus;
  public approvedBy?: string;
  public approvedAt?: Date;
  public visibleToStudent!: boolean;
  public visibleToParent!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

GradeReport.init(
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
    studentId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    academicYear: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    semester: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    courseName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    courseCode: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    grade: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    score: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    remarks: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("pending", "approved", "rejected"),
      allowNull: false,
      defaultValue: "pending",
    },
    approvedBy: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    approvedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    visibleToStudent: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    visibleToParent: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize,
    modelName: "GradeReport",
    tableName: "gradeReports",
    timestamps: true,
  }
);

export const GradeReportModel = {
  create: async (data: GradeReportAttributes) => {
    return await GradeReport.create(data);
  },

  getAll: async () => {
    return await GradeReport.findAll({
      order: [["createdAt", "DESC"]],
    });
  },

  getById: async (id: number) => {
    return await GradeReport.findByPk(id);
  },

  getByTeacher: async (teacherId: string) => {
    return await GradeReport.findAll({
      where: { teacherId },
      order: [["createdAt", "DESC"]],
    });
  },

  getPending: async () => {
    return await GradeReport.findAll({
      where: { status: "pending" },
      order: [["createdAt", "DESC"]],
    });
  },

  getByStudent: async (studentId: string, approvedOnly: boolean = true) => {
    const where: any = { studentId, visibleToStudent: true };
    if (approvedOnly) {
      where.status = "approved";
    }
    return await GradeReport.findAll({
      where,
      order: [["createdAt", "DESC"]],
    });
  },

  getByParent: async (studentIds: string[]) => {
    return await GradeReport.findAll({
      where: { 
        studentId: studentIds, 
        visibleToParent: true,
        status: "approved" 
      },
      order: [["createdAt", "DESC"]],
    });
  },

  update: async (id: number, data: Partial<GradeReportAttributes>) => {
    const report = await GradeReport.findByPk(id);
    if (report) {
      return await report.update(data);
    }
    return null;
  },

  approve: async (id: number, adminId: string, visibleToStudent: boolean, visibleToParent: boolean) => {
    return await GradeReport.update(
      {
        status: "approved",
        approvedBy: adminId,
        approvedAt: new Date(),
        visibleToStudent,
        visibleToParent,
      },
      { where: { id } }
    );
  },

  reject: async (id: number, remarks?: string) => {
    return await GradeReport.update(
      {
        status: "rejected",
        remarks: remarks || undefined,
      },
      { where: { id } }
    );
  },

  delete: async (id: number) => {
    const report = await GradeReport.findByPk(id);
    if (report) {
      await report.destroy();
      return true;
    }
    return false;
  },
};
