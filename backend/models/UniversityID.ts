import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface UniversityIDAttributes {
  userId: string;
  barcode: string;
  validUntil: string;
  cardType: "student" | "staff" | "visitor";
}

export class UniversityID extends Model<UniversityIDAttributes> implements UniversityIDAttributes {
  public userId!: string;
  public barcode!: string;
  public validUntil!: string;
  public cardType!: "student" | "staff" | "visitor";
}

UniversityID.init(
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
    modelName: "UniversityID",
    tableName: "universityIDs",
    timestamps: true,
  }
);

export const UniversityIDModel = {
  getForUser: async (userId: string) => {
    return await UniversityID.findByPk(userId);
  }
};
