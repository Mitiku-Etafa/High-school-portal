import { createRequire } from "node:module";
import dotenv from "dotenv";

dotenv.config();

const require = createRequire(import.meta.url);
const { Sequelize } = require("sequelize");

const databaseUrl = process.env.DATABASE_URL;

let sequelize: any;

if (databaseUrl) {
  sequelize = new Sequelize(databaseUrl, {
    dialect: "mysql",
    logging: false, // Set to console.log to see SQL queries
  });
} else {
  // Fallback to individual variables
  sequelize = new Sequelize(
    process.env.DB_NAME || "gradeportal",
    process.env.DB_USER || "root",
    process.env.DB_PASSWORD || "",
    {
      host: process.env.DB_HOST || "localhost",
      port: parseInt(process.env.DB_PORT || "3306"),
      dialect: "mysql",
      logging: false,
    }
  );
}

export { sequelize };
