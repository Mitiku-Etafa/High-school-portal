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

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    let student = await StudentModel.getByStudentId(id);
    if (!student) {
      student = await StudentModel.getByUserId(id);
    }
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch student" });
  }
});

export default router;