import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface ResourceMaterialAttributes {
  id?: number;
  courseId: string;
  teacherId: string;
  title: string;
  type: "pdf" | "video" | "link" | "document";
  url: string;
  uploadedAt: string;
}

export class ResourceMaterial extends Model<ResourceMaterialAttributes> implements ResourceMaterialAttributes {
  public id!: number;
  public courseId!: string;
  public teacherId!: string;
  public title!: string;
  public type!: "pdf" | "video" | "link" | "document";
  public url!: string;
  public uploadedAt!: string;
}

ResourceMaterial.init(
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
    type: {
      type: DataTypes.ENUM("pdf", "video", "link", "document"),
      allowNull: false,
    },
    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    uploadedAt: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "ResourceMaterial",
    tableName: "resourceMaterials",
    timestamps: true,
  }
);

export const ResourceMaterialModel = {
  getForCourse: async (courseId: string) => {
    return await ResourceMaterial.findAll({ where: { courseId } });
  }
};
