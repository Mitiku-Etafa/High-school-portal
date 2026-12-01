import { Router } from "express";
import { Exam, ExamModel } from "../models/Exam";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const exams = await Exam.findAll({ order: [["date", "ASC"]] });
    res.json(exams);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch exams" });
  }
});

router.get("/course/:courseId", async (req, res) => {
  try {
    const exams = await ExamModel.getByCourse(req.params.courseId);
    res.json(exams);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch exams" });
  }
});

export default router;
