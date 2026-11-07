import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface FeeAttributes {
  id?: number;
  studentId: string;
  type: "tuition" | "hostel" | "library" | "other";
  amount: number;
  dueDate: string;
  status: "pending" | "paid" | "overdue";
  paidAt?: string;
  transactionId?: string;
}

export class Fee extends Model<FeeAttributes> implements FeeAttributes {
  public id!: number;
  public studentId!: string;
  public type!: "tuition" | "hostel" | "library" | "other";
  public amount!: number;
  public dueDate!: string;
  public status!: "pending" | "paid" | "overdue";
  public paidAt?: string;
  public transactionId?: string;
}

Fee.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    studentId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM("tuition", "hostel", "library", "other"),
      allowNull: false,
    },
    amount: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    dueDate: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("pending", "paid", "overdue"),
      allowNull: false,
      defaultValue: "pending",
    },
    paidAt: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    transactionId: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Fee",
    tableName: "fees",
    timestamps: true,
  }
);

export const FeeModel = {
  getAll: async () => {
    return await Fee.findAll({ order: [["createdAt", "DESC"]] });
  },
  getForStudent: async (studentId: string) => {
    return await Fee.findAll({ where: { studentId }, order: [["createdAt", "DESC"]] });
  },
  create: async (data: FeeAttributes) => {
    return await Fee.create(data);
  }
};
