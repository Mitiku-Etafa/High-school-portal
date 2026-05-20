import { Router } from "express";
import { ResourceMaterialModel } from "../models/ResourceMaterial";

const router = Router();

router.get("/course/:courseId", async (req, res) => {
  try {
    const resources = await ResourceMaterialModel.getForCourse(req.params.courseId);
    res.json(resources);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch resources" });
  }
});

export default router;
