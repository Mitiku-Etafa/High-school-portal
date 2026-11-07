import { Router } from "express";
import { Assignment, AssignmentModel } from "../models/Assignment";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const assignments = await Assignment.findAll({ order: [["createdAt", "DESC"]] });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch assignments" });
  }
});

router.get("/course/:courseId", async (req, res) => {
  try {
    const assignments = await AssignmentModel.getByCourse(req.params.courseId);
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch assignments" });
  }
});

router.post("/", async (req, res) => {
  try {
    const docRef = await AssignmentModel.create(req.body);
    res.json({ id: docRef.id });
  } catch (error) {
    res.status(500).json({ error: "Failed to create assignment" });
  }
});

export default router;