import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface EventAttributes {
  id?: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  organizerId: string;
}

export class Event extends Model<EventAttributes> implements EventAttributes {
  public id!: number;
  public title!: string;
  public description!: string;
  public startDate!: string;
  public endDate!: string;
  public location!: string;
  public organizerId!: string;
}

Event.init(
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
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    startDate: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    organizerId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Event",
    tableName: "events",
    timestamps: true,
  }
);

export const EventModel = {
  list: async () => {
    return await Event.findAll({
      order: [["startDate", "ASC"]],
    });
  }
};
