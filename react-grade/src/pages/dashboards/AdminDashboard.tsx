import React, { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard,
  Users,
  AlertCircle,
  Shield,
  ArrowUpRight,
  CheckCircle2,
  Activity,
  UserPlus,
  UserCheck,
  Parentheses,
  ClipboardCheck,
  FileCheck,
  ChevronRight,
  Sparkles,
  Megaphone,
  Clock,
  ArrowRight,
  ShieldAlert,
  BookOpen,
  Layers,
  CheckCircle,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  GraduationCap,
  Calendar,
  Send,
  X,
  PhoneCall,
  Search,
  Filter,
  DollarSign,
  HeartHandshake,
  Check,
  School
} from "lucide-react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Legend
} from "recharts";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";
import { useNavigate } from "react-router-dom";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 }
  }
} as any;

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.19, 1, 0.22, 1] } }
} as any;

// Student Attendance & Term Trends for High School Portal
const SCHOOL_ATTENDANCE_TREND = [
  { month: "Sep", attendance: 98, newStudents: 32 },
  { month: "Oct", attendance: 97, newStudents: 14 },
  { month: "Nov", attendance: 96, newStudents: 8 },
  { month: "Dec", attendance: 95, newStudents: 5 },
  { month: "Jan", attendance: 98, newStudents: 12 },
  { month: "Feb", attendance: 97, newStudents: 9 },
  { month: "Mar", attendance: 96, newStudents: 4 },
  { month: "Apr", attendance: 95, newStudents: 6 },
  { month: "May", attendance: 98, newStudents: 11 },
  { month: "Jun", attendance: 99, newStudents: 16 },
];

// 1. Grade 12 vs Other Grades Performance Trajectory Data (Addressing "Why are Grade 12 results declining?")
const GRADE_TREND_DATA = [
  { term: "Term 1 (Quiz 1)", grade9: 82, grade10: 84, grade11: 79, grade12: 86 },
  { term: "Term 1 (Midterm)", grade9: 80, grade10: 82, grade11: 78, grade12: 81 },
  { term: "Term 1 (Final)", grade9: 83, grade10: 85, grade11: 80, grade12: 78 },
  { term: "Term 2 (Quiz 1)", grade9: 84, grade10: 86, grade11: 81, grade12: 74 },
  { term: "Term 2 (Midterm)", grade9: 85, grade10: 87, grade11: 82, grade12: 71 },
];

// 2. Subject Pass Rates for Grade 12 (identifying the bottleneck subjects)
const SUBJECT_PASS_RATES = [
  { subject: "History", passRate: 94, stream: "Social", students: 120, status: "Good" },
  { subject: "Geography", passRate: 91, stream: "Social", students: 120, status: "Good" },
  { subject: "English", passRate: 88, stream: "Common", students: 240, status: "Good" },
  { subject: "Economics", passRate: 85, stream: "Social", students: 120, status: "Watch" },
  { subject: "Biology", passRate: 78, stream: "Natural", students: 120, status: "Watch" },
  { subject: "Chemistry", passRate: 72, stream: "Natural", students: 120, status: "Warning" },
  { subject: "Mathematics", passRate: 64, stream: "Common", students: 240, status: "Critical" },
  { subject: "Physics", passRate: 58, stream: "Natural", students: 120, status: "Critical" },
];

// 3. Syllabus Coverage Tracker (Target Chapters vs Completed Chapters)
interface SyllabusItem {
  id: string;
  subject: string;
  grade: number;
  section: string;
  teacher: string;
  targetChapter: number;
  currentChapter: number;
  totalChapters: number;
  lagWeeks: number;
  status: "On Schedule" | "Slight Lag" | "Critical Lag";
}

const INITIAL_SYLLABUS_DATA: SyllabusItem[] = [
  { id: "s1", subject: "Physics", grade: 12, section: "12A", teacher: "Mr. Daniel Bekele", targetChapter: 8, currentChapter: 5, totalChapters: 10, lagWeeks: 3, status: "Critical Lag" },
  { id: "s2", subject: "Mathematics", grade: 12, section: "12B", teacher: "Mr. Tesfaye Haile", targetChapter: 9, currentChapter: 7, totalChapters: 12, lagWeeks: 2, status: "Slight Lag" },
  { id: "s3", subject: "Chemistry", grade: 12, section: "12A", teacher: "Mr. Solomon Tadesse", targetChapter: 7, currentChapter: 5, totalChapters: 9, lagWeeks: 2, status: "Slight Lag" },
  { id: "s4", subject: "Biology", grade: 12, section: "12A", teacher: "Ms. Birtukan Alemu", targetChapter: 8, currentChapter: 8, totalChapters: 10, lagWeeks: 0, status: "On Schedule" },
  { id: "s5", subject: "English", grade: 12, section: "12A/B", teacher: "Ms. Almaz Desta", targetChapter: 10, currentChapter: 10, totalChapters: 12, lagWeeks: 0, status: "On Schedule" },
  { id: "s6", subject: "History", grade: 12, section: "12C", teacher: "Ato Getachew Kebede", targetChapter: 7, currentChapter: 7, totalChapters: 8, lagWeeks: 0, status: "On Schedule" },
];

// 4. At-Risk / Early-Warning Students Roster (Addressing "Which students need support?")
interface AtRiskStudent {
  id: string;
  name: string;
  studentId: string;
  grade: number;
  section: string;
  stream: "Natural" | "Social" | "General";
  attendanceRate: number;
  unexcusedAbsences: number;
  gpa: number;
  primaryRiskReason: string;
  failingSubjects: string[];
  riskLevel: "High" | "Moderate" | "Watchlist";
  parentPhone: string;
  parentName: string;
}

const INITIAL_AT_RISK_STUDENTS: AtRiskStudent[] = [
  {
    id: "ar-1",
    name: "Yared Tadesse",
    studentId: "ST-2024-8142",
    grade: 12,
    section: "12A",
    stream: "Natural",
    attendanceRate: 74,
    unexcusedAbsences: 8,
    gpa: 54.2,
    primaryRiskReason: "Frequent Monday & Friday unexcused absences; failing Physics & Math",
    failingSubjects: ["Physics (42%)", "Mathematics (48%)"],
    riskLevel: "High",
    parentName: "Ato Tadesse Wolde",
    parentPhone: "+251 91 123 4567"
  },
  {
    id: "ar-2",
    name: "Samrawit Mekonnen",
    studentId: "ST-2024-8199",
    grade: 12,
    section: "12B",
    stream: "Natural",
    attendanceRate: 81,
    unexcusedAbsences: 5,
    gpa: 58.5,
    primaryRiskReason: "Grade dropped 18% since midterm; teacher referral submitted for Chemistry",
    failingSubjects: ["Chemistry (49%)", "Physics (52%)"],
    riskLevel: "High",
    parentName: "W/ro Aster Kebede",
    parentPhone: "+251 92 345 6789"
  },
  {
    id: "ar-3",
    name: "Dawit Abebe",
    studentId: "ST-2024-7621",
    grade: 11,
    section: "11C",
    stream: "Social",
    attendanceRate: 78,
    unexcusedAbsences: 6,
    gpa: 61.0,
    primaryRiskReason: "Chronic tardiness during period 1; failing Economics continuous assessment",
    failingSubjects: ["Economics (51%)"],
    riskLevel: "Moderate",
    parentName: "Ato Abebe Desta",
    parentPhone: "+251 93 456 7890"
  },
  {
    id: "ar-4",
    name: "Bethelhem Hailu",
    studentId: "ST-2024-9042",
    grade: 10,
    section: "10B",
    stream: "General",
    attendanceRate: 83,
    unexcusedAbsences: 4,
    gpa: 63.8,
    primaryRiskReason: "Struggling with General Science quizzes; recommended for peer tutoring",
    failingSubjects: ["Chemistry (54%)"],
    riskLevel: "Watchlist",
    parentName: "W/ro Hanna Tefera",
    parentPhone: "+251 94 567 8901"
  }
];

export default function AdminDashboard() {
  const navigate = useNavigate();

  // Core Stats
  const [stats, setStats] = useState({
    totalStudents: 1280,
    totalTeachers: 54,
    registeredParents: 940,
    pendingGrades: 12,
    approvedGradesThisTerm: 148,
    feeCollectionRate: 88.5,
    feeTotalETB: 2450000
  });

  // Fetch Live Database Stats
  useEffect(() => {
    fetch("/api/analytics/admin-stats")
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.error) {
          setStats((prev) => ({
            ...prev,
            totalStudents: data.totalStudents ?? prev.totalStudents,
            totalTeachers: data.totalTeachers ?? prev.totalTeachers,
            registeredParents: data.registeredParents ?? prev.registeredParents,
            pendingGrades: data.pendingGrades ?? prev.pendingGrades,
            approvedGradesThisTerm: data.approvedGradesThisTerm ?? prev.approvedGradesThisTerm,
            feeCollectionRate: data.feeCollectionRate ?? prev.feeCollectionRate,
            feeTotalETB: data.feeTotalETB ?? prev.feeTotalETB
          }));
          if (data.atRiskList && data.atRiskList.length > 0) {
            setAtRiskList(data.atRiskList);
          }
        }
      })
      .catch((err) => console.warn("Failed to fetch live database stats:", err));
  }, []);

  // Decision Cockpit Active Tab
  const [decisionTab, setDecisionTab] = useState<"trajectory" | "subjects" | "syllabus" | "at-risk">("trajectory");
  
  // Data State
  const [syllabusList, setSyllabusList] = useState<SyllabusItem[]>(INITIAL_SYLLABUS_DATA);
  const [atRiskList, setAtRiskList] = useState<AtRiskStudent[]>(INITIAL_AT_RISK_STUDENTS);

  // Modals & Interactive Actions
  const [broadcastModalOpen, setBroadcastModalOpen] = useState(false);
  const [broadcastForm, setBroadcastForm] = useState({
    title: "",
    audience: "all",
    urgency: "normal",
    message: ""
  });

  const [remedialModalOpen, setRemedialModalOpen] = useState(false);
  const [selectedRemedial, setSelectedRemedial] = useState<SyllabusItem | null>(null);
  const [remedialScheduleTime, setRemedialScheduleTime] = useState("Saturday 9:00 AM - 11:30 AM");

  const [gradeApprovalModalOpen, setGradeApprovalModalOpen] = useState(false);
  const [parentContactModalOpen, setParentContactModalOpen] = useState(false);
  const [selectedAtRiskStudent, setSelectedAtRiskStudent] = useState<AtRiskStudent | null>(null);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  // Broadcast Submission
  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastForm.title || !broadcastForm.message) return;
    showToast(`Broadcast "${broadcastForm.title}" successfully dispatched to ${broadcastForm.audience.toUpperCase()} portal users & SMS!`);
    setBroadcastModalOpen(false);
    setBroadcastForm({ title: "", audience: "all", urgency: "normal", message: "" });
  };

  // Remedial Session Dispatch
  const handleConfirmRemedial = () => {
    if (!selectedRemedial) return;
    showToast(`Remedial tutorial scheduled for ${selectedRemedial.subject} (${selectedRemedial.section}) on ${remedialScheduleTime}. Notifications sent to students and ${selectedRemedial.teacher}.`);
    setRemedialModalOpen(false);
    setSelectedRemedial(null);
  };

  // Grade Approvals Sign-off
  const handleApproveAllPendingGrades = () => {
    const count = stats.pendingGrades;
    setStats(prev => ({
      ...prev,
      pendingGrades: 0,
      approvedGradesThisTerm: prev.approvedGradesThisTerm + count
    }));
    setGradeApprovalModalOpen(false);
    showToast(`Successfully verified & approved ${count} grade submissions! Results published to Student & Parent Portals.`);
  };

  // Send Alert to Parent
  const handleSendParentAlert = (student: AtRiskStudent) => {
    showToast(`SMS & Portal alert dispatched to ${student.parentName} (${student.parentPhone}) regarding ${student.name}'s academic standing.`);
    setParentContactModalOpen(false);
  };

  // Triage items
  const attentionItems = useMemo(() => [
    {
      id: "pending-grades",
      title: "Grade & Result Submissions",
      description: "Teacher semester grade reports awaiting administrative verification and publication.",
      badge: stats.pendingGrades > 0 ? `${stats.pendingGrades} Awaiting Sign-off` : "All Verified",
      badgeType: stats.pendingGrades > 0 ? "urgent" : "ok",
      icon: <ClipboardCheck size={20} />,
      onClick: () => setGradeApprovalModalOpen(true),
      buttonText: "Review & Sign Off",
      accent: "rose"
    },
    {
      id: "exam-blueprints",
      title: "Examination Papers & Blueprints",
      description: "Midterm and final exam question blueprints submitted for curriculum alignment and schedule lock.",
      badge: "Syllabus Review",
      badgeType: "warning",
      icon: <FileCheck size={20} />,
      onClick: () => navigate("/dashboard/admin/exam-approval"),
      buttonText: "Inspect Exam Papers",
      accent: "indigo"
    },
    {
      id: "faculty-allocations",
      title: "Teacher Subject & Section Allocations",
      description: "Verify that all 32 classroom sections (Grades 9–12) have assigned primary subject instructors.",
      badge: "100% Allocated",
      badgeType: "ok",
      icon: <BookOpen size={20} />,
      onClick: () => navigate("/dashboard/admin/teacher-assignment"),
      buttonText: "Audit Workloads",
      accent: "emerald"
    },
    {
      id: "appeals-audit",
      title: "Grade Recalculations & Discrepancies",
      description: "Audit trail and score inquiry logs flagged during current term result entries.",
      badge: "Audited",
      badgeType: "info",
      icon: <ShieldAlert size={20} />,
      onClick: () => navigate("/dashboard/admin/audit"),
      buttonText: "Open Audit Trail",
      accent: "purple"
    }
  ], [stats.pendingGrades]);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="min-h-screen bg-slate-50/60 p-4 sm:p-6 md:p-8 space-y-7 font-sans"
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 right-4 sm:right-8 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-700/80 flex items-center gap-3 text-sm font-semibold max-w-md"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <CheckCircle2 size={18} />
            </div>
            <span className="flex-1">{toastMessage}</span>
            <button
              onClick={() => setToastMessage(null)}
              className="p-1 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Breadcrumb & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-1">
        <div className="portal-breadcrumb flex items-center gap-2">
          <span>Portal</span>
          <ChevronRight size={14} className="text-slate-400" />
          <span className="current">Admin Leadership Dashboard</span>
        </div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setBroadcastModalOpen(true)}
            className="btn btn-secondary text-xs"
          >
            <Megaphone size={14} className="text-blue-600" />
            <span>Broadcast</span>
          </button>
          <button
            onClick={() => navigate("/dashboard/admin/registration")}
            className="btn btn-secondary text-xs"
          >
            <UserPlus size={14} className="text-emerald-600" />
            <span>Registration</span>
          </button>
          <button
            onClick={() => navigate("/dashboard/admin/decision-hub")}
            className="btn btn-primary text-xs"
          >
            <Sparkles size={14} />
            <span>Decision Cockpit</span>
          </button>
        </div>
      </div>

      {/* 1. Welcome Back Hero Banner */}
      <motion.div
        variants={itemVariants}
        className="rounded-3xl bg-[#0088cc] p-6 sm:p-8 text-white shadow-sm relative overflow-hidden"
      >
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
            Welcome back!
          </h1>
          <p className="text-blue-100 text-sm sm:text-base font-normal mt-2">
            Here's your school platform overview for today.
          </p>
        </div>
      </motion.div>

      {/* 2. Primary KPI Stats (High School Metrics in the Modern Style) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <AdminStat
          icon={<Users />}
          label="Total Student Body"
          value={stats.totalStudents.toLocaleString()}
          detail="32 Sections • Grades 9–12"
          badge="+4.2% YoY"
          color="indigo"
          onClick={() => navigate("/dashboard/users")}
        />
        <AdminStat
          icon={<UserCheck />}
          label="Faculty & Allocation"
          value={stats.totalTeachers.toString()}
          detail="100% Core Subjects Covered"
          badge="Avg 22 Periods/Wk"
          color="emerald"
          onClick={() => navigate("/dashboard/admin/teacher-assignment")}
        />
        <AdminStat
          icon={<GraduationCap />}
          label="Grade 12 Pass Readiness"
          value="76.4%"
          detail="Target: 85.0% Pass Benchmark"
          badge="-3.2% vs Midterm"
          color="purple"
          onClick={() => setDecisionTab("subjects")}
        />
        <AdminStat
          icon={<DollarSign />}
          label="Tuition & Resource Fund"
          value={`ETB ${(stats.feeTotalETB / 1000000).toFixed(2)}M`}
          detail={`${stats.feeCollectionRate}% via Telebirr / CBE`}
          badge="Ledger Verified"
          color="amber"
          onClick={() => navigate("/dashboard/fees")}
        />
      </div>

      {/* 3. Academic & Attendance Trends Section (Modern Style) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Academic Performance Trajectory Card */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-[#0088cc] font-bold text-base">📈</span>
              <div>
                <h3 className="text-base font-bold text-slate-900 leading-tight">
                  Academic Performance Trajectory
                </h3>
                <p className="text-[11px] text-slate-400 font-medium">
                  Grade 12 National candidate readiness vs Grades 9–11
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full">
              Grade 12 Focus
            </span>
          </div>

          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={GRADE_TREND_DATA}>
                <defs>
                  <linearGradient id="g12Grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="g10Grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0088cc" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0088cc" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="term" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 10, fontWeight: 600 }} dy={8} />
                <YAxis domain={[50, 100]} axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 11 }} />
                <Tooltip
                  formatter={(val: any, name: any) => [`${val}%`, name === "grade12" ? "Grade 12" : "Grade 10"]}
                  contentStyle={{ borderRadius: "14px", border: "1px solid #E2E8F0", boxShadow: "0 10px 25px rgba(0,0,0,0.08)" }}
                />
                <Area type="monotone" dataKey="grade12" name="grade12" stroke="#f43f5e" strokeWidth={2.5} fill="url(#g12Grad)" />
                <Area type="monotone" dataKey="grade10" name="grade10" stroke="#0088cc" strokeWidth={2} fill="url(#g10Grad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Student Attendance & Active Enrollment Trends Card */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-emerald-500 font-bold text-base">👥</span>
              <div>
                <h3 className="text-base font-bold text-slate-900 leading-tight">
                  Student Attendance Trends
                </h3>
                <p className="text-[11px] text-slate-400 font-medium">
                  Average monthly student presence across all sections
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
              98% Present Avg
            </span>
          </div>

          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SCHOOL_ATTENDANCE_TREND}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 11, fontWeight: 600 }} dy={8} />
                <YAxis domain={[80, 100]} axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 11 }} />
                <Tooltip
                  formatter={(val: any) => [`${val}%`, "Attendance Rate"]}
                  contentStyle={{ borderRadius: "14px", border: "1px solid #E2E8F0", boxShadow: "0 10px 25px rgba(0,0,0,0.08)" }}
                />
                <Bar dataKey="attendance" fill="#10B981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Principal's Interactive Decision Cockpit */}
      <motion.section variants={itemVariants} className="card p-5 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                <Activity size={20} />
              </div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                Principal's Decision-Support Engine
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Practical answers to high school leadership questions: results decline, syllabus coverage, and early student intervention.
            </p>
          </div>

          {/* Decision Tabs */}
          <div className="flex bg-[var(--bg-subtle)] border border-[var(--border)] p-1.5 rounded-2xl gap-1 self-start md:self-auto overflow-x-auto max-w-full">
            {[
              { id: "trajectory", label: "Grade Trajectory Trends", icon: TrendingDown },
              { id: "subjects", label: "Subject Pass Rates", icon: BookOpen },
              { id: "syllabus", label: "Syllabus Coverage Audit", icon: ClipboardCheck },
              { id: "at-risk", label: "At-Risk Intervention Roster", icon: ShieldAlert },
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = decisionTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setDecisionTab(tab.id as any)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-[var(--accent)] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white"
                  }`}
                >
                  <Icon size={14} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Grade Trajectory Trends ("Why are Grade 12 results declining?") */}
        {decisionTab === "trajectory" && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Performance Comparison Across Grades (9, 10, 11, 12)</h3>
                    <p className="text-xs text-slate-400">Notice Grade 12 trajectory declining sharply from 86% to 71% in Term 2</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-rose-500" /> Grade 12</span>
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-indigo-500" /> Grade 11</span>
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-emerald-500" /> Grade 10</span>
                  </div>
                </div>

                <div className="h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={GRADE_TREND_DATA}>
                      <defs>
                        <linearGradient id="grade12Grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.25}/>
                          <stop offset="95%" stopColor="#F43F5E" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="grade10Grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.15}/>
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                      <XAxis dataKey="term" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 11, fontWeight: 600 }} dy={8} />
                      <YAxis domain={[50, 100]} axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 11 }} />
                      <Tooltip contentStyle={{ borderRadius: "14px", border: "1px solid #E2E8F0", boxShadow: "0 10px 25px rgba(0,0,0,0.08)", padding: "10px" }} />
                      <Area type="monotone" dataKey="grade12" name="Grade 12" stroke="#F43F5E" strokeWidth={3} fill="url(#grade12Grad)" />
                      <Area type="monotone" dataKey="grade10" name="Grade 10" stroke="#10B981" strokeWidth={2} fill="url(#grade10Grad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Strategic Decision Recommendation Card */}
              <div className="lg:col-span-4 bg-slate-50 rounded-2xl p-5 border border-slate-200/80 space-y-4">
                <div className="flex items-center gap-2 text-rose-600 font-bold text-xs uppercase tracking-wider">
                  <AlertTriangle size={16} />
                  <span>Principal Diagnostic Findings</span>
                </div>
                <h4 className="text-sm font-black text-slate-900 leading-snug">
                  Why Are Grade 12 Results Declining?
                </h4>
                <ul className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                    <span><strong>Subject Concentration:</strong> 82% of the score drop is isolated to Physics and Mathematics (Natural Science Stream).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                    <span><strong>Syllabus Lag:</strong> Instructors are 3 weeks behind on Electromagnetism & Calculus units.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                    <span><strong>Friday Absenteeism:</strong> Grade 12 students average 12% absence on Friday afternoon practical sessions.</span>
                  </li>
                </ul>

                <button
                  onClick={() => {
                    const phys = syllabusList[0];
                    setSelectedRemedial(phys);
                    setRemedialModalOpen(true);
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar size={14} />
                  <span>Schedule Saturday Tutorial (12A/12B)</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Subject Pass Rates ("Identify subjects with low pass rates") */}
        {decisionTab === "subjects" && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">Grade 12 Subject Pass Rates & National Exam Readiness</h3>
                <p className="text-xs text-slate-400">Target Benchmark: 80%+ passing threshold across all streams</p>
              </div>
              <span className="text-xs font-bold text-slate-500">
                240 Total Grade 12 Candidates
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {SUBJECT_PASS_RATES.map((sub) => {
                const isCritical = sub.status === "Critical";
                const isWarning = sub.status === "Warning";
                const isWatch = sub.status === "Watch";
                return (
                  <div
                    key={sub.subject}
                    className={`p-4 rounded-2xl border transition-all ${
                      isCritical
                        ? "bg-rose-50/60 border-rose-200"
                        : isWarning
                        ? "bg-amber-50/60 border-amber-200"
                        : isWatch
                        ? "bg-blue-50/40 border-blue-200/80"
                        : "bg-slate-50/80 border-slate-200/80"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{sub.stream} Stream</span>
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                        isCritical ? "bg-rose-100 text-rose-700" :
                        isWarning ? "bg-amber-100 text-amber-700" :
                        isWatch ? "bg-blue-100 text-blue-700" :
                        "bg-emerald-100 text-emerald-700"
                      }`}>
                        {sub.status}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between mb-2">
                      <h4 className="font-extrabold text-slate-900 text-base">{sub.subject}</h4>
                      <span className={`text-xl font-black ${
                        isCritical ? "text-rose-600" :
                        isWarning ? "text-amber-600" :
                        "text-slate-900"
                      }`}>
                        {sub.passRate}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-2">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isCritical ? "bg-rose-500" :
                          isWarning ? "bg-amber-500" :
                          "bg-emerald-500"
                        }`}
                        style={{ width: `${sub.passRate}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2">
                      <span>{sub.students} Enrolled</span>
                      {isCritical && (
                        <button
                          onClick={() => {
                            const match = syllabusList.find(s => s.subject === sub.subject) || syllabusList[0];
                            setSelectedRemedial(match);
                            setRemedialModalOpen(true);
                          }}
                          className="font-bold text-rose-600 hover:text-rose-700 underline cursor-pointer"
                        >
                          Intervene
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 3: Syllabus Coverage Audit ("Are teachers covering the planned syllabus?") */}
        {decisionTab === "syllabus" && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">National Curriculum Syllabus Progress vs Calendar Benchmark</h3>
                <p className="text-xs text-slate-400">Comparing teacher lesson completions with planned ministry milestones</p>
              </div>
              <button
                onClick={() => showToast("Department Head meeting summons drafted for lagging subjects!")}
                className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer self-start sm:self-auto"
              >
                Convene Department Heads
              </button>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
              <table className="table">
                <thead>
                  <tr>
                    <th>Subject & Section</th>
                    <th>Instructor</th>
                    <th>Current Progress</th>
                    <th>Target Benchmark</th>
                    <th>Schedule Variance</th>
                    <th className="text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {syllabusList.map((item) => {
                    const isCritical = item.status === "Critical Lag";
                    const isLag = item.status === "Slight Lag";
                    const pct = Math.round((item.currentChapter / item.totalChapters) * 100);
                    return (
                      <tr key={item.id}>
                        <td className="font-bold text-slate-900">
                          {item.subject} <span className="text-slate-400 font-normal">({item.section})</span>
                        </td>
                        <td className="text-slate-600">{item.teacher}</td>
                        <td>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-800">Chapter {item.currentChapter}/{item.totalChapters}</span>
                            <span className="text-slate-400 text-[10px]">({pct}%)</span>
                          </div>
                        </td>
                        <td className="text-slate-600">Chapter {item.targetChapter}</td>
                        <td>
                          {isCritical ? (
                            <span className="badge badge-danger inline-flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                              {item.lagWeeks} Weeks Behind
                            </span>
                          ) : isLag ? (
                            <span className="badge badge-warning inline-flex items-center gap-1.5">
                              {item.lagWeeks} Weeks Lag
                            </span>
                          ) : (
                            <span className="badge badge-success inline-flex items-center gap-1.5">
                              <CheckCircle2 size={12} />
                              On Schedule
                            </span>
                          )}
                        </td>
                        <td className="text-right">
                          <button
                            onClick={() => {
                              setSelectedRemedial(item);
                              setRemedialModalOpen(true);
                            }}
                            className="btn btn-secondary !py-1 !px-3 !text-xs font-bold"
                          >
                            Plan Catch-up
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 4: At-Risk Intervention Roster ("Which students need support?") */}
        {decisionTab === "at-risk" && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">At-Risk Early Warning Radar & Follow-up Actions</h3>
                <p className="text-xs text-slate-400">Identified through attendance patterns, assessment trajectory, and teacher referrals</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                {atRiskList.length} Students Flagged for Principal Action
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {atRiskList.map((student) => {
                const isHigh = student.riskLevel === "High";
                return (
                  <div
                    key={student.id}
                    className={`p-5 rounded-2xl border transition-all ${
                      isHigh
                        ? "bg-rose-50/40 border-rose-200/90 shadow-xs"
                        : "bg-slate-50/70 border-slate-200/80"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-extrabold text-slate-900 text-sm">{student.name}</h4>
                          <span className="text-[10px] font-bold text-slate-500 uppercase bg-slate-200/70 px-2 py-0.5 rounded-md">
                            Grade {student.section}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 font-mono mt-0.5">{student.studentId} • {student.stream} Stream</p>
                      </div>

                      <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                        isHigh ? "bg-rose-100 text-rose-700 border border-rose-200 animate-pulse" :
                        "bg-amber-100 text-amber-700 border border-amber-200"
                      }`}>
                        {student.riskLevel} Risk
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 my-3 p-2.5 bg-white rounded-xl border border-slate-100 text-xs">
                      <div>
                        <span className="text-slate-400 block text-[10px] uppercase font-bold">Attendance</span>
                        <span className={`font-bold ${student.attendanceRate < 80 ? "text-rose-600" : "text-slate-800"}`}>
                          {student.attendanceRate}% ({student.unexcusedAbsences} unexcused)
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px] uppercase font-bold">Current Average</span>
                        <span className={`font-bold ${student.gpa < 60 ? "text-rose-600" : "text-slate-800"}`}>
                          {student.gpa}%
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed mb-3">
                      <strong>Risk Factor:</strong> {student.primaryRiskReason}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-200/60">
                      <div className="text-[11px] text-slate-500">
                        Guardian: <strong>{student.parentName}</strong>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedAtRiskStudent(student);
                            setParentContactModalOpen(true);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-all cursor-pointer"
                        >
                          <PhoneCall size={12} />
                          <span>Contact Parent</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </motion.section>

      {/* Operational Queue & Approval Triage */}
      <motion.section variants={itemVariants} className="card p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-5 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-[#2563EB]">
                <AlertCircle size={18} />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Needs Attention & Administrative Triage
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Active operational items and academic approvals that require administrative action.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {stats.pendingGrades > 0 ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-600 border border-rose-200">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                {stats.pendingGrades} Action Required
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-200">
                <CheckCircle2 size={13} />
                All Queues Cleared
              </span>
            )}
          </div>
        </div>

        {/* Triage Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {attentionItems.map((queue) => {
            const isUrgent = queue.badgeType === "urgent";
            return (
              <div
                key={queue.id}
                className={cn(
                  "p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between group",
                  isUrgent
                    ? "bg-rose-50/40 border-rose-200/80 hover:border-rose-300 hover:shadow-md hover:shadow-rose-900/5"
                    : "bg-slate-50/60 border-slate-200/80 hover:border-slate-300 hover:bg-white hover:shadow-md hover:shadow-slate-900/5"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={cn(
                          "w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105",
                          queue.accent === "rose" ? "bg-rose-100 text-rose-700" :
                          queue.accent === "indigo" ? "bg-indigo-100 text-indigo-700" :
                          queue.accent === "emerald" ? "bg-emerald-100 text-emerald-700" :
                          "bg-purple-100 text-purple-700"
                        )}
                      >
                        {queue.icon}
                      </div>
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                        {queue.title}
                      </h3>
                    </div>

                    <span
                      className={cn(
                        "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border shrink-0",
                        queue.badgeType === "urgent" && "bg-rose-50 text-rose-700 border-rose-200 animate-pulse",
                        queue.badgeType === "warning" && "bg-amber-50 text-amber-700 border-amber-200",
                        queue.badgeType === "info" && "bg-indigo-50 text-indigo-700 border-indigo-200",
                        queue.badgeType === "ok" && "bg-emerald-50 text-emerald-700 border-emerald-200"
                      )}
                    >
                      {queue.badge}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed pl-11">
                    {queue.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between pl-11">
                  <span className="text-[11px] font-semibold text-slate-400">
                    Target: Grades 9–12
                  </span>
                  <button
                    onClick={queue.onClick}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-xs cursor-pointer active:scale-95"
                  >
                    <span>{queue.buttonText}</span>
                    <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* Campus Finance & Resource Governance Strip */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        <div className="card p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="label">Fee Collection Channels</span>
            <DollarSign size={18} className="text-[#2563EB]" />
          </div>
          <div>
            <div className="text-xl font-black text-slate-900">ETB 2,450,000</div>
            <p className="text-xs text-slate-500 mt-1">Telebirr (58%) • CBE Birr (32%) • Cash/Other (10%)</p>
          </div>
          <button
            onClick={() => navigate("/dashboard/fees")}
            className="mt-4 text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8] flex items-center gap-1 self-start cursor-pointer"
          >
            <span>Manage Fee Ledger</span>
            <ArrowRight size={13} />
          </button>
        </div>

        <div className="card p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="label">Science Labs & Supplies</span>
            <Activity size={18} className="text-emerald-600" />
          </div>
          <div>
            <div className="text-xl font-black text-slate-900">Laboratories Restocked</div>
            <p className="text-xs text-slate-500 mt-1">Physics & Chemistry reagents replenished for Grade 12 Practicals</p>
          </div>
          <button
            onClick={() => showToast("Lab equipment log audited: All practical materials ready for Term 2 examinations.")}
            className="mt-4 text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 self-start cursor-pointer"
          >
            <span>Audit Supply Readiness</span>
            <ArrowRight size={13} />
          </button>
        </div>

        <div className="card p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="label">Central Library Catalog</span>
            <BookOpen size={18} className="text-purple-600" />
          </div>
          <div>
            <div className="text-xl font-black text-slate-900">4,200 Textbooks</div>
            <p className="text-xs text-slate-500 mt-1">MOE Curriculum Grade 9–12 textbooks • 380 Active loans</p>
          </div>
          <button
            onClick={() => navigate("/dashboard/admin/library")}
            className="mt-4 text-xs font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1 self-start cursor-pointer"
          >
            <span>Open Library Hub</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </motion.div>

      {/* MODAL 1: Broadcast School Announcement */}
      {broadcastModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                  <Megaphone size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">School-Wide Broadcast</h3>
                  <p className="text-xs text-slate-400">Send instant notice via Portal & SMS</p>
                </div>
              </div>
              <button
                onClick={() => setBroadcastModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSendBroadcast} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Target Audience
                </label>
                <select
                  value={broadcastForm.audience}
                  onChange={(e) => setBroadcastForm({ ...broadcastForm, audience: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="all">All School Community (Students, Parents, Teachers)</option>
                  <option value="parents">Parents & Guardians Only</option>
                  <option value="teachers">Teaching Faculty Only</option>
                  <option value="students">Grade 9–12 Students Only</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Announcement Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Grade 12 National Exam Orientation Meeting"
                  value={broadcastForm.title}
                  onChange={(e) => setBroadcastForm({ ...broadcastForm, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Message Body
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Type official notification message here..."
                  value={broadcastForm.message}
                  onChange={(e) => setBroadcastForm({ ...broadcastForm, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setBroadcastModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs shadow-md shadow-blue-500/25 flex items-center gap-2 cursor-pointer"
                >
                  <Send size={14} />
                  <span>Send Broadcast</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Schedule Remedial Session */}
      {remedialModalOpen && selectedRemedial && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Calendar size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Schedule Catch-up Tutorial</h3>
                  <p className="text-xs text-slate-400">Direct Intervention for Syllabus Lag</p>
                </div>
              </div>
              <button
                onClick={() => setRemedialModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div className="p-3.5 bg-slate-50 rounded-xl space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Subject:</span>
                  <span className="font-bold text-slate-900">{selectedRemedial.subject} ({selectedRemedial.section})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Instructor:</span>
                  <span className="font-bold text-slate-900">{selectedRemedial.teacher}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Curriculum Lag:</span>
                  <span className="font-bold text-rose-600">{selectedRemedial.lagWeeks} Weeks Behind Target</span>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Proposed Session Time Slot
                </label>
                <select
                  value={remedialScheduleTime}
                  onChange={(e) => setRemedialScheduleTime(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="Saturday 9:00 AM - 11:30 AM">Saturday 9:00 AM - 11:30 AM (Recommended)</option>
                  <option value="Sunday 2:00 PM - 4:30 PM">Sunday 2:00 PM - 4:30 PM</option>
                  <option value="Tuesday & Thursday 4:00 PM - 5:30 PM">Tuesday & Thursday After-School (4:00 PM - 5:30 PM)</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setRemedialModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmRemedial}
                  className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold shadow-md shadow-blue-500/25 flex items-center gap-2 cursor-pointer"
                >
                  <Check size={14} />
                  <span>Confirm & Notify Students</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: Grade Submissions Approval */}
      {gradeApprovalModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <ClipboardCheck size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Grade & Assessment Sign-off</h3>
                  <p className="text-xs text-slate-400">{stats.pendingGrades} teacher submissions awaiting principal approval</p>
                </div>
              </div>
              <button
                onClick={() => setGradeApprovalModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">Grade 12 Physics (Midterm Term 1)</span>
                  <span className="text-slate-500">Mr. Daniel • 60 Students</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">Grade 12 Mathematics (Quiz 2)</span>
                  <span className="text-slate-500">Mr. Tesfaye • 60 Students</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">Grade 11 Chemistry (Assessment 3)</span>
                  <span className="text-slate-500">Mr. Solomon • 58 Students</span>
                </div>
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-800">
                <p className="font-bold">Automated Audit Passed:</p>
                <p className="text-[11px] mt-0.5 text-emerald-700">All student points conform to the MOE 100-point scale without out-of-range outliers.</p>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => navigate("/dashboard/admin/grade-approval")}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 cursor-pointer"
                >
                  Inspect Individual Sheets
                </button>
                <button
                  onClick={handleApproveAllPendingGrades}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md shadow-emerald-600/25 flex items-center gap-2 cursor-pointer"
                >
                  <Check size={14} />
                  <span>Approve & Publish to Portals</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: Contact Parent of At-Risk Student */}
      {parentContactModalOpen && selectedAtRiskStudent && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                  <PhoneCall size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Parent Early Intervention</h3>
                  <p className="text-xs text-slate-400">Direct Notice to Guardian</p>
                </div>
              </div>
              <button
                onClick={() => setParentContactModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 space-y-3.5 text-xs">
              <div className="p-3.5 bg-slate-50 rounded-xl space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Student:</span>
                  <span className="font-bold text-slate-900">{selectedAtRiskStudent.name} (Grade {selectedAtRiskStudent.section})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Parent/Guardian:</span>
                  <span className="font-bold text-slate-900">{selectedAtRiskStudent.parentName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Phone Number:</span>
                  <span className="font-mono font-bold text-slate-900">{selectedAtRiskStudent.parentPhone}</span>
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-[11px] leading-relaxed">
                <strong>SMS Dispatch Preview:</strong>
                <p className="mt-1">
                  "Dear {selectedAtRiskStudent.parentName}, this is the School Administration. We invite you for an academic consultation regarding {selectedAtRiskStudent.name}'s attendance and upcoming Grade 12 National Exam preparation."
                </p>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setParentContactModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleSendParentAlert(selectedAtRiskStudent)}
                  className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold shadow-md shadow-blue-500/25 flex items-center gap-2 cursor-pointer"
                >
                  <Send size={14} />
                  <span>Send Parent Notice</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function AdminStat({ icon, label, value, detail, badge, badgeType = "info", color = "indigo", onClick }: any) {
  return (
    <motion.div
      variants={itemVariants}
      onClick={onClick}
      className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-100 hover:border-slate-200 transition-all cursor-pointer group flex flex-col justify-between"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 leading-snug">
          {label}
        </p>
        <div
          className={cn(
            "w-11 h-11 rounded-xl flex items-center justify-center shrink-0 -mt-1 -mr-1",
            color === "indigo" ? "bg-sky-50 text-[#0088cc]" :
            color === "emerald" ? "bg-emerald-50 text-emerald-600" :
            color === "purple" ? "bg-purple-50 text-purple-600" :
            "bg-amber-50 text-amber-600"
          )}
        >
          {React.cloneElement(icon, { size: 20, strokeWidth: 2.2 })}
        </div>
      </div>

      <div className="mt-4">
        <h4 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          {value}
        </h4>
        <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
          <span className="text-emerald-500 font-bold">↗</span>
          <span>{badge || "0% from last month"}</span>
        </div>
      </div>
    </motion.div>
  );
}
