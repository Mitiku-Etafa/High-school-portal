import { Router } from "express";
import { TeacherAssignmentModel } from "../models/TeacherAssignment";

const router = Router();

router.get("/teacher/:teacherId", async (req, res) => {
  try {
    const assignments = await TeacherAssignmentModel.getForTeacher(req.params.teacherId);
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch teacher assignments" });
  }
});

export default router;
