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
import transportationRouter from "./backend/routes/transportation";
import healthRecordsRouter from "./backend/routes/healthRecords";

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

        // Seed Announcements
        const { Announcement } = await import("./backend/models");
        const now = new Date();
        
        await Announcement.bulkCreate([
          {
            senderId: "admin-1",
            senderType: "admin",
            title: "Welcome to the 2026/27 Academic Year!",
            content: "We are excited to welcome all students, teachers, and parents to another great academic year. Please review the academic calendar and ensure all registration materials are submitted by the end of the first week.",
            type: "registration",
            audience: "all",
            targetUserIds: [],
            isRead: [],
            createdAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
          },
          {
            senderId: "admin-1",
            senderType: "admin",
            title: "Parent-Teacher Conference - Save the Date",
            content: "Our first Parent-Teacher conference will be held on Friday, October 2nd from 2:00 PM to 6:00 PM. This is a great opportunity to discuss your child's progress with their teachers. Light refreshments will be served in the main hall.",
            type: "parent_meeting",
            audience: "parents",
            targetUserIds: [],
            isRead: [],
            createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
          },
          {
            senderId: "teacher-1",
            senderType: "teacher",
            title: "Midterm Examinations Schedule Posted",
            content: "The midterm examination schedule for Grades 9-12 has been posted. Please review the timetable carefully and ensure you are in the correct examination room 15 minutes before each exam. Remember to bring your student ID card.",
            type: "student_meeting",
            audience: "students",
            targetUserIds: [],
            isRead: [],
            createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
            updatedAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
          },
          {
            senderId: "admin-1",
            senderType: "admin",
            title: "All Staff Meeting - Monday Morning",
            content: "There will be an all-teachers and staff meeting this coming Monday morning at 7:30 AM in the conference room. Agenda includes academic calendar review, student support initiatives, and extracurricular activity planning. Attendance is mandatory.",
            type: "teacher_meeting",
            audience: "teachers",
            targetUserIds: [],
            isRead: [],
            createdAt: new Date(now.getTime() - 12 * 60 * 60 * 1000),
            updatedAt: new Date(now.getTime() - 12 * 60 * 60 * 1000),
          },
          {
            senderId: "teacher-1",
            senderType: "teacher",
            title: "Important: Grade 12 Chemistry Lab Tomorrow",
            content: "This is a reminder for all Grade 12 students that our Chemistry practical lab is scheduled for tomorrow. Please wear appropriate lab attire and bring your lab notebooks. The lab session will be held in Science Lab 4 from 9:00 AM to 11:00 AM.",
            type: "other",
            audience: "specific_student",
            targetUserIds: ["student-1"],
            isRead: [],
            createdAt: new Date(now.getTime() - 2 * 60 * 60 * 1000),
            updatedAt: new Date(now.getTime() - 2 * 60 * 60 * 1000),
          },
        ]);
        console.log("5 sample announcements created successfully.");

        // Seed Transportation
        const { BusRoute, BusAssignment } = await import("./backend/models/Transportation");
        await BusRoute.bulkCreate([
          {
            id: "1",
            name: "Bole Route",
            routeNumber: "R001",
            driverName: "Mr. Tekle",
            driverPhone: "+251-911-111-1111",
            capacity: 45,
            currentStudents: 38,
            stops: [
              { id: "s1", name: "Bole Medhanealem", location: "Bole Road", arrivalTime: "7:00 AM" },
              { id: "s2", name: "Bole Airport", location: "Bole International", arrivalTime: "7:15 AM" },
              { id: "s3", name: "Bole Arabsa", location: "Bole Arabsa", arrivalTime: "7:30 AM" }
            ],
            fee: 1500,
            status: "Active"
          },
          {
            id: "2",
            name: "Mekanisa Route",
            routeNumber: "R002",
            driverName: "Mr. Abebe",
            driverPhone: "+251-911-222-2222",
            capacity: 50,
            currentStudents: 42,
            stops: [
              { id: "s4", name: "Mekanisa", location: "Mekanisa Kera", arrivalTime: "6:45 AM" },
              { id: "s5", name: "Kera", location: "Kera Road", arrivalTime: "7:00 AM" },
              { id: "s6", name: "Tafo", location: "Tafo Main", arrivalTime: "7:20 AM" }
            ],
            fee: 1800,
            status: "Active"
          }
        ]);

        await BusAssignment.bulkCreate([
          {
            id: "1",
            studentName: "Abebe Mekonnen",
            gradeLevel: 10,
            section: "10A",
            routeId: "1",
            routeName: "Bole Route",
            stopId: "s1",
            stopName: "Bole Medhanealem",
            feePaid: true,
            assignmentDate: "2024-09-01"
          },
          {
            id: "2",
            studentName: "Helen Tesfaye",
            gradeLevel: 11,
            section: "11B",
            routeId: "2",
            routeName: "Mekanisa Route",
            stopId: "s4",
            stopName: "Mekanisa",
            feePaid: false,
            assignmentDate: "2024-09-05"
          }
        ]);

        // Seed Health Records
        const { HealthRecord } = await import("./backend/models/HealthRecord");
        await HealthRecord.bulkCreate([
          {
            id: "1",
            studentName: "Abebe Mekonnen",
            gradeLevel: 10,
            section: "10A",
            bloodType: "O+",
            allergies: ["Peanuts", "Dust"],
            medicalConditions: ["Asthma"],
            emergencyContactName: "Mekonnen Haile",
            emergencyContactPhone: "+251-911-123-4567",
            emergencyContactRelationship: "Father",
            immunizations: ["BCG", "Polio", "Measles", "Tetanus"],
            lastCheckup: "2024-12-15",
            notes: "Carries inhaler at all times"
          },
          {
            id: "2",
            studentName: "Helen Tesfaye",
            gradeLevel: 11,
            section: "11B",
            bloodType: "A+",
            allergies: [],
            medicalConditions: [],
            emergencyContactName: "Tesfaye Bekele",
            emergencyContactPhone: "+251-911-987-6543",
            emergencyContactRelationship: "Father",
            immunizations: ["BCG", "Polio", "Measles", "Tetanus", "Hepatitis B"],
            lastCheckup: "2025-01-20",
            notes: "No known medical issues"
          },
          {
            id: "3",
            studentName: "Solomon Haile",
            gradeLevel: 9,
            section: "9A",
            bloodType: "B+",
            allergies: ["Penicillin"],
            medicalConditions: [],
            emergencyContactName: "Haile Gebre",
            emergencyContactPhone: "+251-911-456-7890",
            emergencyContactRelationship: "Uncle",
            immunizations: ["BCG", "Polio", "Measles"],
            lastCheckup: "2024-11-10",
            notes: "Allergic to penicillin - avoid all penicillin-based medications"
          }
        ]);
        console.log("Sample transportation routes and health records initialized.");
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
