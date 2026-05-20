import dotenv from "dotenv";
dotenv.config();

import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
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

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;
  const upload = multer({ storage: multer.memoryStorage() });
  let vite: any;

  // Initialize MySQL Connection (Non-blocking)
  sequelize.authenticate()
    .then(async () => {
      console.log("MySQL connection has been established successfully.");
      if (process.env.NODE_ENV !== "production") {
        // Drop and recreate tables for fresh start (development only)
        await sequelize.sync({ force: true });
        console.log("Database models synchronized.");
        
        // Seed default accounts
        const { Admin, Teacher, Student, Parent } = await import("./backend/models");
        const bcrypt = await import("bcryptjs");
        const hashedPassword = await bcrypt.hash("password123", 10);
        
        // Admin
        await Admin.create({
          id: "admin-1",
          email: "admin@school.edu",
          password: hashedPassword,
          displayName: "School Admin",
        });
        console.log("Admin: admin@school.edu / password123");
        
        // Teacher
        await Teacher.create({
          userId: "teacher-1",
          email: "teacher@school.edu",
          password: hashedPassword,
          displayName: "Mr. John Smith",
          isApproved: true,
        });
        console.log("Teacher: teacher@school.edu / password123");
        
        // Student
        await Student.create({
          userId: "student-1",
          email: "student@school.edu",
          password: hashedPassword,
          displayName: "Jane Doe",
          studentId: "STU-2024-001",
        });
        console.log("Student: student@school.edu / password123");
        
        // Parent
        await Parent.create({
          userId: "parent-1",
          email: "parent@school.edu",
          password: hashedPassword,
          displayName: "Robert Doe",
          linkedStudentIds: ["student-1"],
        });
        console.log("Parent: parent@school.edu / password123");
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

  // Vite setup (dynamic import to avoid Rollup native module issues)
  try {
    if (process.env.NODE_ENV !== "production") {
      const { createServer: createViteServer } = await import("vite");
      vite = await createViteServer({
        configFile: path.resolve(__dirname, "vite.config.ts"),
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);
    } else {
      const distPath = path.join(__dirname, "dist");
      app.use(express.static(distPath));
      app.get("*", (req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  } catch (viteError) {
    console.warn("Vite dev server failed to start, running API only:", (viteError as Error).message);
  }

  const httpServer = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

  httpServer.on("upgrade", (req, socket, head) => {
    if (vite) {
      if (vite.handleUpgrade) {
        vite.handleUpgrade(req, socket, head);
      } else if (vite.ws && vite.ws.handleUpgrade) {
        vite.ws.handleUpgrade(req, socket, head);
      }
    }
  });
}

startServer();
