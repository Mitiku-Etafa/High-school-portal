import { Router } from "express";
import { BookModel } from "../models/Book";

const router = Router();

router.get("/search", async (req, res) => {
  const query = req.query.q as string;
  try {
    const books = await BookModel.search(query);
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: "Failed to search books" });
  }
});

export default router;
