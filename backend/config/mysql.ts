import { createRequire } from "node:module";
import dotenv from "dotenv";
import mysql2 from "mysql2";

dotenv.config();

const require = createRequire(import.meta.url);
const { Sequelize } = require("sequelize");

const databaseUrl = process.env.DATABASE_URL;

let sequelize: any;

const commonOptions = {
  dialect: "mysql",
  dialectModule: mysql2,
  logging: false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
  dialectOptions: {
    connectTimeout: 60000,
  },
};

if (databaseUrl) {
  sequelize = new Sequelize(databaseUrl, commonOptions);
} else {
  sequelize = new Sequelize(
    process.env.DB_NAME || "gradeportal",
    process.env.DB_USER || "root",
    process.env.DB_PASSWORD || "",
    {
      ...commonOptions,
      host: process.env.DB_HOST || "localhost",
      port: parseInt(process.env.DB_PORT || "3306"),
    }
  );
}

export { sequelize };
