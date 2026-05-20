import { Router } from "express";
import { GradeReportModel } from "../models/GradeReport";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const report = await GradeReportModel.create(req.body);
    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ error: "Failed to create grade report" });
  }
});

router.get("/", async (req, res) => {
  try {
    const reports = await GradeReportModel.getAll();
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch grade reports" });
  }
});

router.get("/pending", async (req, res) => {
  try {
    const reports = await GradeReportModel.getPending();
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch pending grade reports" });
  }
});

router.get("/teacher/:teacherId", async (req, res) => {
  try {
    const reports = await GradeReportModel.getByTeacher(req.params.teacherId);
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch grade reports" });
  }
});

router.get("/student/:studentId", async (req, res) => {
  try {
    const reports = await GradeReportModel.getByStudent(req.params.studentId);
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch grade reports" });
  }
});

router.get("/parent/:studentIds", async (req, res) => {
  try {
    const studentIds = req.params.studentIds.split(",");
    const reports = await GradeReportModel.getByParent(studentIds);
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch grade reports" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const report = await GradeReportModel.getById(parseInt(req.params.id));
    if (!report) {
      return res.status(404).json({ error: "Grade report not found" });
    }
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch grade report" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const report = await GradeReportModel.update(parseInt(req.params.id), req.body);
    if (!report) {
      return res.status(404).json({ error: "Grade report not found" });
    }
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: "Failed to update grade report" });
  }
});

router.post("/:id/approve", async (req, res) => {
  try {
    const { adminId, visibleToStudent, visibleToParent } = req.body;
    await GradeReportModel.approve(
      parseInt(req.params.id),
      adminId,
      visibleToStudent,
      visibleToParent
    );
    res.json({ message: "Grade report approved successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to approve grade report" });
  }
});

router.post("/:id/reject", async (req, res) => {
  try {
    const { remarks } = req.body;
    await GradeReportModel.reject(parseInt(req.params.id), remarks);
    res.json({ message: "Grade report rejected successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to reject grade report" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await GradeReportModel.delete(parseInt(req.params.id));
    if (!deleted) {
      return res.status(404).json({ error: "Grade report not found" });
    }
    res.json({ message: "Grade report deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete grade report" });
  }
});

export default router;
