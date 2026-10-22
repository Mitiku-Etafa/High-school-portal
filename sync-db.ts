
import dotenv from "dotenv";
dotenv.config();

import { sequelize } from "./backend/config/mysql";
import "./backend/models"; // Load all models

async function syncDatabase() {
  try {
    console.log("Connecting to MySQL database...");
    await sequelize.authenticate();
    console.log("Connection successful!");

    console.log("Syncing database models...");
    await sequelize.sync({ alter: true });
    console.log("Database synced successfully! All tables created!");

    process.exit(0);
  } catch (error) {
    console.error("Error syncing database:", error);
    process.exit(1);
  }
}

syncDatabase();
