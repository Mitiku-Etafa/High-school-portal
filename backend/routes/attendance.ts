import { Router } from "express";
import { AttendanceModel } from "../models/Attendance";

const router = Router();

router.get("/student/:studentId", async (req, res) => {
  try {
    const attendance = await AttendanceModel.getForStudent(req.params.studentId, req.query.courseId as string);
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch attendance" });
  }
});

router.post("/", async (req, res) => {
  try {
    const docRef = await AttendanceModel.record(req.body);
    res.json({ id: docRef.id });
  } catch (error) {
    res.status(500).json({ error: "Failed to record attendance" });
  }
});

export default router;
