import { Router } from "express";
import { Event, EventModel } from "../models/Event";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const events = await EventModel.list();
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

router.get("/events", async (req, res) => {
  try {
    const events = await EventModel.list();
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

router.post("/events", async (req, res) => {
  try {
    const { title, description, startDate, endDate, location, organizerId } = req.body;
    const newEvent = await Event.create({
      title: title || "New Academic Event",
      description: description || "School calendar event",
      startDate: startDate || new Date().toISOString().split("T")[0],
      endDate: endDate || startDate || new Date().toISOString().split("T")[0],
      location: location || "School Main Campus",
      organizerId: organizerId || "admin-1"
    });
    res.status(201).json(newEvent);
  } catch (error) {
    console.error("Create event error:", error);
    res.status(500).json({ error: "Failed to create event" });
  }
});

export default router;