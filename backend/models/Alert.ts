import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model, Op } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface AlertAttributes {
  id?: number;
  title: string;
  message: string;
  type: "info" | "warning" | "error";
  targetRoles: string[];
}

export class Alert extends Model<AlertAttributes> implements AlertAttributes {
  public id!: number;
  public title!: string;
  public message!: string;
  public type!: "info" | "warning" | "error";
  public targetRoles!: string[];
}

Alert.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM("info", "warning", "error"),
      allowNull: false,
    },
    targetRoles: {
      type: DataTypes.JSON,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Alert",
    tableName: "alerts",
    timestamps: true,
  }
);

export const AlertModel = {
  create: async (alert: AlertAttributes) => {
    return await Alert.create(alert);
  },
  getRecent: async (userRole: string) => {
    // In MySQL with JSON, we can use JSON_CONTAINS or just filter in memory if small
    // Sequelize supports some JSON operators depending on dialect version
    return await Alert.findAll({
      where: sequelize.where(
        sequelize.fn('JSON_CONTAINS', sequelize.col('targetRoles'), JSON.stringify(userRole)),
        1
      ),
      order: [["createdAt", "DESC"]],
      limit: 10,
    });
  }
};
