import { Router } from "express";
import { StudentModel } from "../models/Student";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const students = await StudentModel.getAll();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

router.get("/:studentId", async (req, res) => {
  try {
    const student = await StudentModel.getByStudentId(req.params.studentId);
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch student" });
  }
});

export default router;
