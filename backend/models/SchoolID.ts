import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface SchoolIDAttributes {
  userId: string;
  barcode: string;
  validUntil: string;
  cardType: "student" | "staff" | "visitor";
}

export class SchoolID extends Model<SchoolIDAttributes> implements SchoolIDAttributes {
  public userId!: string;
  public barcode!: string;
  public validUntil!: string;
  public cardType!: "student" | "staff" | "visitor";
}

SchoolID.init(
  {
    userId: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    barcode: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    validUntil: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    cardType: {
      type: DataTypes.ENUM("student", "staff", "visitor"),
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "SchoolID",
    tableName: "schoolIDs",
    timestamps: true,
  }
);

export const SchoolIDModel = {
  getForUser: async (userId: string) => {
    return await SchoolID.findByPk(userId);
  }
};
