import { Router } from "express";
import { Student, Teacher, Exam } from "../models";

const router = Router();

router.get("/overview", async (req, res) => {
  try {
    const [studentsCount, teachersCount, examsCount] = await Promise.all([
      Student.count(),
      Teacher.count(),
      Exam.count()
    ]);

    res.json({
      totalStudents: studentsCount,
      totalTeachers: teachersCount,
      totalCourses: examsCount, // Mapping exams to courses for now if needed, or adjust
      activeUsers: 42 // Mocked for demo
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});

export default router;
