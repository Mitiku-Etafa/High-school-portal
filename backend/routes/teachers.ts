import { Router } from "express";
import { TeacherModel } from "../models/Teacher";

const router = Router();

router.get("/:id", async (req, res) => {
  try {
    const teacher = await TeacherModel.getById(req.params.id);
    res.json(teacher);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch teacher" });
  }
});

export default router;
