import { Router } from "express";
import { NotificationModel } from "../models/Notification";

const router = Router();

router.get("/user/:userId", async (req, res) => {
  try {
    const notifications = await NotificationModel.getForUser(req.params.userId);
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
});

export default router;
