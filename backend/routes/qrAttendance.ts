import { Router } from "express";
import { AttendanceModel } from "../models/Attendance";

const router = Router();

router.post("/scan", async (req, res) => {
  const { studentId, courseId, qrCode } = req.body;
  try {
    // QR code logic would go here
    const attendance = await AttendanceModel.record({
      studentId,
      courseId,
      date: new Date().toISOString().split("T")[0],
      status: "present"
    });
    res.json({ success: true, id: attendance.id });
  } catch (error) {
    res.status(500).json({ error: "Failed to process QR attendance" });
  }
});

export default router;
