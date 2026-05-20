import { Router } from "express";
import { Admin, Teacher, Student, Parent } from "../models";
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

// Admin: Create Teacher
router.post("/admin/create-teacher", verifyAdmin, async (req, res) => {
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

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = `teacher-${teacherId || Date.now()}`;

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
router.get("/teachers", verifyAdmin, async (req, res) => {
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

// Get all students
router.get("/students", verifyAdmin, async (req, res) => {
  try {
    const students = await Student.findAll({
      attributes: ["userId", "email", "displayName", "studentId", "advisorId", "advisorName", "year", "semester"],
      order: [["createdAt", "DESC"]],
    });
    res.json({ students });
  } catch (error) {
    console.error("Get students error:", error);
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

// Assign advisor to students by year and semester
router.post("/assign-advisor", verifyAdmin, async (req, res) => {
  try {
    const { teacherId, year, semester } = req.body;

    // Get teacher
    const teacher = await Teacher.findOne({ where: { userId: teacherId } });
    if (!teacher) {
      return res.status(404).json({ error: "Teacher not found" });
    }

    // Update students in that year and semester
    await Student.update(
      { advisorId: teacherId, advisorName: teacher.displayName },
      { where: { year, semester } }
    );

    res.json({ message: "Advisor assigned successfully" });
  } catch (error) {
    console.error("Assign advisor error:", error);
    res.status(500).json({ error: "Failed to assign advisor" });
  }
});

// Download advisor student credentials
router.get("/advisor-credentials/:teacherId", verifyAdmin, async (req, res) => {
  try {
    const { teacherId } = req.params;

    // Get students for this advisor
    const students = await Student.findAll({
      where: { advisorId: teacherId },
      attributes: ["studentId", "email", "password"],
    });

    // Create CSV content
    let csv = "Student ID,Email,Temporary Password\n";
    students.forEach((student: Student) => {
      csv += `${student.studentId},${student.email},${student.password}\n`;
    });

    // Set headers and send CSV
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", `attachment; filename=advisor-${teacherId}-credentials.csv`);
    res.send(csv);
  } catch (error) {
    console.error("Download credentials error:", error);
    res.status(500).json({ error: "Failed to download credentials" });
  }
});

// Admin: Register Student
router.post("/admin/register-student", verifyAdmin, async (req, res) => {
  try {
    const { email, password, studentId, displayName, emergencyContact, year } = req.body;

    // Check if user already exists
    const existingTeacher = await Teacher.findOne({ where: { email } });
    const existingStudent = await Student.findOne({ where: { email } });
    const existingParent = await Parent.findOne({ where: { email } });
    const existingAdmin = await Admin.findOne({ where: { email } });

    if (existingTeacher || existingStudent || existingParent || existingAdmin) {
      return res.status(400).json({ error: "User with this email already exists" });
    }

    // Check if student ID already exists
    const existingStudentId = await Student.findOne({ where: { studentId } });
    if (existingStudentId) {
      return res.status(400).json({ error: "Student ID already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = `student-${studentId}`;

    // Create student
    const student = await Student.create({
      userId,
      email,
      password: hashedPassword,
      displayName,
      studentId,
      emergencyContact,
      year,
    });

    res.json({ 
      message: "Student account created successfully",
      student: {
        id: userId,
        email,
        displayName,
        studentId,
      }
    });
  } catch (error) {
    console.error("Register student error:", error);
    res.status(500).json({ error: "Failed to create student account" });
  }
});

// Admin: Register Parent
router.post("/admin/register-parent", verifyAdmin, async (req, res) => {
  try {
    const { email, password, studentId, displayName, emergencyContact } = req.body;

    // Check if user already exists
    const existingTeacher = await Teacher.findOne({ where: { email } });
    const existingStudent = await Student.findOne({ where: { email } });
    const existingParent = await Parent.findOne({ where: { email } });
    const existingAdmin = await Admin.findOne({ where: { email } });

    if (existingTeacher || existingStudent || existingParent || existingAdmin) {
      return res.status(400).json({ error: "User with this email already exists" });
    }

    // Check if student exists
    const student = await Student.findOne({ where: { studentId } });
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = `parent-${studentId}-${Date.now()}`;

    // Create parent
    const parent = await Parent.create({
      userId,
      email,
      password: hashedPassword,
      displayName,
      linkedStudentIds: [studentId],
      emergencyContact,
    });

    res.json({ 
      message: "Parent account created successfully",
      parent: {
        id: userId,
        email,
        displayName,
        studentId,
      }
    });
  } catch (error) {
    console.error("Register parent error:", error);
    res.status(500).json({ error: "Failed to create parent account" });
  }
});

// Register endpoint
router.post("/register", async (req, res) => {
  try {
    const { email, password, role, displayName, studentId, emergencyContact } = req.body;
    
    // Check if user already exists
    const existingAdmin = await Admin.findOne({ where: { email } });
    const existingTeacher = await Teacher.findOne({ where: { email } });
    const existingStudent = await Student.findOne({ where: { email } });
    const existingParent = await Parent.findOne({ where: { email } });
    
    if (existingAdmin || existingTeacher || existingStudent || existingParent) {
      return res.status(400).json({ error: "User with this email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = `${role}-${Date.now()}`;

    let user;
    switch (role) {
      case "admin":
        user = await Admin.create({
          id: userId,
          email,
          password: hashedPassword,
          displayName: displayName || "Admin",
        });
        break;
      case "teacher":
        user = await Teacher.create({
          userId,
          email,
          password: hashedPassword,
          displayName: displayName || "Teacher",
          isApproved: true,
        });
        break;
      case "student":
        user = await Student.create({
          userId,
          email,
          password: hashedPassword,
          displayName: displayName || "Student",
          studentId: studentId || `STU-${Date.now()}`,
          emergencyContact: emergencyContact,
        });
        break;
      case "parent":
        user = await Parent.create({
          userId,
          email,
          password: hashedPassword,
          displayName: displayName || "Parent",
          linkedStudentIds: studentId ? [studentId] : [],
        });
        break;
      default:
        return res.status(400).json({ error: "Invalid role" });
    }

    // Generate JWT
    const token = jwt.sign({ userId, role, email }, JWT_SECRET, { expiresIn: "7d" });

    res.json({ 
      user: { 
        id: userId, 
        email, 
        role, 
        displayName: user.displayName 
      }, 
      token 
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ error: "Registration failed" });
  }
});

// Login endpoint
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user in all tables
    let user: any = null;
    let role: string = "";
    let userId: string = "";

    const admin = await Admin.findOne({ where: { email } });
    if (admin) {
      user = admin;
      role = "admin";
      userId = admin.id;
    }

    const teacher = await Teacher.findOne({ where: { email } });
    if (teacher) {
      user = teacher;
      role = "teacher";
      userId = teacher.userId;
    }

    const student = await Student.findOne({ where: { email } });
    if (student) {
      user = student;
      role = "student";
      userId = student.userId;
    }

    const parent = await Parent.findOne({ where: { email } });
    if (parent) {
      user = parent;
      role = "parent";
      userId = parent.userId;
    }

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Verify password
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Generate JWT
    const token = jwt.sign({ userId, role, email }, JWT_SECRET, { expiresIn: "7d" });

    res.json({ 
      user: { 
        id: userId, 
        email, 
        role, 
        displayName: user.displayName 
      }, 
      token 
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Login failed" });
  }
});

// Get current user
router.get("/me", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    let user: any = null;
    switch (decoded.role) {
      case "admin":
        user = await Admin.findByPk(decoded.userId);
        break;
      case "teacher":
        user = await Teacher.findByPk(decoded.userId);
        break;
      case "student":
        user = await Student.findByPk(decoded.userId);
        break;
      case "parent":
        user = await Parent.findByPk(decoded.userId);
        break;
    }

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const userData: any = { 
      id: decoded.userId, 
      email: decoded.email, 
      role: decoded.role, 
      displayName: user.displayName 
    };
    
    if (decoded.role === "student" && user.emergencyContact) {
      userData.emergencyContact = user.emergencyContact;
    }
    
    res.json({ user: userData });
  } catch (error) {
    res.status(401).json({ error: "Unauthorized" });
  }
});

export default router;
