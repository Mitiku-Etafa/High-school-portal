import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface BusStop {
  id: string;
  name: string;
  location: string;
  arrivalTime: string;
}

export interface BusRouteAttributes {
  id?: string;
  name: string;
  routeNumber: string;
  driverName: string;
  driverPhone: string;
  capacity: number;
  currentStudents: number;
  stops: BusStop[];
  fee: number;
  status: "Active" | "Inactive";
}

export class BusRoute extends Model<BusRouteAttributes> implements BusRouteAttributes {
  public id!: string;
  public name!: string;
  public routeNumber!: string;
  public driverName!: string;
  public driverPhone!: string;
  public capacity!: number;
  public currentStudents!: number;
  public stops!: BusStop[];
  public fee!: number;
  public status!: "Active" | "Inactive";
}

BusRoute.init(
  {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    routeNumber: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    driverName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    driverPhone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    capacity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 40,
    },
    currentStudents: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    stops: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
      get(this: any): BusStop[] {
        const raw = this.getDataValue("stops");
        if (!raw) return [];
        if (typeof raw === "string") {
          try {
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
          } catch {
            return [];
          }
        }
        return Array.isArray(raw) ? raw : [];
      },
      set(this: any, val: any) {
        if (typeof val === "string") {
          try {
            val = JSON.parse(val);
          } catch {
            // keep raw
          }
        }
        this.setDataValue("stops", Array.isArray(val) ? val : []);
      },
    },
    fee: {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.ENUM("Active", "Inactive"),
      allowNull: false,
      defaultValue: "Active",
    },
  },
  {
    sequelize,
    modelName: "BusRoute",
    tableName: "bus_routes",
    timestamps: true,
  }
);

export interface BusAssignmentAttributes {
  id?: string;
  studentName: string;
  gradeLevel: number;
  section: string;
  routeId: string;
  routeName: string;
  stopId: string;
  stopName: string;
  feePaid: boolean;
  assignmentDate: string;
}

export class BusAssignment extends Model<BusAssignmentAttributes> implements BusAssignmentAttributes {
  public id!: string;
  public studentName!: string;
  public gradeLevel!: number;
  public section!: string;
  public routeId!: string;
  public routeName!: string;
  public stopId!: string;
  public stopName!: string;
  public feePaid!: boolean;
  public assignmentDate!: string;
}

BusAssignment.init(
  {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    studentName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    gradeLevel: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    section: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    routeId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    routeName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    stopId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    stopName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    feePaid: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    assignmentDate: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "BusAssignment",
    tableName: "bus_assignments",
    timestamps: true,
  }
);
