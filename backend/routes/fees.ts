import { Router } from "express";
import { Fee, FeeModel } from "../models/Fee";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const fees = await FeeModel.getAll();
    res.json(fees);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch fees" });
  }
});

router.get("/student/:studentId", async (req, res) => {
  try {
    const fees = await FeeModel.getForStudent(req.params.studentId);
    res.json(fees);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch fees" });
  }
});

router.post("/", async (req, res) => {
  try {
    const fee = await Fee.create(req.body);
    res.status(201).json(fee);
  } catch (error) {
    res.status(500).json({ error: "Failed to create fee transaction" });
  }
});

export default router;