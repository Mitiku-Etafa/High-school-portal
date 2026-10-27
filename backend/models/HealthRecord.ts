import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface HealthRecordAttributes {
  id?: string;
  studentName: string;
  gradeLevel: number;
  section: string;
  bloodType: string;
  allergies: string[];
  medicalConditions: string[];
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelationship: string;
  immunizations: string[];
  lastCheckup: string;
  notes: string;
}

export class HealthRecord extends Model<HealthRecordAttributes> implements HealthRecordAttributes {
  public id!: string;
  public studentName!: string;
  public gradeLevel!: number;
  public section!: string;
  public bloodType!: string;
  public allergies!: string[];
  public medicalConditions!: string[];
  public emergencyContactName!: string;
  public emergencyContactPhone!: string;
  public emergencyContactRelationship!: string;
  public immunizations!: string[];
  public lastCheckup!: string;
  public notes!: string;
}

HealthRecord.init(
  {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    studentName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    gradeLevel: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    section: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    bloodType: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "O+",
    },
    allergies: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    medicalConditions: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    emergencyContactName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    emergencyContactPhone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    emergencyContactRelationship: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "Parent",
    },
    immunizations: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    lastCheckup: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
      defaultValue: "",
    },
  },
  {
    sequelize,
    modelName: "HealthRecord",
    tableName: "health_records",
    timestamps: true,
  }
);
