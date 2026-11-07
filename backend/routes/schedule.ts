import { Router } from "express";
import { Schedule, ScheduleModel } from "../models/Schedule";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const schedules = await ScheduleModel.getAll();
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch schedules" });
  }
});

router.get("/teacher/:teacherId", async (req, res) => {
  try {
    const schedule = await ScheduleModel.getForTeacher(req.params.teacherId);
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch teacher schedule" });
  }
});

router.get("/course/:courseId", async (req, res) => {
  try {
    const schedule = await ScheduleModel.getForCourse(req.params.courseId);
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch course schedule" });
  }
});

router.post("/", async (req, res) => {
  try {
    const schedule = await Schedule.create(req.body);
    res.status(201).json(schedule);
  } catch (error) {
    res.status(500).json({ error: "Failed to create schedule" });
  }
});

export default router;