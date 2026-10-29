import dotenv from "dotenv";
dotenv.config();

import express from "express";
import multer from "multer";
import cors from "cors";
import { swaggerSpec } from "./backend/config/swagger";
import swaggerUi from "swagger-ui-express";
import { sequelize } from "./backend/config/mysql";
import "./backend/models"; // Load all models for Sequelize

// Route imports
import adminPreferencesRouter from "./backend/routes/adminPreferences";
import auditLogsRouter from "./backend/routes/audit";
import messagesRouter from "./backend/routes/messages";
import notificationsRouter from "./backend/routes/notifications";
import settingsRouter from "./backend/routes/settings";
import attendanceRouter from "./backend/routes/attendance";
import gradesRouter from "./backend/routes/grades";
import idManagementRouter from "./backend/routes/ids";
import reportsRouter from "./backend/routes/reports";
import studentsRouter from "./backend/routes/students";
import teachersRouter from "./backend/routes/teachers";
import adminsRouter from "./backend/routes/admins";
import examsRouter from "./backend/routes/exams";
import assignmentsRouter from "./backend/routes/assignments";
import feesRouter from "./backend/routes/fees";
import scheduleRouter from "./backend/routes/schedule";
import authRouter from "./backend/routes/auth";
import announcementsRouter from "./backend/routes/announcements";
import gradeReportsRouter from "./backend/routes/gradeReports";
import transportationRouter from "./backend/routes/transportation";
import healthRecordsRouter from "./backend/routes/healthRecords";

async function startBackend() {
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
    .catch((error: any) => {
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
  app.use("/api/announcements", announcementsRouter);
  app.use("/api/grade-reports", gradeReportsRouter);
  app.use("/api/transportation", transportationRouter);
  app.use("/api/health-records", healthRecordsRouter);

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
    console.log(`API Docs: http://localhost:${PORT}/api-docs`);
  });
}

startBackend();
