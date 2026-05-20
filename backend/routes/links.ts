import { Router } from "express";
import { ParentStudentLinkModel } from "../models/ParentStudentLink";

const router = Router();

router.get("/parent/:parentId", async (req, res) => {
  try {
    const links = await ParentStudentLinkModel.getLinksForParent(req.params.parentId);
    res.json(links);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch links" });
  }
});

export default router;
