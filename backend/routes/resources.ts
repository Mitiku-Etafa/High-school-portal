import { Router } from "express";
import { ResourceMaterial, ResourceMaterialModel } from "../models/ResourceMaterial";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const resources = await ResourceMaterial.findAll({ order: [["createdAt", "DESC"]] });
    res.json(resources);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch resources" });
  }
});

router.post("/", async (req, res) => {
  try {
    const resource = await ResourceMaterial.create({
      courseId: req.body.courseId || req.body.category || "General",
      teacherId: req.body.teacherId || "system",
      title: req.body.title,
      type: req.body.type || "document",
      url: req.body.url || "#",
      uploadedAt: req.body.uploadedAt || new Date().toISOString().split("T")[0],
    });
    res.status(201).json(resource);
  } catch (error) {
    res.status(500).json({ error: "Failed to create resource" });
  }
});

router.get("/course/:courseId", async (req, res) => {
  try {
    const resources = await ResourceMaterialModel.getForCourse(req.params.courseId);
    res.json(resources);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch resources" });
  }
});

export default router;
