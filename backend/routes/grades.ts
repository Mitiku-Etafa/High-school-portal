import { Router } from "express";
import { GradeModel } from "../models/Grade";

const router = Router();

router.get("/student/:studentId", async (req, res) => {
  try {
    const grades = await GradeModel.getByStudent(req.params.studentId, req.query.semester as string);
    res.json(grades);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch grades" });
  }
});

export default router;
