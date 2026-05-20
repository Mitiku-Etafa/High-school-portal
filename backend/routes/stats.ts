import { Router } from "express";
import { Grade, Attendance } from "../models";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const [gradesCount, attendanceCount] = await Promise.all([
      Grade.count(),
      Attendance.count()
    ]);
    
    res.json({
      totalGrades: gradesCount,
      totalAttendanceRecords: attendanceCount
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

export default router;
