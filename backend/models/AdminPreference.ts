import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface AdminPreferenceAttributes {
  adminId: string;
  theme: string;
  notificationsEnabled: boolean;
  dashboardLayout: any;
}

export class AdminPreference extends Model<AdminPreferenceAttributes> implements AdminPreferenceAttributes {
  public adminId!: string;
  public theme!: string;
  public notificationsEnabled!: boolean;
  public dashboardLayout!: any;
}

AdminPreference.init(
  {
    adminId: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    theme: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "light",
    },
    notificationsEnabled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    dashboardLayout: {
      type: DataTypes.JSON,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "AdminPreference",
    tableName: "adminPreferences",
    timestamps: true,
  }
);

export const AdminPreferenceModel = {
  get: async (adminId: string) => {
    return await AdminPreference.findByPk(adminId);
  },
  save: async (pref: AdminPreferenceAttributes) => {
    await AdminPreference.upsert(pref);
  }
};
