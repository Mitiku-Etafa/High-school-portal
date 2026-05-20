import { Router } from "express";
import { AlertModel } from "../models/Alert";

const router = Router();

router.get("/", async (req, res) => {
  const role = req.query.role as string || "student";
  try {
    const alerts = await AlertModel.getRecent(role);
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch alerts" });
  }
});

router.post("/", async (req, res) => {
  try {
    const docRef = await AlertModel.create(req.body);
    res.json({ id: docRef.id });
  } catch (error) {
    res.status(500).json({ error: "Failed to create alert" });
  }
});

export default router;
