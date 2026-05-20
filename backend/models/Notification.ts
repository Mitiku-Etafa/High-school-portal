import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface NotificationAttributes {
  id?: number;
  userId: string;
  title: string;
  message: string;
  type?: string;
  isRead: boolean;
}

export class Notification extends Model<NotificationAttributes> implements NotificationAttributes {
  public id!: number;
  public userId!: string;
  public title!: string;
  public message!: string;
  public type?: string;
  public isRead!: boolean;
}

Notification.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.STRING,
      allowNull: false,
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
      type: DataTypes.STRING,
      allowNull: true,
    },
    isRead: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize,
    modelName: "Notification",
    tableName: "notifications",
    timestamps: true,
  }
);

export const NotificationModel = {
  getForUser: async (userId: string) => {
    return await Notification.findAll({
      where: { userId },
      order: [["createdAt", "DESC"]],
    });
  }
};
