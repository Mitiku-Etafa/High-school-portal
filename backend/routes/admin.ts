import { Router } from "express";
import { Teacher, Student, Parent, Admin } from "../models";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";

// Verify admin middleware
const verifyAdmin = async (req: any, res: any, next: any) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET) as any;

    if (decoded.role !== "admin") {
      return res.status(403).json({ error: "Admin access required" });
    }

    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: "Unauthorized" });
  }
};

// Apply admin verification to all routes
router.use(verifyAdmin);

// Create Teacher
router.post("/create-teacher", async (req, res) => {
  try {
    const { fullName, email, teacherId, phone, password } = req.body;

    // Check if user already exists
    const existingTeacher = await Teacher.findOne({ where: { email } });
    const existingStudent = await Student.findOne({ where: { email } });
    const existingParent = await Parent.findOne({ where: { email } });
    const existingAdmin = await Admin.findOne({ where: { email } });

    if (existingTeacher || existingStudent || existingParent || existingAdmin) {
      return res.status(400).json({ error: "User with this email already exists" });
    }

    // Check teacher ID uniqueness
    const existingTeacherId = await Teacher.findOne({ where: { userId: teacherId } });
    if (existingTeacherId) {
      return res.status(400).json({ error: "Teacher ID already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = `teacher-${teacherId}-${Date.now()}`;

    // Create teacher
    const teacher = await Teacher.create({
      userId,
      email,
      password: hashedPassword,
      displayName: fullName,
      isApproved: true,
    });

    res.json({ 
      message: "Teacher account created successfully",
      teacher: {
        id: userId,
        email,
        displayName: fullName,
      }
    });
  } catch (error) {
    console.error("Create teacher error:", error);
    res.status(500).json({ error: "Failed to create teacher account" });
  }
});

// Get all teachers
router.get("/teachers", async (req, res) => {
  try {
    const teachers = await Teacher.findAll({
      attributes: ["userId", "email", "displayName", "isApproved", "createdAt"],
      order: [["createdAt", "DESC"]],
    });
    res.json({ teachers });
  } catch (error) {
    console.error("Get teachers error:", error);
    res.status(500).json({ error: "Failed to fetch teachers" });
  }
});

export default router;
