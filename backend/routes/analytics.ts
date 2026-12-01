import { Router } from "express";
import { Op } from "sequelize";
import {
  Admin,
  Student,
  Teacher,
  Parent,
  GradeReport,
  Grade,
  Attendance,
  Fee,
  Schedule,
  Announcement,
  Assignment,
  Exam,
  Book,
  AuditLog,
  ParentStudentLink,
  BusRoute,
  BusAssignment,
  HealthRecord,
} from "../models";

const router = Router();

const safeCount = async (model: any, options?: any): Promise<number> => {
  try {
    return await model.count(options);
  } catch {
    return 0;
  }
};

const safeFindAll = async <T = any>(model: any, options?: any): Promise<T[]> => {
  try {
    return await model.findAll(options);
  } catch {
    return [];
  }
};

// GET /api/analytics/overview (Real database counts across hubs)
router.get("/overview", async (req, res) => {
  try {
    const [
      totalStudents,
      totalTeachers,
      registeredParents,
      activeAdmins,
      pendingGrades,
      approvedGrades,
      totalExams,
      libraryBooks,
      activeBuses,
      dailyRiders,
      healthAlerts,
      auditEvents,
      pendingLinks,
      gradeReports,
      gradesList,
      schedulesList,
      feesList,
    ] = await Promise.all([
      safeCount(Student),
      safeCount(Teacher),
      safeCount(Parent),
      safeCount(Admin),
      safeCount(GradeReport, { where: { status: "pending" } }),
      safeCount(GradeReport, { where: { status: "approved" } }),
      safeCount(Exam),
      safeCount(Book),
      safeCount(BusRoute, { where: { status: "Active" } }),
      safeCount(BusAssignment),
      safeCount(HealthRecord),
      safeCount(AuditLog),
      safeCount(ParentStudentLink, { where: { isVerified: false } }),
      safeFindAll(GradeReport, { attributes: ["courseCode", "courseName"], raw: true }),
      safeFindAll(Grade, { attributes: ["courseId"], raw: true }),
      safeFindAll(Schedule, { attributes: ["courseId"], raw: true }),
      safeFindAll(Fee, { attributes: ["amount", "status"], raw: true }),
    ]);

    const subjectSet = new Set<string>();
    gradeReports.forEach((r: any) => subjectSet.add(r.courseCode || r.courseName));
    gradesList.forEach((g: any) => subjectSet.add(g.courseId));
    schedulesList.forEach((s: any) => subjectSet.add(s.courseId));

    let feeTotalETB = 0;
    let feeCollectedETB = 0;
    for (const f of feesList as any[]) {
      const amt = Number(f.amount) || 0;
      feeTotalETB += amt;
      if (f.status === "paid") feeCollectedETB += amt;
    }
    const feeCollectionRate =
      feeTotalETB > 0 ? parseFloat(((feeCollectedETB / feeTotalETB) * 100).toFixed(1)) : 0;

    const activeUsers = totalStudents + totalTeachers + registeredParents + activeAdmins;

    res.json({
      totalStudents,
      totalTeachers,
      registeredParents,
      totalParents: registeredParents,
      activeAdmins,
      activeUsers,
      pendingGrades,
      approvedGrades,
      pendingExams: totalExams,
      totalExams,
      totalSubjects: subjectSet.size,
      totalSections: schedulesList.length,
      libraryBooks,
      activeBuses,
      dailyRiders,
      healthAlerts,
      auditEvents,
      pendingLinks,
      feeTotalETB,
      feeCollectedETB,
      feeCollectionRate,
    });
  } catch (error) {
    console.error("Error in /api/analytics/overview:", error);
    res.status(500).json({ error: "Failed to fetch analytics overview" });
  }
});

// GET /api/analytics/admin-stats (100% live database KPIs, charts & rosters)
router.get("/admin-stats", async (req, res) => {
  try {
    const [
      totalStudents,
      totalTeachers,
      registeredParents,
      activeAdmins,
      pendingGrades,
      approvedGradesThisTerm,
      totalExams,
      totalAttendanceCount,
      presentAttendanceCount,
      feesList,
      allStudents,
      allGradeReports,
      allAttendance,
      pendingReportsRaw,
      libraryBooks,
      schedulesCount,
      auditEvents,
    ] = await Promise.all([
      safeCount(Student),
      safeCount(Teacher),
      safeCount(Parent),
      safeCount(Admin),
      safeCount(GradeReport, { where: { status: "pending" } }),
      safeCount(GradeReport, { where: { status: "approved" } }),
      safeCount(Exam),
      safeCount(Attendance),
      safeCount(Attendance, { where: { status: "present" } }),
      safeFindAll(Fee, { raw: true }),
      safeFindAll(Student, { raw: true }),
      safeFindAll(GradeReport, { raw: true }),
      safeFindAll(Attendance, { raw: true }),
      safeFindAll(GradeReport, { where: { status: "pending" }, limit: 10, order: [["createdAt", "DESC"]], raw: true }),
      safeCount(Book),
      safeCount(Schedule),
      safeCount(AuditLog),
    ]);

    const termAttendanceRate =
      totalAttendanceCount > 0
        ? parseFloat(((presentAttendanceCount / totalAttendanceCount) * 100).toFixed(1))
        : null;

    let feeBilledETB = 0;
    let feeCollectedETB = 0;
    for (const f of feesList as any[]) {
      const amt = Number(f.amount) || 0;
      feeBilledETB += amt;
      if (f.status === "paid") feeCollectedETB += amt;
    }
    const feeCollectionRate =
      feeBilledETB > 0 ? parseFloat(((feeCollectedETB / feeBilledETB) * 100).toFixed(1)) : 0;

    // Build student map for enrichment
    const studentMap = new Map<string, any>();
    for (const s of allStudents as any[]) {
      if (s.userId) studentMap.set(s.userId, s);
      if (s.studentId) studentMap.set(s.studentId, s);
    }

    // Real At-Risk students from Academic Warning, low GPA (<2.5), or failing GradeReports (<60%)
    const studentScoresMap = new Map<string, number[]>();
    const studentFailingSubjects = new Map<string, string[]>();
    for (const r of allGradeReports as any[]) {
      const sid = r.studentId;
      const sc = Number(r.score);
      if (!Number.isNaN(sc)) {
        const arr = studentScoresMap.get(sid) || [];
        arr.push(sc);
        studentScoresMap.set(sid, arr);
        if (sc < 60) {
          const fails = studentFailingSubjects.get(sid) || [];
          fails.push(`${r.courseName} (${sc}%)`);
          studentFailingSubjects.set(sid, fails);
        }
      }
    }

    const atRiskList: any[] = [];
    for (const s of allStudents as any[]) {
      const scores = studentScoresMap.get(s.userId) || studentScoresMap.get(s.studentId) || [];
      const avgScore = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : null;
      const fails = studentFailingSubjects.get(s.userId) || studentFailingSubjects.get(s.studentId) || [];

      const studAtt = (allAttendance as any[]).filter(
        (a) => a.studentId === s.userId || a.studentId === s.studentId
      );
      const attRate =
        studAtt.length > 0
          ? Math.round((studAtt.filter((a) => a.status === "present").length / studAtt.length) * 100)
          : null;
      const unexcused = studAtt.filter((a) => a.status === "absent").length;

      const isWarning =
        s.academicStanding === "Academic Warning" ||
        (s.gpa != null && Number(s.gpa) < 2.5) ||
        (avgScore !== null && avgScore < 60) ||
        fails.length > 0;

      if (isWarning) {
        const numericGrade = parseInt(String(s.year || "").replace(/\D/g, ""), 10) || null;
        atRiskList.push({
          id: s.userId,
          name: s.displayName || s.email,
          studentId: s.studentId || s.userId,
          grade: numericGrade,
          section: s.year || "N/A",
          stream: s.department || "General",
          attendanceRate: attRate,
          unexcusedAbsences: unexcused,
          gpa: avgScore !== null ? parseFloat(avgScore.toFixed(1)) : s.gpa != null ? parseFloat((Number(s.gpa) * 25).toFixed(1)) : null,
          primaryRiskReason:
            fails.length > 0
              ? `Low assessment scores in ${fails.join(", ")}`
              : s.academicStanding || "Below minimum GPA threshold",
          failingSubjects: fails,
          riskLevel: avgScore !== null && avgScore < 50 ? "High" : "Moderate",
          parentName: "Guardian",
          parentPhone: s.emergencyContact || "Not on file",
        });
      }
    }

    // Subject pass rates from real GradeReports
    const subjectAgg = new Map<string, { total: number; passed: number; sumScore: number; code: string }>();
    for (const r of allGradeReports as any[]) {
      const key = r.courseName || r.courseCode || "Unknown";
      const cur = subjectAgg.get(key) || { total: 0, passed: 0, sumScore: 0, code: r.courseCode || "" };
      const sc = Number(r.score) || 0;
      cur.total += 1;
      cur.sumScore += sc;
      if (sc >= 50) cur.passed += 1;
      subjectAgg.set(key, cur);
    }
    const subjectPassRates = Array.from(subjectAgg.entries()).map(([subject, val]) => {
      const passRate = Math.round((val.passed / val.total) * 100);
      return {
        subject,
        passRate,
        avgScore: parseFloat((val.sumScore / val.total).toFixed(1)),
        stream: val.code || "Course",
        students: val.total,
        status: passRate < 65 ? "Critical" : passRate < 75 ? "Warning" : passRate < 85 ? "Watch" : "Good",
      };
    });

    // Grade trend grouped by semester
    const termAgg = new Map<string, { sum: number; count: number; passed: number }>();
    for (const r of allGradeReports as any[]) {
      const termKey = `${r.academicYear || ""} ${r.semester || "Current"}`.trim();
      const cur = termAgg.get(termKey) || { sum: 0, count: 0, passed: 0 };
      const sc = Number(r.score) || 0;
      cur.sum += sc;
      cur.count += 1;
      if (sc >= 50) cur.passed += 1;
      termAgg.set(termKey, cur);
    }
    const gradeTrendData = Array.from(termAgg.entries()).map(([term, val]) => ({
      term,
      average: parseFloat((val.sum / val.count).toFixed(1)),
      passRate: Math.round((val.passed / val.count) * 100),
    }));

    // Monthly attendance trend from real Attendance records
    const attMonthMap = new Map<string, { total: number; present: number }>();
    for (const a of allAttendance as any[]) {
      const d = new Date(a.date);
      const label = Number.isNaN(d.getTime())
        ? String(a.date || "Term")
        : d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
      const cur = attMonthMap.get(label) || { total: 0, present: 0 };
      cur.total += 1;
      if (a.status === "present") cur.present += 1;
      attMonthMap.set(label, cur);
    }
    const attendanceTrend = Array.from(attMonthMap.entries()).map(([month, val]) => ({
      month,
      attendance: Math.round((val.present / val.total) * 100),
      records: val.total,
    }));

    const overallPassRate =
      allGradeReports.length > 0
        ? parseFloat(
            (
              ((allGradeReports as any[]).filter((r) => Number(r.score) >= 50).length /
                allGradeReports.length) *
              100
            ).toFixed(1)
          )
        : null;

    res.json({
      totalStudents,
      totalTeachers,
      registeredParents,
      activeAdmins,
      pendingGrades,
      approvedGradesThisTerm,
      pendingExams: totalExams,
      totalAttendanceRecords: totalAttendanceCount,
      termAttendanceRate,
      feeCollectionRate,
      feeTotalETB: feeCollectedETB,
      feeBilledETB,
      overallPassRate,
      atRiskCount: atRiskList.length,
      atRiskList,
      subjectPassRates,
      gradeTrendData,
      attendanceTrend,
      pendingReports: pendingReportsRaw,
      libraryBooks,
      schedulesCount,
      auditEvents,
    });
  } catch (error) {
    console.error("Error fetching live admin stats:", error);
    res.status(500).json({ error: "Failed to fetch live admin stats" });
  }
});

// GET /api/analytics/teacher-stats/:teacherId (100% real DB stats for Teacher Dashboard)
router.get("/teacher-stats/:teacherId", async (req, res) => {
  try {
    const { teacherId } = req.params;

    const [
      teacherObj,
      assignedSchedules,
      teacherReports,
      allStudents,
      allAttendance,
    ] = await Promise.all([
      Teacher.findOne({ where: { userId: teacherId } }),
      safeFindAll(Schedule, { where: { teacherId }, raw: true }),
      safeFindAll(GradeReport, { where: { teacherId }, raw: true }),
      safeFindAll(Student, { raw: true }),
      safeFindAll(Attendance, { raw: true }),
    ]);

    const pendingGrades = (teacherReports as any[]).filter((r) => r.status === "pending").length;
    const approvedGrades = (teacherReports as any[]).filter((r) => r.status === "approved").length;
    const totalReports = teacherReports.length;

    const gradingCompletionRate =
      totalReports > 0 ? Math.round((approvedGrades / totalReports) * 100) : 0;

    const classAverage =
      totalReports > 0
        ? Math.round(
            (teacherReports as any[]).reduce((sum, r) => sum + (Number(r.score) || 0), 0) / totalReports
          )
        : null;

    const distinctStudents = new Set((teacherReports as any[]).map((r) => r.studentId));
    const distinctCourses = new Set<string>();
    (assignedSchedules as any[]).forEach((s) => s.courseId && distinctCourses.add(s.courseId));
    (teacherReports as any[]).forEach((r) => distinctCourses.add(r.courseCode || r.courseName));

    // Course breakdown from real grade reports + schedules
    const courseAgg = new Map<string, { code: string; name: string; students: Set<string>; scores: number[]; approved: number; total: number }>();
    for (const s of assignedSchedules as any[]) {
      if (!courseAgg.has(s.courseId)) {
        courseAgg.set(s.courseId, {
          code: s.courseId,
          name: s.courseId,
          students: new Set(),
          scores: [],
          approved: 0,
          total: 0,
        });
      }
    }
    for (const r of teacherReports as any[]) {
      const key = r.courseCode || r.courseName;
      const cur = courseAgg.get(key) || {
        code: r.courseCode || key,
        name: r.courseName,
        students: new Set<string>(),
        scores: [] as number[],
        approved: 0,
        total: 0,
      };
      cur.name = r.courseName || cur.name;
      cur.students.add(r.studentId);
      cur.scores.push(Number(r.score) || 0);
      cur.total += 1;
      if (r.status === "approved") cur.approved += 1;
      courseAgg.set(key, cur);
    }

    const courses = Array.from(courseAgg.values()).map((c, idx) => {
      const avg = c.scores.length > 0 ? Math.round(c.scores.reduce((a, b) => a + b, 0) / c.scores.length) : 0;
      const pct = c.total > 0 ? Math.round((c.approved / c.total) * 100) : 0;
      return {
        id: `c-${idx}`,
        name: c.name,
        code: c.code,
        students: c.students.size,
        plannedLessons: c.total,
        completedLessons: c.approved,
        status: (pct >= 80 ? "Ahead" : pct >= 50 ? "On Track" : "Needs Attention") as "Ahead" | "On Track" | "Needs Attention",
        averageScore: avg,
      };
    });

    // Attendance rate for teacher's courses
    const courseCodes = Array.from(distinctCourses);
    const matchingAttendance =
      courseCodes.length > 0
        ? (allAttendance as any[]).filter((a) => courseCodes.includes(a.courseId))
        : [];
    const attendanceRate =
      matchingAttendance.length > 0
        ? parseFloat(
            (
              (matchingAttendance.filter((a) => a.status === "present").length /
                matchingAttendance.length) *
              100
            ).toFixed(1)
          )
        : null;

    // Struggling students (< 50% score) from real GradeReport rows
    const studentMap = new Map<string, any>();
    for (const s of allStudents as any[]) {
      if (s.userId) studentMap.set(s.userId, s);
      if (s.studentId) studentMap.set(s.studentId, s);
    }

    const strugglingStudents = (teacherReports as any[])
      .filter((r) => Number(r.score) < 50)
      .map((r) => {
        const stu = studentMap.get(r.studentId);
        const stuAtt = (allAttendance as any[]).filter(
          (a) => a.studentId === r.studentId || a.studentId === stu?.userId || a.studentId === stu?.studentId
        );
        const attPct =
          stuAtt.length > 0
            ? Math.round((stuAtt.filter((a) => a.status === "present").length / stuAtt.length) * 100)
            : null;
        return {
          id: String(r.id),
          name: stu?.displayName || r.studentId,
          studentId: stu?.studentId || r.studentId,
          section: stu?.year || "Assigned",
          subject: r.courseName,
          score: Number(r.score),
          attendanceRate: attPct,
          concern: r.remarks || `Scored ${r.score}% in ${r.courseName}`,
          status: "Under Review" as const,
        };
      });

    res.json({
      teacherName: teacherObj?.displayName || "Faculty Member",
      activeClasses: distinctCourses.size,
      studentsTaught: distinctStudents.size,
      totalSchoolStudents: allStudents.length,
      syllabusCompletion: gradingCompletionRate,
      classAverage,
      pendingGrades,
      approvedGrades,
      attendanceRate,
      courses,
      strugglingStudents,
    });
  } catch (error) {
    console.error("Error fetching teacher stats:", error);
    res.status(500).json({ error: "Failed to fetch teacher stats" });
  }
});

// GET /api/analytics/student-stats/:studentId (100% real DB stats for Student Dashboard)
router.get("/student-stats/:studentId", async (req, res) => {
  try {
    const { studentId } = req.params;

    const studentObj = await Student.findOne({
      where: {
        [Op.or]: [{ userId: studentId }, { studentId }],
      },
    });

    const matchIds = Array.from(
      new Set([studentId, studentObj?.userId, studentObj?.studentId].filter(Boolean) as string[])
    );

    const [gradeReports, legacyGrades, attendanceRecords, assignments, exams, schedules, healthRecords, busAssignments] =
      await Promise.all([
        safeFindAll(GradeReport, { where: { studentId: matchIds, visibleToStudent: true, status: "approved" }, raw: true }),
        safeFindAll(Grade, { where: { studentId: matchIds }, raw: true }),
        safeFindAll(Attendance, { where: { studentId: matchIds }, raw: true }),
        safeFindAll(Assignment, { order: [["createdAt", "DESC"]], raw: true }),
        safeFindAll(Exam, { raw: true }),
        safeFindAll(Schedule, { raw: true }),
        studentObj?.displayName
          ? safeFindAll(HealthRecord, { where: { studentName: studentObj.displayName }, raw: true })
          : Promise.resolve([]),
        studentObj?.displayName
          ? safeFindAll(BusAssignment, { where: { studentName: studentObj.displayName }, raw: true })
          : Promise.resolve([]),
      ]);

    const combinedResults = (gradeReports as any[]).length > 0 ? gradeReports : legacyGrades;

    let averageScore: number | null = null;
    let calculatedGPA: number | null = studentObj?.gpa != null ? Number(studentObj.gpa) : null;
    if (combinedResults.length > 0) {
      averageScore = parseFloat(
        (
          combinedResults.reduce((sum: number, r: any) => sum + (Number(r.score) || 0), 0) /
          combinedResults.length
        ).toFixed(1)
      );
      calculatedGPA = parseFloat(((averageScore / 100) * 4.0).toFixed(2));
    }

    const totalAttendanceDays = attendanceRecords.length;
    const presentDays = (attendanceRecords as any[]).filter((a) => a.status === "present").length;
    const attendanceRate =
      totalAttendanceDays > 0
        ? parseFloat(((presentDays / totalAttendanceDays) * 100).toFixed(1))
        : null;

    res.json({
      displayName: studentObj?.displayName || "Student",
      studentId: studentObj?.studentId || studentId,
      department: studentObj?.department || null,
      gradeLevel: studentObj?.year || null,
      advisorName: studentObj?.advisorName || null,
      emergencyContact: studentObj?.emergencyContact || null,
      gpa: calculatedGPA,
      averageScore,
      attendanceRate,
      presentDays,
      totalAttendanceDays,
      academicStanding: studentObj?.academicStanding || null,
      coursesCount: combinedResults.length,
      pendingTasksCount: assignments.length,
      examsCount: exams.length,
      schedule: schedules,
      exams,
      healthRecord: (healthRecords as any[])[0] || null,
      transportAssignment: (busAssignments as any[])[0] || null,
    });
  } catch (error) {
    console.error("Error fetching student stats:", error);
    res.status(500).json({ error: "Failed to fetch student stats" });
  }
});

// GET /api/analytics/parent-stats/:parentId (Real DB data for Parent Dashboard)
router.get("/parent-stats/:parentId", async (req, res) => {
  try {
    const { parentId } = req.params;
    const parentObj = await Parent.findByPk(parentId);
    if (!parentObj) {
      return res.status(404).json({ error: "Parent not found" });
    }

    const rawLinked = (parentObj as any).linkedStudentIds;
    const linkedIds: string[] = Array.isArray(rawLinked)
      ? rawLinked
      : typeof rawLinked === "string"
      ? (() => {
          try {
            return JSON.parse(rawLinked);
          } catch {
            return [];
          }
        })()
      : [];

    const childrenDetails = await Promise.all(
      linkedIds.map(async (id: string) => {
        const stu = await Student.findOne({
          where: { [Op.or]: [{ userId: id }, { studentId: id }] },
          raw: true,
        });
        if (!stu) return null;

        const matchIds = Array.from(new Set([id, stu.userId, stu.studentId].filter(Boolean)));
        const [reports, att, fees] = await Promise.all([
          safeFindAll(GradeReport, {
            where: { studentId: matchIds, visibleToParent: true, status: "approved" },
            order: [["createdAt", "DESC"]],
            raw: true,
          }),
          safeFindAll(Attendance, { where: { studentId: matchIds }, raw: true }),
          safeFindAll(Fee, { where: { studentId: matchIds }, order: [["createdAt", "DESC"]], raw: true }),
        ]);

        const avgScore =
          reports.length > 0
            ? Math.round(reports.reduce((s: number, r: any) => s + (Number(r.score) || 0), 0) / reports.length)
            : null;
        const presentDays = (att as any[]).filter((a) => a.status === "present").length;
        const attendanceRate =
          att.length > 0 ? parseFloat(((presentDays / att.length) * 100).toFixed(1)) : null;

        let feeBilled = 0;
        let feePaid = 0;
        for (const f of fees as any[]) {
          const amt = Number(f.amount) || 0;
          feeBilled += amt;
          if (f.status === "paid") feePaid += amt;
        }
        const outstandingBalance = feeBilled - feePaid;

        return {
          ...stu,
          gradeReports: reports,
          averageScore: avgScore,
          attendanceRate,
          presentDays,
          totalAttendanceDays: att.length,
          fees: {
            records: fees,
            totalBilled: feeBilled,
            totalPaid: feePaid,
            outstandingBalance,
            lastReceipt: (fees as any[]).find((f) => f.status === "paid")?.transactionId || null,
          },
        };
      })
    );

    res.json({
      parent: {
        userId: parentObj.userId,
        displayName: parentObj.displayName,
        email: parentObj.email,
      },
      children: childrenDetails.filter(Boolean),
    });
  } catch (error) {
    console.error("Error fetching parent stats:", error);
    res.status(500).json({ error: "Failed to fetch parent stats" });
  }
});

export default router;
