import { Router } from "express";
import { AnnouncementModel } from "../models/Announcement";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const announcement = await AnnouncementModel.create(req.body);
    res.status(201).json(announcement);
  } catch (error) {
    res.status(500).json({ error: "Failed to create announcement" });
  }
});

router.get("/", async (req, res) => {
  try {
    const announcements = await AnnouncementModel.getAll();
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch announcements" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const announcement = await AnnouncementModel.getById(parseInt(req.params.id));
    if (!announcement) {
      return res.status(404).json({ error: "Announcement not found" });
    }
    res.json(announcement);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch announcement" });
  }
});

router.get("/sender/:senderId", async (req, res) => {
  try {
    const announcements = await AnnouncementModel.getBySender(req.params.senderId);
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch announcements" });
  }
});

router.get("/user/:userId/:userType", async (req, res) => {
  try {
    const { userId, userType } = req.params;
    if (!["student", "parent", "teacher", "admin"].includes(userType)) {
      return res.status(400).json({ error: "Invalid user type" });
    }
    const announcements = await AnnouncementModel.getForUser(userId, userType as any);
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch announcements" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const announcement = await AnnouncementModel.update(parseInt(req.params.id), req.body);
    if (!announcement) {
      return res.status(404).json({ error: "Announcement not found" });
    }
    res.json(announcement);
  } catch (error) {
    res.status(500).json({ error: "Failed to update announcement" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await AnnouncementModel.delete(parseInt(req.params.id));
    if (!deleted) {
      return res.status(404).json({ error: "Announcement not found" });
    }
    res.json({ message: "Announcement deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete announcement" });
  }
});

router.post("/:id/read/:userId", async (req, res) => {
  try {
    const announcement = await AnnouncementModel.markAsRead(
      parseInt(req.params.id),
      req.params.userId
    );
    if (!announcement) {
      return res.status(404).json({ error: "Announcement not found" });
    }
    res.json(announcement);
  } catch (error) {
    res.status(500).json({ error: "Failed to mark announcement as read" });
  }
});

export default router;
