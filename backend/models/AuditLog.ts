import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface AuditLogAttributes {
  userId: string;
  action: string;
  entity: string;
  entityId?: string;
  details?: any;
  ipAddress?: string;
}

export class AuditLog extends Model<AuditLogAttributes> implements AuditLogAttributes {
  public userId!: string;
  public action!: string;
  public entity!: string;
  public entityId?: string;
  public details?: any;
  public ipAddress?: string;
}

AuditLog.init(
  {
    userId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    action: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    entity: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    entityId: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    details: {
      type: DataTypes.JSON,
      allowNull: true,
    },
    ipAddress: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "AuditLog",
    tableName: "auditLogs",
    timestamps: true,
  }
);

export const AuditLogModel = {
  log: async (data: AuditLogAttributes) => {
    return await AuditLog.create(data);
  },
  getRecent: async (count: number = 50) => {
    return await AuditLog.findAll({
      order: [["createdAt", "DESC"]],
      limit: count,
    });
  }
};
