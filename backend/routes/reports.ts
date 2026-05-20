import { Router } from "express";
import { StudentReportModel } from "../models/StudentReport";

const router = Router();

router.get("/student/:studentId", async (req, res) => {
  try {
    const reports = await StudentReportModel.getForStudent(req.params.studentId);
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch reports" });
  }
});

export default router;
