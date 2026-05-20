import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface ParentStudentLinkAttributes {
  id?: number;
  parentId: string;
  studentId: string;
  relationship: string;
  isVerified: boolean;
}

export class ParentStudentLink extends Model<ParentStudentLinkAttributes> implements ParentStudentLinkAttributes {
  public id!: number;
  public parentId!: string;
  public studentId!: string;
  public relationship!: string;
  public isVerified!: boolean;
}

ParentStudentLink.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    parentId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    studentId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    relationship: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize,
    modelName: "ParentStudentLink",
    tableName: "parentStudentLinks",
    timestamps: true,
  }
);

export const ParentStudentLinkModel = {
  getLinksForParent: async (parentId: string) => {
    return await ParentStudentLink.findAll({ where: { parentId } });
  }
};
