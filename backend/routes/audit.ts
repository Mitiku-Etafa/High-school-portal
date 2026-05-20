import { Router } from "express";
import { AuditLogModel } from "../models/AuditLog";

const router = Router();

router.get("/recent", async (req, res) => {
  try {
    const logs = await AuditLogModel.getRecent(100);
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch audit logs" });
  }
});

export default router;
