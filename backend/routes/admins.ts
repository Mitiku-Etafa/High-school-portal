import { Router } from "express";
import { AdminModel } from "../models/Admin";

const router = Router();

router.get("/:id", async (req, res) => {
  try {
    const admin = await AdminModel.getById(req.params.id);
    res.json(admin);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch admin" });
  }
});

export default router;
