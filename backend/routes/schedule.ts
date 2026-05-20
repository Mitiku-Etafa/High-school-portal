import { Router } from "express";
import { ScheduleModel } from "../models/Schedule";

const router = Router();

router.get("/course/:courseId", async (req, res) => {
  try {
    const schedule = await ScheduleModel.getForCourse(req.params.courseId);
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch schedule" });
  }
});

export default router;
