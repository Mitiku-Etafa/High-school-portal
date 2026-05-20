import { Router } from "express";
import { GradeAppealModel } from "../models/GradeAppeal";

const router = Router();

router.get("/student/:studentId", async (req, res) => {
  try {
    const appeals = await GradeAppealModel.getForStudent(req.params.studentId);
    res.json(appeals);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch appeals" });
  }
});

export default router;
