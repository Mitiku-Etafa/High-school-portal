import { Router } from "express";
import { EventModel } from "../models/Event";

const router = Router();

router.get("/events", async (req, res) => {
  try {
    const events = await EventModel.list();
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

export default router;
