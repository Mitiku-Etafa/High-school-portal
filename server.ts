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
import analyticsRouter from "./backend/routes/analytics";
import calendarRouter from "./backend/routes/calendar";
import parentsRouter from "./backend/routes/parents";
import libraryRouter from "./backend/routes/library";
import appealsRouter from "./backend/routes/appeals";
import linksRouter from "./backend/routes/links";
import alertsRouter from "./backend/routes/alerts";
import resourcesRouter from "./backend/routes/resources";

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

        // Additional Teachers
        await Teacher.bulkCreate([
          {
            userId: "teacher-2",
            email: "aster@school.edu",
            password: hashedPassword,
            displayName: "Dr. Aster Berhanu",
            isApproved: true,
          },
          {
            userId: "teacher-3",
            email: "dawit@school.edu",
            password: hashedPassword,
            displayName: "Mr. Dawit Zeleke",
            isApproved: true,
          }
        ]);

        // Students
        await Student.bulkCreate([
          {
            userId: "student-1",
            email: "student@school.edu",
            password: hashedPassword,
            displayName: "Jane Doe",
            studentId: "STU-2024-001",
            department: "Natural Science",
            year: "Grade 10",
            gpa: 3.85,
            academicStanding: "Dean's List"
          },
          {
            userId: "student-2",
            email: "abebe@school.edu",
            password: hashedPassword,
            displayName: "Abebe Mekonnen",
            studentId: "STU-2024-002",
            department: "Natural Science",
            year: "Grade 10",
            gpa: 3.65,
            academicStanding: "Good Standing"
          },
          {
            userId: "student-3",
            email: "helen@school.edu",
            password: hashedPassword,
            displayName: "Helen Tesfaye",
            studentId: "STU-2024-003",
            department: "Social Science",
            year: "Grade 11",
            gpa: 3.90,
            academicStanding: "Dean's List"
          },
          {
            userId: "student-4",
            email: "solomon@school.edu",
            password: hashedPassword,
            displayName: "Solomon Haile",
            studentId: "STU-2024-004",
            department: "Natural Science",
            year: "Grade 9",
            gpa: 3.20,
            academicStanding: "Good Standing"
          },
          {
            userId: "student-5",
            email: "kassahun@school.edu",
            password: hashedPassword,
            displayName: "Kassahun Tadesse",
            studentId: "STU-2024-005",
            department: "Natural Science",
            year: "Grade 12",
            gpa: 2.30,
            academicStanding: "Academic Warning"
          }
        ]);
        console.log("Student: student@school.edu / password123 (and 4 more students seeded)");

        // Parent
        await Parent.create({
          userId: "parent-1",
          email: "parent@school.edu",
          password: hashedPassword,
          displayName: "Robert Doe",
          linkedStudentIds: ["student-1", "student-2"],
        });
        console.log("Parent: parent@school.edu / password123");

        const { ParentStudentLink } = await import("./backend/models/ParentStudentLink");
        await ParentStudentLink.bulkCreate([
          { parentId: "parent-1", studentId: "student-1", relationship: "Father", isVerified: true },
          { parentId: "parent-1", studentId: "student-2", relationship: "Father", isVerified: true }
        ]);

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
        // Seed Grade Reports
        const { GradeReport } = await import("./backend/models/GradeReport");
        await GradeReport.bulkCreate([
          {
            teacherId: "teacher-1",
            studentId: "student-1",
            academicYear: "2026/27",
            semester: "Term 1",
            courseName: "Mathematics",
            courseCode: "MATH-101",
            grade: "A",
            score: 94,
            remarks: "Exceptional analytical skills",
            status: "approved",
            visibleToStudent: true,
            visibleToParent: true
          },
          {
            teacherId: "teacher-2",
            studentId: "student-1",
            academicYear: "2026/27",
            semester: "Term 1",
            courseName: "Physics",
            courseCode: "PHYS-101",
            grade: "A-",
            score: 89,
            remarks: "Strong lab performance",
            status: "approved",
            visibleToStudent: true,
            visibleToParent: true
          },
          {
            teacherId: "teacher-3",
            studentId: "student-1",
            academicYear: "2026/27",
            semester: "Term 1",
            courseName: "Chemistry",
            courseCode: "CHEM-101",
            grade: "B+",
            score: 86,
            remarks: "Solid theoretical mastery",
            status: "approved",
            visibleToStudent: true,
            visibleToParent: true
          },
          {
            teacherId: "teacher-1",
            studentId: "student-2",
            academicYear: "2026/27",
            semester: "Term 1",
            courseName: "Mathematics",
            courseCode: "MATH-101",
            grade: "B",
            score: 82,
            remarks: "Steady improvement",
            status: "approved",
            visibleToStudent: true,
            visibleToParent: true
          },
          {
            teacherId: "teacher-2",
            studentId: "student-5",
            academicYear: "2026/27",
            semester: "Term 1",
            courseName: "Physics",
            courseCode: "PHYS-101",
            grade: "F",
            score: 48,
            remarks: "Recommended for remedial session",
            status: "pending",
            visibleToStudent: false,
            visibleToParent: false
          }
        ]);

        // Seed Attendance Records
        const { Attendance } = await import("./backend/models/Attendance");
        await Attendance.bulkCreate([
          { studentId: "student-1", courseId: "MATH-101", date: "2026-11-01", status: "present" },
          { studentId: "student-1", courseId: "PHYS-101", date: "2026-11-02", status: "present" },
          { studentId: "student-1", courseId: "CHEM-101", date: "2026-11-03", status: "present" },
          { studentId: "student-1", courseId: "MATH-101", date: "2026-11-04", status: "present" },
          { studentId: "student-1", courseId: "ENG-101", date: "2026-11-05", status: "present" },
          { studentId: "student-2", courseId: "MATH-101", date: "2026-11-01", status: "present" },
          { studentId: "student-2", courseId: "PHYS-101", date: "2026-11-02", status: "present" },
          { studentId: "student-2", courseId: "CHEM-101", date: "2026-11-03", status: "absent" }
        ]);

        // Seed Fees
        const { Fee } = await import("./backend/models/Fee");
        await Fee.bulkCreate([
          { studentId: "student-1", type: "tuition", amount: 18000, dueDate: "2026-10-15", status: "paid", paidAt: "2026-10-10", transactionId: "TXN-00129" },
          { studentId: "student-1", type: "other", amount: 2500, dueDate: "2026-10-20", status: "paid", paidAt: "2026-10-14", transactionId: "TXN-00130" },
          { studentId: "student-2", type: "tuition", amount: 18000, dueDate: "2026-11-30", status: "pending" },
          { studentId: "student-3", type: "tuition", amount: 18000, dueDate: "2026-10-15", status: "paid", paidAt: "2026-10-12", transactionId: "TXN-00131" }
        ]);

        // Seed Calendar Events
        const { Event } = await import("./backend/models/Event");
        await Event.bulkCreate([
          {
            title: "Patriots' Victory Day",
            description: "National public holiday. School offices and classes closed.",
            startDate: "2026-05-05",
            endDate: "2026-05-05",
            location: "All Campus",
            organizerId: "admin-1"
          },
          {
            title: "Semester II Final Examination Period",
            description: "Main comprehensive semester exams across all academic departments.",
            startDate: "2026-05-11",
            endDate: "2026-05-18",
            location: "Academic Block A & B",
            organizerId: "admin-1"
          },
          {
            title: "Parent-Teacher Academic Forum",
            description: "Review academic progression, student welfare, and term outcomes.",
            startDate: "2026-05-20",
            endDate: "2026-05-20",
            location: "Assembly Hall",
            organizerId: "admin-1"
          },
          {
            title: "Grade 12 University Entrance Prep Mock",
            description: "Simulated national examination testing across Natural & Social tracks.",
            startDate: "2026-05-22",
            endDate: "2026-05-24",
            location: "Main Exam Halls",
            organizerId: "admin-1"
          },
          {
            title: "Official Semester Closing & Award Ceremony",
            description: "Top-achieving awards and semester report card distribution.",
            startDate: "2026-05-25",
            endDate: "2026-05-25",
            location: "Grand Auditorium",
            organizerId: "admin-1"
          }
        ]);

        // Seed Assignments
        const { Assignment } = await import("./backend/models/Assignment");
        await Assignment.bulkCreate([
          {
            courseId: "PHYS-10",
            teacherId: "teacher-2",
            title: "Newton's Second Law & Friction Calculations",
            description: "Complete exercises 4.1 to 4.5 in physics textbook. Show all derivation steps.",
            dueDate: "Tomorrow, 11:59 PM",
            maxPoints: 20
          },
          {
            courseId: "MATH-10",
            teacherId: "teacher-1",
            title: "Algebraic Trigonometry Quiz Prep",
            description: "Practice problems for angle sum and difference identities.",
            dueDate: "Friday, 11:59 PM",
            maxPoints: 30
          },
          {
            courseId: "BIO-10",
            teacherId: "teacher-3",
            title: "Cellular Mitosis Lab Report",
            description: "Submit written lab observation of onion root tip microscope slide.",
            dueDate: "Next Monday",
            maxPoints: 25
          }
        ]);

        // Seed Schedules
        const { Schedule } = await import("./backend/models/Schedule");
        await Schedule.bulkCreate([
          { courseId: "PHY-10", teacherId: "teacher-1", dayOfWeek: "Monday", startTime: "08:30 AM", endTime: "09:15 AM", room: "Room 104" },
          { courseId: "MATH-11", teacherId: "teacher-1", dayOfWeek: "Monday", startTime: "09:20 AM", endTime: "10:05 AM", room: "Lab 2" },
          { courseId: "PHY-12", teacherId: "teacher-1", dayOfWeek: "Monday", startTime: "10:30 AM", endTime: "11:15 AM", room: "Room 201" },
          { courseId: "MATH-10", teacherId: "teacher-1", dayOfWeek: "Monday", startTime: "01:30 PM", endTime: "02:15 PM", room: "Room 104" }
        ]);

        console.log("Sample transportation routes, health records, grade reports, fees, calendar events, assignments, and schedules initialized.");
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
  app.use("/api/analytics", analyticsRouter);
  app.use("/api/calendar", calendarRouter);
  app.use("/api/parents", parentsRouter);
  app.use("/api/library", libraryRouter);
  app.use("/api/appeals", appealsRouter);
  app.use("/api/links", linksRouter);
  app.use("/api/alerts", alertsRouter);
  app.use("/api/resources", resourcesRouter);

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
