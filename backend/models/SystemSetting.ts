import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface SystemSettingAttributes {
  key: string;
  value: any;
  description?: string;
}

export class SystemSetting extends Model<SystemSettingAttributes> implements SystemSettingAttributes {
  public key!: string;
  public value!: any;
  public description?: string;
}

SystemSetting.init(
  {
    key: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    value: {
      type: DataTypes.JSON,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "SystemSetting",
    tableName: "systemSettings",
    timestamps: true,
  }
);

export const SystemSettingModel = {
  get: async (key: string) => {
    return await SystemSetting.findByPk(key);
  },
  set: async (setting: SystemSettingAttributes) => {
    await SystemSetting.upsert(setting);
  }
};
