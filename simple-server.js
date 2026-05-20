import dotenv from "dotenv";
dotenv.config();

import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import multer from "multer";
import cors from "cors";
import { swaggerSpec } from "./backend/config/swagger.js";
import swaggerUi from "swagger-ui-express";
import { sequelize } from "./backend/config/mysql.js";
import "./backend/models/index.js"; // Load all models for Sequelize

// Route imports
import adminPreferencesRouter from "./backend/routes/adminPreferences.js";
import auditLogsRouter from "./backend/routes/audit.js";
import messagesRouter from "./backend/routes/messages.js";
import notificationsRouter from "./backend/routes/notifications.js";
import settingsRouter from "./backend/routes/settings.js";
import attendanceRouter from "./backend/routes/attendance.js";
import gradesRouter from "./backend/routes/grades.js";
import idManagementRouter from "./backend/routes/ids.js";
import reportsRouter from "./backend/routes/reports.js";
import studentsRouter from "./backend/routes/students.js";
import teachersRouter from "./backend/routes/teachers.js";
import adminsRouter from "./backend/routes/admins.js";
import examsRouter from "./backend/routes/exams.js";
import assignmentsRouter from "./backend/routes/assignments.js";
import feesRouter from "./backend/routes/fees.js";
import scheduleRouter from "./backend/routes/schedule.js";
import authRouter from "./backend/routes/auth.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;
  const upload = multer({ storage: multer.memoryStorage() });

  // Initialize MySQL Connection (Non-blocking)
  sequelize.authenticate()
    .then(async () => {
      console.log("MySQL connection has been established successfully.");
      if (process.env.NODE_ENV !== "production") {
        await sequelize.sync({ alter: true });
        console.log("Database models synchronized.");
      }
    })
    .catch((error) => {
      console.error("Unable to connect to the MySQL database:", error);
    });

  app.use(cors());
  app.use(express.json());

  // Swagger Documentation
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  // API Routes
  app.use("/api/admin-preferences", adminPreferencesRouter);
  app.use("/api/audit", auditLogsRouter);
  app.use("/api/messages", messagesRouter);
  app.use("/api/notifications", notificationsRouter);
  app.use("/api/settings", settingsRouter);
  app.use("/api/attendance", attendanceRouter);
  app.use("/api/grades", gradesRouter);
  app.use("/api/ids", idManagementRouter);
  app.use("/api/reports", reportsRouter);
  app.use("/api/students", studentsRouter);
  app.use("/api/teachers", teachersRouter);
  app.use("/api/admins", adminsRouter);
  app.use("/api/exams", examsRouter);
  app.use("/api/assignments", assignmentsRouter);
  app.use("/api/fees", feesRouter);
  app.use("/api/schedule", scheduleRouter);
  app.use("/api/auth", authRouter);

  // Serve static files if dist exists
  const distPath = path.join(__dirname, "dist");
  try {
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  } catch (err) {
    console.log("Dist folder not found, only API routes available");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
