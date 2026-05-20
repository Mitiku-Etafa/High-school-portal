import { Router } from "express";
import { SystemSettingModel } from "../models/SystemSetting";

const router = Router();

router.get("/:key", async (req, res) => {
  try {
    const setting = await SystemSettingModel.get(req.params.key);
    res.json(setting);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch setting" });
  }
});

router.post("/", async (req, res) => {
  try {
    await SystemSettingModel.set(req.body);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to save setting" });
  }
});

export default router;
