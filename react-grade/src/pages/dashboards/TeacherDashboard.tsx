import React, { useState, useEffect, useMemo } from "react";
import {
  BookOpen,
  Users,
  Clock,
  PlusCircle,
  CheckCircle,
  ArrowRight,
  ChevronRight,
  GraduationCap,
  Calendar,
  ListTodo,
  Zap,
  Layers,
  AlertTriangle,
  Award,
  CheckSquare,
  FileEdit,
  Megaphone,
  TrendingUp,
  FileText,
  UserCheck,
  Send,
  X,
  Sparkles,
  PhoneCall,
  Bell,
  CheckCheck,
  Search,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const containerVariants: any = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 }
  }
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 }
  }
};

interface TeachingScheduleItem {
  period: number;
  time: string;
  courseCode: string;
  subjectName: string;
  section: string;
  room: string;
  status: "Completed" | "Current" | "Upcoming";
  studentsCount: number;
  topic: string;
}

interface CourseProgress {
  id: string;
  name: string;
  code: string;
  grade: number;
  section: string;
  students: number;
  plannedLessons: number;
  completedLessons: number;
  status: "Ahead" | "On Track" | "Needs Attention";
  averageScore: number;
}

interface StrugglingStudent {
  id: string;
  name: string;
  studentId: string;
  section: string;
  subject: string;
  score: number;
  attendanceRate: number;
  concern: string;
  status: "Under Review" | "Parent Notified" | "Remedial Scheduled";
}

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();

  const teacherName = user?.displayName || profile?.displayName || "Mr. Abebe Tesfaye";
  const teacherEmail = user?.email || "a.tesfaye@school.edu.et";
  const department = "Department of Natural Sciences & Mathematics";

  // Today's Teaching Schedule
  const [schedule, setSchedule] = useState<TeachingScheduleItem[]>([
    {
      period: 1,
      time: "08:30 AM – 09:15 AM",
      courseCode: "PHY-10",
      subjectName: "General Physics (Mechanics)",
      section: "Grade 10A",
      room: "Room 104",
      status: "Completed",
      studentsCount: 42,
      topic: "Newton's Second Law & Friction Calculations"
    },
    {
      period: 2,
      time: "09:20 AM – 10:05 AM",
      courseCode: "PHY-11",
      subjectName: "Natural Science Physics",
      section: "Grade 11B",
      room: "Science Lab 2",
      status: "Current",
      studentsCount: 38,
      topic: "Electromagnetic Induction & Faraday's Experiment"
    },
    {
      period: 4,
      time: "11:15 AM – 12:00 PM",
      courseCode: "MATH-9",
      subjectName: "Mathematics (Algebra Foundations)",
      section: "Grade 9C",
      room: "Room 201",
      status: "Upcoming",
      studentsCount: 45,
      topic: "Factoring Quadratic Polynomials"
    },
    {
      period: 6,
      time: "02:15 PM – 03:00 PM",
      courseCode: "PHY-12",
      subjectName: "Preparatory Physics (Advanced)",
      section: "Grade 12A",
      room: "Room 302",
      status: "Upcoming",
      studentsCount: 40,
      topic: "Quantum Theory & Wave-Particle Duality"
    }
  ]);

  // Syllabus Coverage & Lessons Tracker
  const [courses, setCourses] = useState<CourseProgress[]>([
    {
      id: "c1",
      name: "Grade 10 General Physics",
      code: "PHY-10",
      grade: 10,
      section: "10A",
      students: 42,
      plannedLessons: 32,
      completedLessons: 28,
      status: "On Track",
      averageScore: 82
    },
    {
      id: "c2",
      name: "Grade 11 Natural Science Physics",
      code: "PHY-11",
      grade: 11,
      section: "11B",
      students: 38,
      plannedLessons: 30,
      completedLessons: 26,
      status: "Ahead",
      averageScore: 86
    },
    {
      id: "c3",
      name: "Grade 9 Mathematics",
      code: "MATH-9",
      grade: 9,
      section: "9C",
      students: 45,
      plannedLessons: 34,
      completedLessons: 23,
      status: "Needs Attention",
      averageScore: 71
    },
    {
      id: "c4",
      name: "Grade 12 Preparatory Physics",
      code: "PHY-12",
      grade: 12,
      section: "12A",
      students: 40,
      plannedLessons: 36,
      completedLessons: 33,
      status: "Ahead",
      averageScore: 89
    }
  ]);

  // Students Needing Remedial Attention / Intervention Flags
  const [strugglingStudents, setStrugglingStudents] = useState<StrugglingStudent[]>([
    {
      id: "s1",
      name: "Yonas Tadesse",
      studentId: "STU-2024-042",
      section: "Grade 10A",
      subject: "Physics (Mechanics)",
      score: 42,
      attendanceRate: 72,
      concern: "Scored 42% on Midterm Mechanics and missed 4 practical lab sessions.",
      status: "Under Review"
    },
    {
      id: "s2",
      name: "Beti Hailu",
      studentId: "STU-2024-089",
      section: "Grade 9C",
      subject: "Mathematics (Algebra)",
      score: 48,
      attendanceRate: 85,
      concern: "Difficulty factoring multi-variable quadratics; missed 2 homework assignments.",
      status: "Parent Notified"
    },
    {
      id: "s3",
      name: "Dawit Alemu",
      studentId: "STU-2024-115",
      section: "Grade 11B",
      subject: "Physics",
      score: 46,
      attendanceRate: 68,
      concern: "Frequent unexcused lateness; requires after-school problem solving lab.",
      status: "Remedial Scheduled"
    }
  ]);

  // Modals state
  const [isLogLessonOpen, setIsLogLessonOpen] = useState(false);
  const [selectedCourseForLog, setSelectedCourseForLog] = useState<CourseProgress | null>(null);
  const [logTopicTitle, setLogTopicTitle] = useState("");
  const [logNotes, setLogNotes] = useState("");
  const [logSuccess, setLogSuccess] = useState(false);

  const [isInterveneModalOpen, setIsInterveneModalOpen] = useState(false);
  const [selectedStudentForIntervene, setSelectedStudentForIntervene] = useState<StrugglingStudent | null>(null);
  const [interventionType, setInterventionType] = useState<"Parent Alert" | "Remedial Class" | "Counseling Referral">("Parent Alert");
  const [interventionNote, setInterventionNote] = useState("");
  const [interveneSuccess, setInterveneSuccess] = useState(false);

  // Live Database Stats
  const [liveTeacherStats, setLiveTeacherStats] = useState<{
    studentsTaught?: number;
    activeClasses?: number;
    syllabusCompletion?: number;
    pendingGrades?: number;
  }>({});

  useEffect(() => {
    const teacherId = user?.id || "teacher-1";
    fetch(`/api/analytics/teacher-stats/${teacherId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.error) {
          setLiveTeacherStats(data);
        }
      })
      .catch((err) => console.warn("Failed to fetch teacher stats from DB:", err));

    fetch(`/api/schedule/teacher/${teacherId}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setSchedule(
            data.map((item: any, idx: number) => ({
              period: idx + 1,
              time: `${item.startTime} – ${item.endTime}`,
              courseCode: item.courseId || "COURSE",
              subjectName: item.courseId?.includes("PHY") ? "General Physics" : "Mathematics",
              section: "Grade 10A",
              room: item.room || "Room 101",
              status: (idx === 0 ? "Current" : "Upcoming") as "Completed" | "Upcoming" | "Current",
              studentsCount: 38,
              topic: "Curriculum Lecture & Problem Set"
            }))
          );
        }
      })
      .catch((err) => console.warn("Failed to fetch teacher schedule from DB:", err));
  }, [user]);

  // Stats calculation
  const calculatedTotalStudents = useMemo(() => courses.reduce((sum, c) => sum + c.students, 0), [courses]);
  const totalStudents = liveTeacherStats.studentsTaught ?? calculatedTotalStudents;

  const calculatedCoverage = useMemo(() => {
    const totalPlanned = courses.reduce((sum, c) => sum + c.plannedLessons, 0);
    const totalDone = courses.reduce((sum, c) => sum + c.completedLessons, 0);
    return Math.round((totalDone / (totalPlanned || 1)) * 100);
  }, [courses]);
  const overallCoverage = liveTeacherStats.syllabusCompletion ?? calculatedCoverage;

  const classAverage = useMemo(() => {
    const avg = courses.reduce((sum, c) => sum + c.averageScore, 0) / (courses.length || 1);
    return Math.round(avg);
  }, [courses]);

  // Handle lesson log
  const handleOpenLogLesson = (course: CourseProgress) => {
    setSelectedCourseForLog(course);
    setLogTopicTitle("");
    setLogNotes("");
    setLogSuccess(false);
    setIsLogLessonOpen(true);
  };

  const handleSubmitLessonLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourseForLog) return;

    setCourses((prev) =>
      prev.map((c) => {
        if (c.id === selectedCourseForLog.id) {
          const newDone = Math.min(c.plannedLessons, c.completedLessons + 1);
          const pct = (newDone / c.plannedLessons) * 100;
          return {
            ...c,
            completedLessons: newDone,
            status: pct >= 85 ? "Ahead" : pct >= 75 ? "On Track" : "Needs Attention"
          };
        }
        return c;
      })
    );

    setLogSuccess(true);
    setTimeout(() => {
      setIsLogLessonOpen(false);
      setLogSuccess(false);
    }, 1300);
  };

  // Handle Intervention submission
  const handleOpenIntervene = (student: StrugglingStudent) => {
    setSelectedStudentForIntervene(student);
    setInterventionType("Parent Alert");
    setInterventionNote(`Academic follow-up regarding ${student.subject} performance (Current score: ${student.score}%).`);
    setInterveneSuccess(false);
    setIsInterveneModalOpen(true);
  };

  const handleSubmitIntervention = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentForIntervene) return;

    setStrugglingStudents((prev) =>
      prev.map((s) => {
        if (s.id === selectedStudentForIntervene.id) {
          return {
            ...s,
            status:
              interventionType === "Parent Alert"
                ? "Parent Notified"
                : interventionType === "Remedial Class"
                ? "Remedial Scheduled"
                : "Under Review"
          };
        }
        return s;
      })
    );

    setInterveneSuccess(true);
    setTimeout(() => {
      setIsInterveneModalOpen(false);
      setInterveneSuccess(false);
    }, 1300);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8 p-1 sm:p-2 font-sans"
    >
      {/* Teacher Hero Banner matching reference UI */}
      <motion.div
        variants={itemVariants}
        className="rounded-3xl bg-[#0088cc] p-6 sm:p-8 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden"
      >
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
            Welcome back!
          </h1>
          <p className="text-blue-100 text-sm sm:text-base font-normal mt-2">
            Here's your teaching platform overview for today.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap relative z-10">
          <button
            onClick={() => navigate("/dashboard/attendance-management")}
            className="px-4 py-2.5 rounded-xl bg-white text-[#0088cc] font-bold text-xs shadow-xs hover:bg-blue-50 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <CheckSquare size={16} />
            <span>Take Attendance</span>
          </button>
          <button
            onClick={() => navigate("/dashboard/teacher/grades")}
            className="px-4 py-2.5 rounded-xl bg-white/15 text-white border border-white/20 font-bold text-xs hover:bg-white/25 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Award size={16} />
            <span>Enter Marks</span>
          </button>
          <button
            onClick={() => navigate("/dashboard/teacher/announcements")}
            className="px-4 py-2.5 rounded-xl bg-white/15 text-white border border-white/20 font-bold text-xs hover:bg-white/25 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Megaphone size={16} />
            <span>Post Notice</span>
          </button>
        </div>
      </motion.div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <TeacherStatCard
          label="Total Students"
          value={totalStudents}
          sub="Across 4 Sections"
          icon={<Users size={22} />}
          color="indigo"
          onClick={() => navigate("/dashboard/teacher/courses")}
        />
        <TeacherStatCard
          label="Periods Today"
          value={schedule.length}
          sub="Next: Lab 2 @ 09:20"
          icon={<Clock size={22} />}
          color="blue"
          onClick={() => navigate("/dashboard/schedule")}
        />
        <TeacherStatCard
          label="Syllabus Progress"
          value={`${overallCoverage}%`}
          sub="MOE Plan on Track"
          icon={<BookOpen size={22} />}
          color="emerald"
          onClick={() => navigate("/dashboard/teacher/courses")}
        />
        <TeacherStatCard
          label="Subject Average"
          value={`${classAverage}%`}
          sub="Class Performance"
          icon={<TrendingUp size={22} />}
          color="violet"
          onClick={() => navigate("/dashboard/teacher/grades")}
        />
        <TeacherStatCard
          label="Support Needed"
          value={strugglingStudents.length}
          sub="Remedial Candidates"
          icon={<AlertTriangle size={22} />}
          color="rose"
          onClick={() => {
            const el = document.getElementById("remedial-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        />
      </div>

      {/* Main Grid: Today's Schedule & Syllabus Coverage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Today's Teaching Schedule (Left 7 Cols) */}
        <motion.div
          variants={itemVariants}
          className="col-span-12 lg:col-span-7 card p-6 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100 flex-wrap">
              <div>
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <Calendar size={18} />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Today's Teaching Schedule</h3>
                </div>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  Active timetable for today ({new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })})
                </p>
              </div>
              <button
                onClick={() => navigate("/dashboard/schedule")}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1 cursor-pointer"
              >
                Full Timetable <ChevronRight size={14} />
              </button>
            </div>

            <div className="space-y-3.5">
              {schedule.map((item) => (
                <div
                  key={item.period}
                  className={cn(
                    "p-4 sm:p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4",
                    item.status === "Current"
                      ? "bg-indigo-50/50 border-indigo-200 ring-2 ring-indigo-500/10 shadow-sm"
                      : item.status === "Completed"
                      ? "bg-slate-50/60 border-slate-200/70 opacity-80"
                      : "bg-white border-slate-200/80 hover:border-slate-300"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "w-12 h-12 rounded-xl flex flex-col items-center justify-center shrink-0 font-black",
                        item.status === "Current"
                          ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                          : item.status === "Completed"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-100 text-slate-700"
                      )}
                    >
                      <span className="text-[10px] uppercase font-bold tracking-wider leading-none">Period</span>
                      <span className="text-lg leading-tight">{item.period}</span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100">
                          {item.section}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">•</span>
                        <span className="text-xs font-bold text-slate-600">{item.time}</span>
                        <span className="text-[10px] font-bold text-slate-400">•</span>
                        <span className="text-xs font-semibold text-slate-500">{item.room}</span>
                      </div>
                      <h4 className="text-base font-black text-slate-900 tracking-tight">{item.subjectName}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        <strong className="text-slate-700">Topic:</strong> {item.topic}
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0">
                    <span
                      className={cn(
                        "px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider",
                        item.status === "Current"
                          ? "bg-indigo-600 text-white animate-pulse"
                          : item.status === "Completed"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-slate-100 text-slate-600"
                      )}
                    >
                      {item.status === "Current" ? "In Progress" : item.status}
                    </span>

                    <button
                      onClick={() => navigate(`/dashboard/attendance-management`)}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1 active:scale-95"
                    >
                      <CheckSquare size={13} />
                      <span>{item.status === "Completed" ? "Review Roll" : "Take Roll"}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Total allocated periods today: <strong>4 periods (3 hours)</strong></span>
            <span className="font-semibold text-indigo-600">Break Period: 10:05 – 10:30 AM</span>
          </div>
        </motion.div>

        {/* Syllabus Coverage & Lessons Tracker (Right 5 Cols) */}
        <motion.div
          variants={itemVariants}
          className="col-span-12 lg:col-span-5 card p-6 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <BookOpen size={18} />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Syllabus Coverage</h3>
                </div>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  Planned lessons vs. completed syllabus targets
                </p>
              </div>
              <button
                onClick={() => navigate("/dashboard/teacher/courses")}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1 cursor-pointer"
              >
                All Courses <ChevronRight size={14} />
              </button>
            </div>

            <div className="space-y-4">
              {courses.map((course) => {
                const percent = Math.round((course.completedLessons / course.plannedLessons) * 100);
                return (
                  <div
                    key={course.id}
                    className="p-4 rounded-2xl border border-slate-100 bg-slate-50/40 hover:bg-slate-50 hover:border-slate-200 transition-all space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                            {course.section}
                          </span>
                          <span className="text-xs font-bold text-slate-900">{course.name}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {course.students} Students • Average: <strong>{course.averageScore}%</strong>
                        </p>
                      </div>

                      <span
                        className={cn(
                          "px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider shrink-0",
                          course.status === "Ahead"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : course.status === "On Track"
                            ? "bg-blue-50 text-blue-700 border border-blue-200"
                            : "bg-rose-50 text-rose-700 border border-rose-200"
                        )}
                      >
                        {course.status}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-bold text-slate-500">
                        <span>
                          {course.completedLessons} of {course.plannedLessons} Lessons Completed
                        </span>
                        <span className="text-slate-800">{percent}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all duration-700",
                            percent >= 85 ? "bg-emerald-600" : percent >= 75 ? "bg-indigo-600" : "bg-amber-500"
                          )}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>

                    {/* Quick Action Button */}
                    <div className="flex justify-end pt-1">
                      <button
                        onClick={() => handleOpenLogLesson(course)}
                        className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <PlusCircle size={13} />
                        <span>Log Completed Lesson</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Overall MOE Curriculum Target: <strong>Week 7 (75%)</strong></span>
            <span className="font-bold text-emerald-600">Avg. 84% Complete</span>
          </div>
        </motion.div>
      </div>

      {/* Decision-Support Section: Students Needing Support / Remedial Attention */}
      <motion.div
        variants={itemVariants}
        id="remedial-section"
        className="card p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <AlertTriangle size={18} />
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">
                Academic Intervention & Remedial Flags
              </h3>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Students identified with low assessment results (&lt;50%) or low attendance requiring teacher referral
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-full text-xs font-black">
              {strugglingStudents.length} Students Flagged
            </span>
            <button
              onClick={() => navigate("/dashboard/reports")}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              View Full Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {strugglingStudents.map((student) => (
            <div
              key={student.id}
              className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/30 hover:bg-white hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-base font-black text-slate-900 tracking-tight">{student.name}</h4>
                    <p className="text-xs text-slate-400 font-medium">
                      {student.studentId} • <strong className="text-slate-600">{student.section}</strong>
                    </p>
                  </div>
                  <span
                    className={cn(
                      "px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider",
                      student.status === "Parent Notified"
                        ? "bg-amber-50 text-amber-700 border border-amber-200"
                        : student.status === "Remedial Scheduled"
                        ? "bg-blue-50 text-blue-700 border border-blue-200"
                        : "bg-rose-50 text-rose-700 border border-rose-200"
                    )}
                  >
                    {student.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 bg-white p-3 rounded-xl border border-slate-100 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Assessment Score</span>
                    <span className="text-base font-black text-rose-600">{student.score}%</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Attendance Rate</span>
                    <span className="text-base font-black text-amber-600">{student.attendanceRate}%</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed bg-white p-3 rounded-xl border border-slate-100">
                  <strong className="text-slate-700">Observation:</strong> {student.concern}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400">{student.subject}</span>
                <button
                  onClick={() => handleOpenIntervene(student)}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition-all cursor-pointer flex items-center gap-1 active:scale-95"
                >
                  <Send size={12} />
                  <span>Take Action</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Quick Action Navigation Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <QuickActionButton
          icon={<CheckSquare size={20} />}
          title="Attendance Roll"
          desc="Daily student register"
          color="indigo"
          onClick={() => navigate("/dashboard/attendance-management")}
        />
        <QuickActionButton
          icon={<Award size={20} />}
          title="Enter Marks"
          desc="Continuous assessments"
          color="emerald"
          onClick={() => navigate("/dashboard/teacher/grades")}
        />
        <QuickActionButton
          icon={<FileEdit size={20} />}
          title="Homework"
          desc="Publish & score tasks"
          color="amber"
          onClick={() => navigate("/dashboard/assignments")}
        />
        <QuickActionButton
          icon={<FileText size={20} />}
          title="Exam Blueprints"
          desc="Create test papers"
          color="violet"
          onClick={() => navigate("/dashboard/teacher/create-exam")}
        />
        <QuickActionButton
          icon={<Megaphone size={20} />}
          title="Announcements"
          desc="Send class notifications"
          color="rose"
          onClick={() => navigate("/dashboard/teacher/announcements")}
        />
        <QuickActionButton
          icon={<BookOpen size={20} />}
          title="Teaching Hub"
          desc="Resources & textbooks"
          color="blue"
          onClick={() => navigate("/dashboard/resources")}
        />
      </div>

      {/* Log Completed Lesson Modal */}
      {isLogLessonOpen && selectedCourseForLog && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-black">
                  <BookOpen size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight">Record Completed Lesson</h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {selectedCourseForLog.code} ({selectedCourseForLog.section}) • Lesson #{selectedCourseForLog.completedLessons + 1}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsLogLessonOpen(false)}
                className="p-2 hover:bg-slate-200/60 rounded-xl transition-all cursor-pointer"
              >
                <X size={18} className="text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleSubmitLessonLog} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                  Lesson Topic / Chapter Title
                </label>
                <input
                  type="text"
                  required
                  value={logTopicTitle}
                  onChange={(e) => setLogTopicTitle(e.target.value)}
                  placeholder="e.g. Unit 4: Kinetic and Potential Energy Calculations"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm outline-none transition-all font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                  Lesson Notes & Practical Demonstrations (Optional)
                </label>
                <textarea
                  rows={3}
                  value={logNotes}
                  onChange={(e) => setLogNotes(e.target.value)}
                  placeholder="e.g. Conducted inclined plane friction lab. Students completed worksheet questions 1-5."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-xs outline-none transition-all resize-none"
                />
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-semibold">New Progress after log:</span>
                <span className="font-bold text-emerald-700">
                  {selectedCourseForLog.completedLessons + 1} of {selectedCourseForLog.plannedLessons} Lessons (
                  {Math.round(((selectedCourseForLog.completedLessons + 1) / selectedCourseForLog.plannedLessons) * 100)}%)
                </span>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsLogLessonOpen(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-md shadow-emerald-200 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {logSuccess ? (
                    <span className="flex items-center gap-1.5">
                      <CheckCheck size={16} /> Logged Successfully!
                    </span>
                  ) : (
                    <span>Save & Update Progress</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Academic Intervention Modal */}
      {isInterveneModalOpen && selectedStudentForIntervene && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-black">
                  <AlertTriangle size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight">Academic Intervention</h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Student: {selectedStudentForIntervene.name} ({selectedStudentForIntervene.studentId} • {selectedStudentForIntervene.section})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsInterveneModalOpen(false)}
                className="p-2 hover:bg-slate-200/60 rounded-xl transition-all cursor-pointer"
              >
                <X size={18} className="text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleSubmitIntervention} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                  Action Type
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["Parent Alert", "Remedial Class", "Counseling Referral"] as const).map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setInterventionType(type)}
                      className={cn(
                        "py-2.5 px-2 rounded-xl text-xs font-black transition-all cursor-pointer text-center",
                        interventionType === type
                          ? "bg-indigo-600 text-white shadow-sm"
                          : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100"
                      )}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                  Referral Note & Remedial Plan
                </label>
                <textarea
                  rows={4}
                  required
                  value={interventionNote}
                  onChange={(e) => setInterventionNote(e.target.value)}
                  placeholder="Specify recommended intervention steps (e.g. Schedule after-school physics problem solving on Tuesdays, contact guardian)."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-xs outline-none transition-all resize-none font-medium"
                />
              </div>

              <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-200 text-amber-900 text-xs leading-relaxed">
                <strong>Notification Policy:</strong> This intervention will be logged in the student's academic record and routed to the Grade Advisor and Parent Portal.
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsInterveneModalOpen(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shadow-md shadow-indigo-200 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {interveneSuccess ? (
                    <span className="flex items-center gap-1.5">
                      <CheckCheck size={16} /> Action Dispatched!
                    </span>
                  ) : (
                    <span>Dispatch Intervention</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function TeacherStatCard({ label, value, sub, icon, color = "indigo", onClick }: any) {
  const iconBg =
    color === "blue" ? "bg-sky-50 text-[#0088cc]" :
    color === "emerald" ? "bg-emerald-50 text-emerald-600" :
    color === "violet" ? "bg-purple-50 text-purple-600" :
    color === "rose" ? "bg-rose-50 text-rose-600" : "bg-sky-50 text-[#0088cc]";

  return (
    <motion.div
      variants={itemVariants}
      onClick={onClick}
      className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:border-slate-200 transition-all cursor-pointer group flex flex-col justify-between"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 leading-snug">
          {label}
        </p>
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 -mt-1 -mr-1", iconBg)}>
          {React.cloneElement(icon, { size: 18, strokeWidth: 2.2 })}
        </div>
      </div>
      <div className="mt-4">
        <h4 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">{value}</h4>
        <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
          <span className="text-emerald-500 font-bold">↗</span>
          <span className="truncate">{sub}</span>
        </div>
      </div>
    </motion.div>
  );
}

function QuickActionButton({ icon, title, desc, color, onClick }: any) {
  const colors: Record<string, string> = {
    indigo: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
    emerald: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
    amber: "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white",
    violet: "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
    rose: "bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white",
    blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white"
  };

  return (
    <button
      onClick={onClick}
      className="p-5 rounded-[28px] bg-white border border-slate-200/80 hover:border-slate-300 shadow-sm hover:shadow-md transition-all text-left group cursor-pointer active:scale-95 flex flex-col justify-between"
    >
      <div className={cn("w-11 h-11 rounded-2xl flex items-center justify-center transition-all mb-3", colors[color] || colors.indigo)}>
        {icon}
      </div>
      <div>
        <h4 className="text-sm font-black text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight">
          {title}
        </h4>
        <p className="text-[10px] font-medium text-slate-400 mt-0.5 leading-snug line-clamp-1">
          {desc}
        </p>
      </div>
    </button>
  );
}
