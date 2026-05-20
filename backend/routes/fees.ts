import { Router } from "express";
import { FeeModel } from "../models/Fee";

const router = Router();

router.get("/student/:studentId", async (req, res) => {
  try {
    const fees = await FeeModel.getForStudent(req.params.studentId);
    res.json(fees);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch fees" });
  }
});

export default router;
