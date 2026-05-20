import { Router } from "express";
import { SchoolIDModel } from "../models/SchoolID";

const router = Router();

router.get("/user/:userId", async (req, res) => {
  try {
    const idCard = await SchoolIDModel.getForUser(req.params.userId);
    res.json(idCard);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch ID card" });
  }
});

export default router;
