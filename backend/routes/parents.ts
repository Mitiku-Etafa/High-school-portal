import { Router } from "express";
import { ParentModel } from "../models/Parent";

const router = Router();

router.get("/:id", async (req, res) => {
  try {
    const parent = await ParentModel.getById(req.params.id);
    res.json(parent);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch parent" });
  }
});

export default router;
