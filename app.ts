import dotenv from "dotenv";
dotenv.config();

import express from "express";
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
import analyticsRouter from "./backend/routes/analytics";
import calendarRouter from "./backend/routes/calendar";
import parentsRouter from "./backend/routes/parents";
import libraryRouter from "./backend/routes/library";
import appealsRouter from "./backend/routes/appeals";
import linksRouter from "./backend/routes/links";
import alertsRouter from "./backend/routes/alerts";
import resourcesRouter from "./backend/routes/resources";

const app = express();

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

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
app.use("/api/analytics", analyticsRouter);
app.use("/api/calendar", calendarRouter);
app.use("/api/parents", parentsRouter);
app.use("/api/library", libraryRouter);
app.use("/api/appeals", appealsRouter);
app.use("/api/links", linksRouter);
app.use("/api/alerts", alertsRouter);
app.use("/api/resources", resourcesRouter);

// Global Error Handler
app.use((err: any, req: any, res: any, next: any) => {
  console.error("Unhandled error:", err);
  res.status(500).json({
    error: err?.message || "Internal server error",
  });
});

export default app;
