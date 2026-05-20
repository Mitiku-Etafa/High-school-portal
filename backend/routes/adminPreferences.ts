import { Router } from "express";
import { AdminPreferenceModel } from "../models/AdminPreference";

const router = Router();

router.get("/:adminId", async (req, res) => {
  try {
    const prefs = await AdminPreferenceModel.get(req.params.adminId);
    res.json(prefs || { theme: "light", notificationsEnabled: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch preferences" });
  }
});

router.post("/", async (req, res) => {
  try {
    await AdminPreferenceModel.save(req.body);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to save preferences" });
  }
});

export default router;
