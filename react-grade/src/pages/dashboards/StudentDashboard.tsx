import React, { useState, useEffect, useMemo } from "react";
import {
  TrendingUp,
  BookOpen,
  Clock,
  Award,
  Star,
  ArrowUpRight,
  GraduationCap,
  Calendar,
  Zap,
  Bell,
  CheckCircle2,
  PhoneCall,
  FileText,
  CreditCard,
  Library as LibraryIcon,
  CheckSquare,
  ShieldCheck,
  AlertTriangle,
  FileCheck,
  Megaphone,
  User,
  Heart,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Layers,
  Bus,
  Flame,
  Check,
  CalendarDays,
  Target,
  Download,
  Printer,
  Compass
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { cn } from "../../lib/utils";
import { useAuth } from "../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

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

// Fallback Trend Data for Performance Chart
const PERFORMANCE_TREND = [
  { assessment: "Unit Quiz 1", score: 84, classAvg: 76 },
  { assessment: "Midterm I", score: 88, classAvg: 79 },
  { assessment: "Lab Project", score: 95, classAvg: 82 },
  { assessment: "Unit Quiz 2", score: 91, classAvg: 80 },
  { assessment: "Model Exam", score: 94, classAvg: 83 },
  { assessment: "Projected", score: 96, classAvg: 85 },
];

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [results, setResults] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"all" | "due" | "completed">("all");
  const [chartMetric, setChartMetric] = useState<"trend" | "subject">("trend");

  // Determine Greeting based on current local hour
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return { text: "Good morning", icon: "☀️" };
    if (hour < 18) return { text: "Good afternoon", icon: "🌤️" };
    return { text: "Good evening", icon: "🌙" };
  }, []);

  // Default student identity
  const studentInfo = useMemo(() => ({
    name: user?.displayName || profile?.displayName || "Jane Doe",
    studentId: profile?.studentId || "STU-2024-001",
    gradeLevel: profile?.gradeLevel || 10,
    section: profile?.section || "10A",
    stream: profile?.stream || (Number(profile?.gradeLevel || 10) >= 11 ? "Natural Science Track" : "General Secondary Track"),
    advisor: profile?.advisorName || "Mr. John Smith",
    advisorRoom: "Hall 204",
    academicYear: "2018 E.C. (2025/2026)",
    term: "Semester II",
    examCleared: true,
    transportRoute: "Route 12 (Bus #14)",
    busStatus: "On Time",
    pickupTime: "07:15 AM",
    dropoffTime: "03:30 PM",
  }), [user, profile]);

  // Today's Class Periods (Live Schedule Tracker)
  const todaySchedule = [
    {
      period: "Period 1",
      time: "08:30 – 09:45 AM",
      subject: "General Physics",
      code: "PHY-10",
      room: "Science Lab 2",
      teacher: "Mr. Davis",
      status: "Completed",
      accent: "indigo"
    },
    {
      period: "Period 2",
      time: "10:00 – 11:15 AM",
      subject: "Algebra & Trigonometry",
      code: "MATH-10",
      room: "Hall 108",
      teacher: "Mr. Johnson",
      status: "Live",
      accent: "emerald"
    },
    {
      period: "Period 3",
      time: "11:30 – 12:45 PM",
      subject: "English Literature",
      code: "ENG-10",
      room: "Room 302",
      teacher: "Ms. Williams",
      status: "Upcoming",
      accent: "amber"
    },
    {
      period: "Period 4",
      time: "01:30 – 02:45 PM",
      subject: "Cell Biology & Genetics",
      code: "BIO-10",
      room: "Bio Lab A",
      teacher: "Mr. Wilson",
      status: "Upcoming",
      accent: "blue"
    },
  ];

  // Homework & Continuous Assessment Tasks
  const [tasks, setTasks] = useState([
    {
      id: "t1",
      title: "Motion & Dynamics Problem Set",
      subject: "Physics",
      code: "PHY-10",
      dueDate: "Tomorrow, 5:00 PM",
      daysLeft: "Due in 1 day",
      points: 20,
      weight: "10% of Continuous Assessment",
      status: "Due Soon",
      accent: "rose"
    },
    {
      id: "t2",
      title: "Algebraic Trigonometry Quiz Prep",
      subject: "Mathematics",
      code: "MATH-10",
      dueDate: "In 3 Days",
      daysLeft: "3 days left",
      points: 30,
      weight: "15% of Term Score",
      status: "In Progress",
      accent: "amber"
    },
    {
      id: "t3",
      title: "Cellular Mitosis Lab Report",
      subject: "Biology",
      code: "BIO-10",
      dueDate: "Friday, 11:59 PM",
      daysLeft: "5 days left",
      points: 25,
      weight: "Lab Assessment",
      status: "In Progress",
      accent: "blue"
    },
    {
      id: "t4",
      title: "Formal Essay: Rhetoric in Literature",
      subject: "English",
      code: "ENG-10",
      dueDate: "Completed",
      daysLeft: "Submitted",
      points: 50,
      weight: "Writing Assessment",
      status: "Completed",
      accent: "emerald"
    }
  ]);

  const [liveStudentStats, setLiveStudentStats] = useState<{
    gpa?: number;
    attendanceRate?: number;
    coursesCount?: number;
    academicStanding?: string;
  }>({});

  const filteredTasks = useMemo(() => {
    if (activeTab === "due") return tasks.filter(t => t.status !== "Completed");
    if (activeTab === "completed") return tasks.filter(t => t.status === "Completed");
    return tasks;
  }, [activeTab, tasks]);

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      if (user?.id) {
        try {
          const statsRes = await axios.get(`/api/analytics/student-stats/${user.id}`);
          if (statsRes.data && !statsRes.data.error) {
            setLiveStudentStats(statsRes.data);
          }
        } catch (err) {
          console.warn("Could not fetch student stats from DB:", err);
        }

        try {
          const assignRes = await axios.get("/api/assignments");
          if (assignRes.data && Array.isArray(assignRes.data) && assignRes.data.length > 0) {
            setTasks(assignRes.data.map((a: any, idx: number) => ({
              id: a.id?.toString() || `t${idx + 1}`,
              title: a.title,
              subject: a.courseId || "Academics",
              code: a.courseId || "COURSE-10",
              dueDate: a.dueDate || "Due Soon",
              daysLeft: "Active",
              points: a.maxPoints || 25,
              weight: "Course Assessment",
              status: "In Progress",
              accent: (idx % 3 === 0 ? "indigo" : idx % 3 === 1 ? "amber" : "blue") as "indigo" | "amber" | "blue" | "emerald" | "rose"
            })));
          }
        } catch (err) {
          console.warn("Could not fetch assignments from DB:", err);
        }

        try {
          const reportsResponse = await axios.get(`/api/grade-reports/student/${user.id}`);
          if (reportsResponse.data && Array.isArray(reportsResponse.data)) {
            setResults(reportsResponse.data);
          }
        } catch (err) {
          console.warn("Could not fetch student grade reports, using fallback:", err);
        }

        try {
          const userType = "student";
          const annResponse = await axios.get(`/api/announcements/user/${user.id}/${userType}`);
          if (annResponse.data && Array.isArray(annResponse.data)) {
            setAnnouncements(annResponse.data.slice(0, 3));
          }
        } catch (err) {
          console.warn("Could not fetch announcements, using fallback");
        }
      }
    } catch (error) {
      console.error("Error fetching student dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateOverallAverage = () => {
    if (results.length === 0) return 89.2;
    const total = results.reduce((sum, r) => sum + (Number(r.score) || 0), 0);
    return Number((total / results.length).toFixed(1));
  };

  const overallAvg = calculateOverallAverage();

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8 p-4 sm:p-6 md:p-8 max-w-7xl mx-auto min-h-screen font-sans"
    >
      {/* 1. LUXURY GLASS HERO BANNER */}
      <motion.div
        variants={itemVariants}
        className="hero-banner relative overflow-hidden text-white p-7 sm:p-9 shadow-2xl"
      >
        {/* Glow ambient backgrounds */}
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-1/3 -bottom-24 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-10 top-1/2 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-5">
            {/* Student Avatar with Badge */}
            <div className="relative">
              <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-indigo-500 via-blue-500 to-cyan-400 p-0.5 shadow-xl shadow-indigo-500/30 shrink-0">
                <div className="w-full h-full bg-slate-900/90 rounded-[14px] flex items-center justify-center text-white font-black text-2xl sm:text-3xl backdrop-blur-md">
                  {studentInfo.name.charAt(0)}
                </div>
              </div>
              <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center text-[10px] text-white">
                ✓
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-sm font-medium text-indigo-300 flex items-center gap-1.5">
                  <span>{greeting.icon}</span> {greeting.text},
                </span>
                <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 backdrop-blur-sm">
                  Grade {studentInfo.gradeLevel} • Section {studentInfo.section}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                  <Flame size={12} className="text-emerald-400" />
                  {liveStudentStats.academicStanding || "Dean's List (Top 5%)"}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
                {studentInfo.name}
              </h1>

              <div className="flex items-center gap-2.5 text-xs text-slate-300/90 flex-wrap">
                <span className="font-mono bg-white/10 px-2 py-0.5 rounded text-white/90">
                  {studentInfo.studentId}
                </span>
                <span className="text-indigo-400">•</span>
                <span className="font-medium text-indigo-200">{studentInfo.stream}</span>
                <span className="text-indigo-400">•</span>
                <span className="text-slate-300">Advisor: {studentInfo.advisor}</span>
                <span className="text-indigo-400">•</span>
                <span className="text-slate-400">{studentInfo.academicYear}</span>
              </div>
            </div>
          </div>

          {/* Quick Action Badges */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center gap-3 shadow-inner">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">Exam Slip Status</p>
                <p className="text-xs font-black text-white">Full Clearance Verified</p>
              </div>
            </div>

            <button
              onClick={() => navigate("/dashboard/schedule")}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-400 hover:to-blue-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-600/30 transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
            >
              <Calendar size={16} />
              <span>Bell Schedule</span>
            </button>
          </div>
        </div>

        {/* Semester Timeline Progress Bar */}
        <div className="mt-7 pt-5 border-t border-white/10 relative z-10">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-slate-300 font-medium flex items-center gap-1.5">
              <CalendarDays size={14} className="text-indigo-300" />
              <span>{studentInfo.term} Progression</span>
            </span>
            <span className="text-indigo-200 font-bold">
              Week 12 of 16 (75% Complete) • 28 Days to Finals
            </span>
          </div>
          <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden p-0.5">
            <div
              className="bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 h-full rounded-full transition-all duration-1000 shadow-sm"
              style={{ width: "75%" }}
            />
          </div>
        </div>

        {/* Quick Hub Navigation Strip */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pt-3 border-t border-white/5 relative z-10">
          <HeroQuickLink icon={<Calendar size={14} />} label="Timetable" path="/dashboard/schedule" />
          <HeroQuickLink icon={<FileText size={14} />} label="Exams & Slips" path="/dashboard/exams" />
          <HeroQuickLink icon={<BookOpen size={14} />} label="Assignments" path="/dashboard/assignments" />
          <HeroQuickLink icon={<Award size={14} />} label="Report Card" path="/dashboard/reports" />
          <HeroQuickLink icon={<Bus size={14} />} label="Bus Tracker" path="/dashboard/transportation" />
          <HeroQuickLink icon={<LibraryIcon size={14} />} label="E-Library" path="/dashboard/library" />
          <HeroQuickLink icon={<CreditCard size={14} />} label="Digital ID" path="/dashboard/id-card" />
        </div>
      </motion.div>

      {/* 2. FIVE PRIMARY KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPIStatCard
          label="Cumulative Average"
          value={`${overallAvg}%`}
          badge="Grade A"
          sublabel="Top 5% in Class"
          trend="+2.1% this term"
          color="indigo"
          icon={<Star />}
          onClick={() => navigate("/dashboard/grade-details")}
        />
        <KPIStatCard
          label="Attendance Rate"
          value={liveStudentStats.attendanceRate ? `${liveStudentStats.attendanceRate}%` : "98.2%"}
          badge="Present"
          sublabel="48 of 49 Days"
          trend="🔥 16-Day Streak"
          color="emerald"
          icon={<CheckCircle2 />}
          onClick={() => navigate("/dashboard/attendance")}
        />
        <KPIStatCard
          label="Active Courses"
          value={results.length > 0 ? results.length.toString() : "8"}
          badge="100% Load"
          sublabel="All Syllabi Cleared"
          trend="0 Backlogs"
          color="blue"
          icon={<BookOpen />}
          onClick={() => navigate("/dashboard/student/courses")}
        />
        <KPIStatCard
          label="Pending Tasks"
          value="3 Due"
          badge="Active"
          sublabel="2 Due This Week"
          trend="Next: Physics (Tomorrow)"
          color="amber"
          icon={<Clock />}
          onClick={() => navigate("/dashboard/assignments")}
        />
        <KPIStatCard
          label="Transportation"
          value="Route 12"
          badge="Active"
          sublabel="Bus #14 • Gate C"
          trend="Departs: 03:30 PM"
          color="violet"
          icon={<Bus />}
          onClick={() => navigate("/dashboard/transportation")}
        />
      </div>

      {/* 3. PERFORMANCE ANALYTICS & TODAY'S SCHEDULE (2 COLUMN GRID) */}
      <div className="grid grid-cols-12 gap-6 sm:gap-7 items-start">
        {/* Left Column (8 cols): Performance Chart & Subject Progress */}
        <div className="col-span-12 lg:col-span-8 space-y-7">
          {/* A. RECHARTS ACADEMIC PERFORMANCE VISUALIZER */}
          <motion.div
            variants={itemVariants}
            className="card p-6 sm:p-7 relative overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-2 rounded-xl bg-indigo-50 text-indigo-600 font-bold">
                    <TrendingUp size={18} />
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                      Academic Trajectory & Exam Readiness
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Continuous assessment scores plotted against high school class average
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-xl p-1 bg-slate-100 text-xs font-bold">
                  <button
                    onClick={() => setChartMetric("trend")}
                    className={cn(
                      "px-3 py-1.5 rounded-lg transition-all",
                      chartMetric === "trend" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
                    )}
                  >
                    Assessment Trajectory
                  </button>
                  <button
                    onClick={() => setChartMetric("subject")}
                    className={cn(
                      "px-3 py-1.5 rounded-lg transition-all",
                      chartMetric === "subject" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
                    )}
                  >
                    Subject Overview
                  </button>
                </div>
              </div>
            </div>

            {/* Recharts Area Chart */}
            <div className="h-64 sm:h-72 w-full mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={PERFORMANCE_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="studentScoreGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="classAvgGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#94a3b8" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis
                    dataKey="assessment"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 11, fontWeight: 600 }}
                  />
                  <YAxis
                    domain={[60, 100]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94a3b8", fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      borderRadius: "16px",
                      border: "none",
                      color: "#fff",
                      fontSize: "12px",
                      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3)"
                    }}
                    labelStyle={{ fontWeight: "bold", color: "#818cf8" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    name="Your Score"
                    stroke="#4f46e5"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#studentScoreGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="classAvg"
                    name="Class Average"
                    stroke="#94a3b8"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    fillOpacity={1}
                    fill="url(#classAvgGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Performance Insights Pill row */}
            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-center justify-between">
                <span className="text-slate-600 font-medium">Personal Best</span>
                <span className="font-black text-indigo-700">Lab Project (95%)</span>
              </div>
              <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100 flex items-center justify-between">
                <span className="text-slate-600 font-medium">Above Class Avg</span>
                <span className="font-black text-emerald-700">+12.4 Points</span>
              </div>
              <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-100 flex items-center justify-between">
                <span className="text-slate-600 font-medium">Projected Finals</span>
                <span className="font-black text-amber-700">96.0% (Distinction)</span>
              </div>
            </div>
          </motion.div>

          {/* B. TODAY'S BELL SCHEDULE (HIGH SCHOOL CLASS PERIODS) */}
          <motion.div
            variants={itemVariants}
            className="card p-6 sm:p-7"
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  <Clock size={18} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                    Today's Class Schedule & Timetable
                  </h3>
                  <p className="text-xs text-slate-500">Live period status for Thursday, Academic Term II</p>
                </div>
              </div>

              <button
                onClick={() => navigate("/dashboard/schedule")}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1 transition"
              >
                <span>Full Timetable</span>
                <ArrowRight size={13} />
              </button>
            </div>

            <div className="space-y-3">
              {todaySchedule.map((item, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4",
                    item.status === "Live"
                      ? "border-indigo-400 bg-gradient-to-r from-indigo-50/90 to-blue-50/70 shadow-md ring-2 ring-indigo-200"
                      : "border-slate-100 hover:border-slate-200 bg-white"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center text-xs font-black shrink-0 shadow-sm",
                        item.status === "Live"
                          ? "bg-indigo-600 text-white shadow-indigo-300"
                          : item.status === "Completed"
                            ? "bg-slate-100 text-slate-400"
                            : "bg-slate-100 text-slate-700"
                      )}
                    >
                      {item.period.replace("Period ", "P")}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900 text-sm">{item.subject}</h4>
                        {item.status === "Live" && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-indigo-600 text-white shadow-sm animate-pulse">
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                            LIVE NOW
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {item.teacher} • <span className="font-bold text-slate-700">{item.room}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 text-xs">
                    <span className="flex items-center text-slate-500 font-semibold bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                      <Clock size={13} className="mr-1.5 text-slate-400" />
                      {item.time}
                    </span>
                    <span
                      className={cn(
                        "px-3 py-1.5 rounded-xl text-xs font-bold",
                        item.status === "Completed"
                          ? "bg-slate-100 text-slate-500"
                          : item.status === "Live"
                            ? "bg-indigo-600 text-white shadow-sm"
                            : "bg-slate-100 text-slate-700"
                      )}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* C. ENROLLED SUBJECTS & COMPREHENSIVE GRADES */}
          <motion.div
            variants={itemVariants}
            className="card overflow-hidden"
          >
            <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                    <BookOpen size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                      Enrolled Courses & Assessment Breakdown
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Semester I, Semester II, and Projected Annual Average
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigate("/dashboard/grade-details")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <span>Full Grade Details</span>
                <ArrowRight size={13} />
              </button>
            </div>

            <div className="p-4 sm:p-5 divide-y divide-slate-100">
              {results.length > 0 ? (
                results.map((r: any, idx: number) => {
                  const sem1 = Math.round(Number(r.score) * 0.94);
                  const sem2 = Math.round(Number(r.score) * 1.03);
                  const final = Number(r.score);
                  return (
                    <CourseCardRow
                      key={r.id || idx}
                      name={r.courseName || "Subject"}
                      code={r.courseCode || "SUBJ"}
                      teacher={r.teacherName || "Assigned Faculty"}
                      sem1={sem1 > 100 ? 98 : sem1}
                      sem2={sem2 > 100 ? 99 : sem2}
                      final={final}
                      onClick={() => navigate("/dashboard/grade-details")}
                    />
                  );
                })
              ) : (
                <>
                  <CourseCardRow name="Mathematics (Algebra & Trig)" code="MATH-10" teacher="Mr. Johnson" sem1={88} sem2={92} final={90} letter="A" onClick={() => navigate("/dashboard/grade-details")} />
                  <CourseCardRow name="General Physics (Mechanics)" code="PHY-10" teacher="Mr. Davis" sem1={86} sem2={92} final={89} letter="A-" onClick={() => navigate("/dashboard/grade-details")} />
                  <CourseCardRow name="Cell Biology & Genetics" code="BIO-10" teacher="Mr. Wilson" sem1={92} sem2={96} final={94} letter="A+" onClick={() => navigate("/dashboard/grade-details")} />
                  <CourseCardRow name="Chemistry & Chemical Bonding" code="CHEM-10" teacher="Ms. Brown" sem1={82} sem2={88} final={85} letter="B+" onClick={() => navigate("/dashboard/grade-details")} />
                  <CourseCardRow name="English Literature & Rhetoric" code="ENG-10" teacher="Ms. Williams" sem1={78} sem2={84} final={81} letter="B" onClick={() => navigate("/dashboard/grade-details")} />
                  <CourseCardRow name="Ethiopian & World History" code="HIST-10" teacher="Ms. Taylor" sem1={84} sem2={89} final={87} letter="B+" onClick={() => navigate("/dashboard/grade-details")} />
                </>
              )}
            </div>
          </motion.div>
        </div>

        {/* Right Column (4 cols): Exam Ticket, Tasks Due, Notices, Emergency Pass */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* 1. OFFICIAL EXAMINATION ADMISSION TICKET */}
          <motion.div
            variants={itemVariants}
            className="rounded-3xl bg-slate-950 p-6 sm:p-7 text-white relative overflow-hidden shadow-2xl border border-slate-800"
          >
            {/* Ambient luxury glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between mb-4 relative z-10">
              <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Official Exam Ticket
              </span>
              <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Cleared
              </span>
            </div>

            <div className="relative z-10 space-y-3.5">
              <div>
                <p className="text-xs text-indigo-300 font-semibold uppercase tracking-wider">Next Examination</p>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-0.5">
                  General Physics Midterm
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Scheduled for <span className="text-white font-bold">Wednesday, 09:00 AM</span>
                </p>
              </div>

              {/* Hall Ticket Details */}
              <div className="bg-white/5 rounded-2xl p-4 border border-white/10 space-y-2 text-xs">
                <div className="flex justify-between items-center pb-2 border-b border-white/5">
                  <span className="text-slate-400">Examination Hall</span>
                  <span className="font-bold text-white">Science Lab 2</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-white/5">
                  <span className="text-slate-400">Assigned Seat</span>
                  <span className="font-bold text-indigo-300 bg-indigo-500/20 px-2 py-0.5 rounded">
                    Desk #18
                  </span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-white/5">
                  <span className="text-slate-400">Proctor In-Charge</span>
                  <span className="font-bold text-white">Mr. Davis</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Permitted Materials</span>
                  <span className="font-medium text-slate-300 text-[11px]">Scientific Calc, Pen, Ruler</span>
                </div>
              </div>

              <button
                onClick={() => navigate("/dashboard/exams")}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-indigo-600/30 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>View Full Exam Slip</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>

          {/* 2. HOMEWORK & CONTINUOUS ASSESSMENT BOARD */}
          <motion.div
            variants={itemVariants}
            className="card p-5 sm:p-6"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-amber-600" />
                <h4 className="text-sm font-bold text-slate-900 tracking-tight">Tasks & Homework</h4>
              </div>

              <div className="flex gap-1 text-[11px] font-bold">
                <button
                  onClick={() => setActiveTab("all")}
                  className={cn(
                    "px-2 py-0.5 rounded-lg transition",
                    activeTab === "all" ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-800"
                  )}
                >
                  All
                </button>
                <button
                  onClick={() => setActiveTab("due")}
                  className={cn(
                    "px-2 py-0.5 rounded-lg transition",
                    activeTab === "due" ? "bg-amber-100 text-amber-800" : "text-slate-500 hover:text-slate-800"
                  )}
                >
                  Due
                </button>
                <button
                  onClick={() => setActiveTab("completed")}
                  className={cn(
                    "px-2 py-0.5 rounded-lg transition",
                    activeTab === "completed" ? "bg-emerald-100 text-emerald-800" : "text-slate-500 hover:text-slate-800"
                  )}
                >
                  Done
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => navigate("/dashboard/assignments")}
                  className="p-3.5 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/20 transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      {task.code} • {task.points} Pts
                    </span>
                    <span
                      className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded-md",
                        task.status === "Due Soon" ? "bg-rose-100 text-rose-700" :
                          task.status === "Completed" ? "bg-emerald-100 text-emerald-700" :
                            "bg-amber-100 text-amber-700"
                      )}
                    >
                      {task.daysLeft}
                    </span>
                  </div>
                  <h5 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mt-1">
                    {task.title}
                  </h5>
                  <p className="text-[11px] text-slate-400 mt-0.5 flex items-center justify-between">
                    <span>{task.weight}</span>
                    <span className="font-semibold text-slate-600">{task.dueDate}</span>
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate("/dashboard/assignments")}
              className="w-full mt-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition text-center block"
            >
              Open Assignment Center
            </button>
          </motion.div>

          {/* 3. CAMPUS BROADCASTS / ANNOUNCEMENTS */}
          <motion.div
            variants={itemVariants}
            className="card p-5 sm:p-6"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Megaphone size={16} className="text-blue-600" />
                <h4 className="text-sm font-bold text-slate-900 tracking-tight">Campus Notices</h4>
              </div>
              <button
                onClick={() => navigate("/dashboard/announcements")}
                className="text-[11px] font-bold text-blue-600 hover:underline"
              >
                All Notices
              </button>
            </div>

            <div className="space-y-3">
              {announcements.length > 0 ? (
                announcements.map((ann: any, idx: number) => (
                  <div
                    key={ann.id || idx}
                    onClick={() => navigate("/dashboard/announcements")}
                    className="p-3 rounded-2xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition cursor-pointer"
                  >
                    <h5 className="text-xs font-bold text-slate-900 line-clamp-1">{ann.title}</h5>
                    <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">{ann.content}</p>
                    <span className="text-[10px] text-slate-400 mt-1 block font-mono">Official Notice</span>
                  </div>
                ))
              ) : (
                <>
                  <div
                    onClick={() => navigate("/dashboard/announcements")}
                    className="p-3 rounded-2xl border border-slate-100 hover:bg-slate-50 transition cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                        Academic
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">Yesterday</span>
                    </div>
                    <h5 className="text-xs font-bold text-slate-800 mt-1">Science & Robotics Fair 2026</h5>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                      Registration is open for Grades 9–12 STEM teams. Contact your physics or IT advisor.
                    </p>
                  </div>
                  <div
                    onClick={() => navigate("/dashboard/announcements")}
                    className="p-3 rounded-2xl border border-slate-100 hover:bg-slate-50 transition cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                        Library
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">3 days ago</span>
                    </div>
                    <h5 className="text-xs font-bold text-slate-800 mt-1">Extended Library Hours for Midterms</h5>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                      The quiet study wing will remain open until 6:30 PM throughout exam week.
                    </p>
                  </div>
                </>
              )}
            </div>
          </motion.div>

          {/* 4. HEALTH & EMERGENCY QUICK PASS */}
          <motion.div
            variants={itemVariants}
            className="bg-rose-50/60 rounded-3xl border border-rose-200/80 p-5 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-3">
              <Heart size={16} className="text-rose-600" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800">Health & Emergency Pass</h4>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center bg-white/80 p-2.5 rounded-xl border border-rose-100 shadow-xs">
                <span className="text-slate-500 font-medium">Blood Group</span>
                <span className="font-black text-rose-700 bg-rose-100 px-2 py-0.5 rounded-md text-[11px]">
                  O+ Positive
                </span>
              </div>
              <div className="flex justify-between items-center bg-white/80 p-2.5 rounded-xl border border-rose-100 shadow-xs">
                <span className="text-slate-500 font-medium">Emergency Contact</span>
                <span className="font-bold text-slate-800">
                  {profile?.emergencyContact || "+251-911-234-567"}
                </span>
              </div>
              <div className="flex justify-between items-center bg-white/80 p-2.5 rounded-xl border border-rose-100 shadow-xs">
                <span className="text-slate-500 font-medium">Athletics Clearance</span>
                <span className="font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 size={13} /> Full Sports Cleared
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

/* HELPER SUB-COMPONENTS */

function HeroQuickLink({ icon, label, path }: { icon: React.ReactNode; label: string; path: string }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(path)}
      className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs font-bold transition-all active:scale-95 border border-white/10"
    >
      <span className="text-indigo-300">{icon}</span>
      <span className="truncate">{label}</span>
    </button>
  );
}

function KPIStatCard({ label, value, badge, sublabel, trend, color, icon, onClick }: any) {
  const iconBg =
    color === "blue" ? "bg-sky-50 text-[#0088cc]" :
    color === "emerald" ? "bg-emerald-50 text-emerald-600" :
    color === "violet" ? "bg-purple-50 text-purple-600" :
    color === "amber" ? "bg-amber-50 text-amber-600" : "bg-sky-50 text-[#0088cc]";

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
          <span className="truncate">{trend || sublabel}</span>
        </div>
      </div>
    </motion.div>
  );
}

function CourseCardRow({ name, code, teacher, sem1, sem2, final, letter = "A", onClick }: any) {
  return (
    <div
      onClick={onClick}
      className="py-3.5 px-3 rounded-2xl hover:bg-slate-50/80 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer group"
    >
      <div className="flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-2xl bg-slate-100 border border-slate-200/80 flex items-center justify-center font-black text-xs text-slate-700 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-xs shrink-0">
          {code.split("-")[0]}
        </div>
        <div>
          <h4 className="font-bold text-slate-900 text-sm group-hover:text-indigo-600 transition-colors">
            {name}
          </h4>
          <p className="text-xs text-slate-500">
            {code} • Teacher: <span className="font-medium text-slate-700">{teacher}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-5 pl-14 sm:pl-0">
        <div className="flex items-center gap-4 text-center">
          <div>
            <span className="text-[9px] font-bold text-slate-400 uppercase block">Sem 1</span>
            <span className="text-xs font-bold text-slate-600">{sem1}%</span>
          </div>
          <div>
            <span className="text-[9px] font-bold text-slate-400 uppercase block">Sem 2</span>
            <span className="text-xs font-bold text-slate-600">{sem2}%</span>
          </div>
          <div>
            <span className="text-[9px] font-bold text-slate-400 uppercase block">Final</span>
            <span className="text-xs font-black text-indigo-600">{final}%</span>
          </div>
          <div>
            <span className="text-[9px] font-bold text-slate-400 uppercase block">Grade</span>
            <span className="text-xs font-black px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/60">
              {letter}
            </span>
          </div>
        </div>

        <div className="w-20 sm:w-24 h-2 bg-slate-100 rounded-full overflow-hidden shrink-0">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-700"
            style={{ width: `${Math.min(final, 100)}%` }}
          />
        </div>

        <div className="w-7 h-7 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-indigo-600 group-hover:border-indigo-200 transition-all bg-white shrink-0">
          <ArrowRight size={13} />
        </div>
      </div>
    </div>
  );
}
