import { Router } from "express";
import { MessageModel } from "../models/Message";

const router = Router();

router.get("/conversation", async (req, res) => {
  const { userA, userB } = req.query;
  try {
    const messages = await MessageModel.getBetweenUsers(userA as string, userB as string);
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

export default router;
