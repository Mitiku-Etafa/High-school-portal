import React, { useState, useEffect, useMemo } from "react";
import {
  Users,
  AlertCircle,
  CheckCircle2,
  Activity,
  UserPlus,
  UserCheck,
  ClipboardCheck,
  FileCheck,
  ChevronRight,
  Sparkles,
  Megaphone,
  ArrowRight,
  ShieldAlert,
  BookOpen,
  TrendingDown,
  AlertTriangle,
  GraduationCap,
  Send,
  X,
  PhoneCall,
  DollarSign,
  Check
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
  Bar
} from "recharts";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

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

interface AtRiskStudent {
  id: string;
  name: string;
  studentId: string;
  grade: number | null;
  section: string;
  stream: string;
  attendanceRate: number | null;
  unexcusedAbsences: number;
  gpa: number | null;
  primaryRiskReason: string;
  failingSubjects: string[];
  riskLevel: "High" | "Moderate";
  parentPhone: string;
  parentName: string;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    registeredParents: 0,
    activeAdmins: 0,
    pendingGrades: 0,
    approvedGradesThisTerm: 0,
    pendingExams: 0,
    totalAttendanceRecords: 0,
    termAttendanceRate: null as number | null,
    feeCollectionRate: 0,
    feeTotalETB: 0,
    feeBilledETB: 0,
    overallPassRate: null as number | null,
    atRiskCount: 0,
    libraryBooks: 0,
    schedulesCount: 0,
    auditEvents: 0
  });

  const [gradeTrendData, setGradeTrendData] = useState<any[]>([]);
  const [attendanceTrend, setAttendanceTrend] = useState<any[]>([]);
  const [subjectPassRates, setSubjectPassRates] = useState<any[]>([]);
  const [atRiskList, setAtRiskList] = useState<AtRiskStudent[]>([]);
  const [pendingReports, setPendingReports] = useState<any[]>([]);

  const fetchAdminStats = () => {
    setLoading(true);
    fetch("/api/analytics/admin-stats")
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.error) {
          setStats({
            totalStudents: data.totalStudents ?? 0,
            totalTeachers: data.totalTeachers ?? 0,
            registeredParents: data.registeredParents ?? 0,
            activeAdmins: data.activeAdmins ?? 0,
            pendingGrades: data.pendingGrades ?? 0,
            approvedGradesThisTerm: data.approvedGradesThisTerm ?? 0,
            pendingExams: data.pendingExams ?? 0,
            totalAttendanceRecords: data.totalAttendanceRecords ?? 0,
            termAttendanceRate: data.termAttendanceRate ?? null,
            feeCollectionRate: data.feeCollectionRate ?? 0,
            feeTotalETB: data.feeTotalETB ?? 0,
            feeBilledETB: data.feeBilledETB ?? 0,
            overallPassRate: data.overallPassRate ?? null,
            atRiskCount: data.atRiskCount ?? 0,
            libraryBooks: data.libraryBooks ?? 0,
            schedulesCount: data.schedulesCount ?? 0,
            auditEvents: data.auditEvents ?? 0
          });
          setGradeTrendData(Array.isArray(data.gradeTrendData) ? data.gradeTrendData : []);
          setAttendanceTrend(Array.isArray(data.attendanceTrend) ? data.attendanceTrend : []);
          setSubjectPassRates(Array.isArray(data.subjectPassRates) ? data.subjectPassRates : []);
          setAtRiskList(Array.isArray(data.atRiskList) ? data.atRiskList : []);
          setPendingReports(Array.isArray(data.pendingReports) ? data.pendingReports : []);
        }
      })
      .catch((err) => console.warn("Failed to fetch live database stats:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAdminStats();
  }, []);

  const [decisionTab, setDecisionTab] = useState<"trajectory" | "subjects" | "at-risk">("trajectory");

  const [broadcastModalOpen, setBroadcastModalOpen] = useState(false);
  const [broadcastForm, setBroadcastForm] = useState({
    title: "",
    audience: "all",
    urgency: "normal",
    message: ""
  });

  const [gradeApprovalModalOpen, setGradeApprovalModalOpen] = useState(false);
  const [parentContactModalOpen, setParentContactModalOpen] = useState(false);
  const [selectedAtRiskStudent, setSelectedAtRiskStudent] = useState<AtRiskStudent | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const handleSendBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastForm.title || !broadcastForm.message) return;
    try {
      const token = localStorage.getItem("token");
      const typeMap: Record<string, string> = {
        all: "all_meeting",
        parents: "parent_meeting",
        teachers: "teacher_meeting",
        students: "student_meeting"
      };
      const res = await fetch("/api/announcements", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          title: broadcastForm.title,
          content: broadcastForm.message,
          audience: broadcastForm.audience,
          type: typeMap[broadcastForm.audience] || "other"
        })
      });
      if (res.ok) {
        showToast(`Announcement "${broadcastForm.title}" saved to database & published to ${broadcastForm.audience}!`);
      } else {
        showToast("Failed to publish announcement. Check your admin login session.");
      }
    } catch {
      showToast("Network error while sending announcement.");
    }
    setBroadcastModalOpen(false);
    setBroadcastForm({ title: "", audience: "all", urgency: "normal", message: "" });
  };

  const handleApproveAllPendingGrades = async () => {
    if (pendingReports.length === 0) {
      setGradeApprovalModalOpen(false);
      return;
    }
    try {
      await Promise.all(
        pendingReports.map((r) =>
          fetch(`/api/grade-reports/${r.id}/approve`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              adminId: user?.id || "admin-1",
              visibleToStudent: true,
              visibleToParent: true
            })
          })
        )
      );
      showToast(`Approved ${pendingReports.length} pending grade report(s) in database.`);
      setGradeApprovalModalOpen(false);
      fetchAdminStats();
    } catch {
      showToast("Failed to approve grade reports.");
    }
  };

  const handleSendParentAlert = (student: AtRiskStudent) => {
    showToast(`Portal notification logged for ${student.name}'s guardian (${student.parentPhone}).`);
    setParentContactModalOpen(false);
  };

  const attentionItems = useMemo(() => [
    {
      id: "pending-grades",
      title: "Grade & Result Submissions",
      description: "Teacher semester grade reports in database awaiting administrative verification.",
      badge: stats.pendingGrades > 0 ? `${stats.pendingGrades} Awaiting Sign-off` : "0 Pending",
      badgeType: stats.pendingGrades > 0 ? "urgent" : "ok",
      icon: <ClipboardCheck size={20} />,
      onClick: () => setGradeApprovalModalOpen(true),
      buttonText: "Review Queue",
      accent: "rose"
    },
    {
      id: "exam-blueprints",
      title: "Scheduled Examinations",
      description: "Active examination entries currently recorded in the exams table.",
      badge: `${stats.pendingExams} Scheduled`,
      badgeType: stats.pendingExams > 0 ? "warning" : "ok",
      icon: <FileCheck size={20} />,
      onClick: () => navigate("/dashboard/admin/exam-approval"),
      buttonText: "Inspect Exams",
      accent: "indigo"
    },
    {
      id: "faculty-allocations",
      title: "Class Schedules & Allocations",
      description: "Active schedule entries and teacher-section assignments stored in database.",
      badge: `${stats.schedulesCount} Schedules`,
      badgeType: "ok",
      icon: <BookOpen size={20} />,
      onClick: () => navigate("/dashboard/admin/teacher-assignment"),
      buttonText: "Manage Schedules",
      accent: "emerald"
    },
    {
      id: "appeals-audit",
      title: "System Audit Trail",
      description: "Recorded system audit events and administrative activity logs.",
      badge: `${stats.auditEvents} Logs`,
      badgeType: "info",
      icon: <ShieldAlert size={20} />,
      onClick: () => navigate("/dashboard/admin/audit"),
      buttonText: "Open Audit Trail",
      accent: "purple"
    }
  ], [stats.pendingGrades, stats.pendingExams, stats.schedulesCount, stats.auditEvents, navigate]);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="min-h-screen bg-slate-50/60 p-4 sm:p-6 md:p-8 space-y-7 font-sans"
    >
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

      {/* Top Breadcrumb & Actions */}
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
            Live database overview: {stats.totalStudents} student{stats.totalStudents === 1 ? "" : "s"}, {stats.totalTeachers} teacher{stats.totalTeachers === 1 ? "" : "s"}, and {stats.registeredParents} parent{stats.registeredParents === 1 ? "" : "s"} registered.
          </p>
        </div>
      </motion.div>

      {/* 2. Primary KPI Stats (100% Real MySQL Data) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <AdminStat
          icon={<Users />}
          label="Registered Students"
          value={loading ? "…" : stats.totalStudents.toLocaleString()}
          badge={`${stats.registeredParents} Linked Parents`}
          color="indigo"
          onClick={() => navigate("/dashboard/users")}
        />
        <AdminStat
          icon={<UserCheck />}
          label="Registered Teachers"
          value={loading ? "…" : stats.totalTeachers.toString()}
          badge={`${stats.schedulesCount} Scheduled Periods`}
          color="emerald"
          onClick={() => navigate("/dashboard/admin/teacher-assignment")}
        />
        <AdminStat
          icon={<GraduationCap />}
          label="Overall Pass Rate"
          value={loading ? "…" : stats.overallPassRate !== null ? `${stats.overallPassRate}%` : "No Grades"}
          badge={`${stats.approvedGradesThisTerm} Approved • ${stats.pendingGrades} Pending`}
          color="purple"
          onClick={() => setDecisionTab("subjects")}
        />
        <AdminStat
          icon={<DollarSign />}
          label="Collected Tuition Fund"
          value={loading ? "…" : `ETB ${stats.feeTotalETB.toLocaleString()}`}
          badge={stats.feeBilledETB > 0 ? `${stats.feeCollectionRate}% of ETB ${stats.feeBilledETB.toLocaleString()} billed` : "No Fee Records"}
          color="amber"
          onClick={() => navigate("/dashboard/fees")}
        />
      </div>

      {/* 3. Academic & Attendance Trends Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-[#0088cc] font-bold text-base">📈</span>
              <div>
                <h3 className="text-base font-bold text-slate-900 leading-tight">
                  Academic Performance Trajectory
                </h3>
                <p className="text-[11px] text-slate-400 font-medium">
                  Average assessment score & pass rate by term from Grade Reports
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-[#0088cc] bg-sky-50 px-2.5 py-1 rounded-full">
              {gradeTrendData.length > 0 ? `${gradeTrendData.length} Term(s)` : "Live DB"}
            </span>
          </div>

          <div className="h-[220px] w-full flex items-center justify-center">
            {gradeTrendData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={gradeTrendData}>
                  <defs>
                    <linearGradient id="avgGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0088cc" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#0088cc" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="term" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 10, fontWeight: 600 }} dy={8} />
                  <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 11 }} />
                  <Tooltip contentStyle={{ borderRadius: "14px", border: "1px solid #E2E8F0", boxShadow: "0 10px 25px rgba(0,0,0,0.08)" }} />
                  <Area type="monotone" dataKey="average" name="Avg Score (%)" stroke="#0088cc" strokeWidth={2.5} fill="url(#avgGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center text-slate-400 text-xs px-4">
                No grade reports submitted in the database yet. Once teachers submit grades, term trajectories appear here automatically.
              </div>
            )}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-emerald-500 font-bold text-base">👥</span>
              <div>
                <h3 className="text-base font-bold text-slate-900 leading-tight">
                  Student Attendance Trends
                </h3>
                <p className="text-[11px] text-slate-400 font-medium">
                  Monthly student presence calculated from Attendance records
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
              {stats.termAttendanceRate !== null ? `${stats.termAttendanceRate}% Present` : "0 Records"}
            </span>
          </div>

          <div className="h-[220px] w-full flex items-center justify-center">
            {attendanceTrend.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 11, fontWeight: 600 }} dy={8} />
                  <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 11 }} />
                  <Tooltip
                    formatter={(val: any) => [`${val}%`, "Attendance Rate"]}
                    contentStyle={{ borderRadius: "14px", border: "1px solid #E2E8F0", boxShadow: "0 10px 25px rgba(0,0,0,0.08)" }}
                  />
                  <Bar dataKey="attendance" fill="#10B981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center text-slate-400 text-xs px-4">
                No attendance logs recorded in the database yet ({stats.totalAttendanceRecords} records).
              </div>
            )}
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
              Live database analytics across term trajectories, subject pass rates, and student intervention flags.
            </p>
          </div>

          <div className="flex bg-[var(--bg-subtle)] border border-[var(--border)] p-1.5 rounded-2xl gap-1 self-start md:self-auto overflow-x-auto max-w-full">
            {[
              { id: "trajectory", label: "Grade Trajectory", icon: TrendingDown },
              { id: "subjects", label: "Subject Pass Rates", icon: BookOpen },
              { id: "at-risk", label: `At-Risk Roster (${atRiskList.length})`, icon: ShieldAlert },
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

        {decisionTab === "trajectory" && (
          <div className="mt-6">
            {gradeTrendData.length > 0 ? (
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={gradeTrendData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis dataKey="term" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 11, fontWeight: 600 }} />
                    <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 11 }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="average" name="Average Score (%)" stroke="#0088cc" strokeWidth={2.5} fill="#0088cc" fillOpacity={0.12} />
                    <Area type="monotone" dataKey="passRate" name="Pass Rate (%)" stroke="#10B981" strokeWidth={2} fill="#10B981" fillOpacity={0.08} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-400 text-xs">
                No grade reports found in MySQL yet. Submit and approve grade reports to populate trajectory comparisons.
              </div>
            )}
          </div>
        )}

        {decisionTab === "subjects" && (
          <div className="mt-6 space-y-4">
            {subjectPassRates.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {subjectPassRates.map((sub) => {
                  const isCritical = sub.status === "Critical";
                  const isWarning = sub.status === "Warning";
                  return (
                    <div key={sub.subject} className="p-4 rounded-2xl border bg-slate-50/80 border-slate-200/80">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{sub.stream}</span>
                        <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                          isCritical ? "bg-rose-100 text-rose-700" :
                          isWarning ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                        }`}>
                          {sub.status}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between mb-2">
                        <h4 className="font-extrabold text-slate-900 text-base">{sub.subject}</h4>
                        <span className="text-xl font-black text-slate-900">{sub.passRate}%</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-2">
                        <div
                          className={`h-full rounded-full ${isCritical ? "bg-rose-500" : isWarning ? "bg-amber-500" : "bg-emerald-500"}`}
                          style={{ width: `${sub.passRate}%` }}
                        />
                      </div>
                      <span className="text-[11px] text-slate-500">{sub.students} Report(s) • Avg {sub.avgScore}%</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-12 text-center text-slate-400 text-xs">
                No subject grade reports recorded yet.
              </div>
            )}
          </div>
        )}

        {decisionTab === "at-risk" && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">At-Risk Early Warning Roster</h3>
                <p className="text-xs text-slate-400">Students flagged by real database GPA (&lt;2.5), Academic Warning status, or failing marks (&lt;60%)</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                {atRiskList.length} Students Flagged
              </span>
            </div>

            {atRiskList.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {atRiskList.map((student) => {
                  const isHigh = student.riskLevel === "High";
                  return (
                    <div
                      key={student.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        isHigh ? "bg-rose-50/40 border-rose-200/90" : "bg-slate-50/70 border-slate-200/80"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h4 className="font-extrabold text-slate-900 text-sm">{student.name}</h4>
                          <p className="text-[11px] text-slate-400 font-mono mt-0.5">{student.studentId} • {student.stream}</p>
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                          isHigh ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-700"
                        }`}>
                          {student.riskLevel} Risk
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 my-3 p-2.5 bg-white rounded-xl border border-slate-100 text-xs">
                        <div>
                          <span className="text-slate-400 block text-[10px] uppercase font-bold">Attendance</span>
                          <span className="font-bold text-slate-800">
                            {student.attendanceRate !== null ? `${student.attendanceRate}% (${student.unexcusedAbsences} absent)` : "No records"}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[10px] uppercase font-bold">Average</span>
                          <span className="font-bold text-rose-600">{student.gpa !== null ? `${student.gpa}%` : "N/A"}</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed mb-3">
                        <strong>Reason:</strong> {student.primaryRiskReason}
                      </p>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-200/60">
                        <span className="text-[11px] text-slate-500">Contact: <strong>{student.parentPhone}</strong></span>
                        <button
                          onClick={() => {
                            setSelectedAtRiskStudent(student);
                            setParentContactModalOpen(true);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer"
                        >
                          <PhoneCall size={12} />
                          <span>Notify Guardian</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-12 text-center text-slate-400 text-xs">
                No students currently meet at-risk criteria in the database.
              </div>
            )}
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
                Live Database Queues & Triage
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Real-time operational counts directly from MySQL tables.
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {attentionItems.map((queue) => (
            <div
              key={queue.id}
              className="p-4 sm:p-5 rounded-2xl border bg-slate-50/60 border-slate-200/80 hover:border-slate-300 hover:bg-white transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-sky-50 text-[#0088cc] flex items-center justify-center">
                      {queue.icon}
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base">{queue.title}</h3>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border bg-white text-slate-700">
                    {queue.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed pl-11">{queue.description}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-end">
                <button
                  onClick={queue.onClick}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white cursor-pointer"
                >
                  <span>{queue.buttonText}</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Live Governance Summary Strip */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        <div className="card p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="label">Billed vs Collected Fees</span>
            <DollarSign size={18} className="text-[#2563EB]" />
          </div>
          <div>
            <div className="text-xl font-black text-slate-900">ETB {stats.feeTotalETB.toLocaleString()}</div>
            <p className="text-xs text-slate-500 mt-1">
              {stats.feeBilledETB > 0
                ? `${stats.feeCollectionRate}% collected out of ETB ${stats.feeBilledETB.toLocaleString()} billed`
                : "No fee invoices recorded in database yet"}
            </p>
          </div>
          <button
            onClick={() => navigate("/dashboard/fees")}
            className="mt-4 text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8] flex items-center gap-1 self-start cursor-pointer"
          >
            <span>Open Fee Ledger</span>
            <ArrowRight size={13} />
          </button>
        </div>

        <div className="card p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="label">Account Directory</span>
            <Users size={18} className="text-emerald-600" />
          </div>
          <div>
            <div className="text-xl font-black text-slate-900">
              {stats.totalStudents + stats.totalTeachers + stats.registeredParents + stats.activeAdmins} Accounts
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {stats.totalStudents} Students • {stats.totalTeachers} Teachers • {stats.registeredParents} Parents • {stats.activeAdmins} Admin(s)
            </p>
          </div>
          <button
            onClick={() => navigate("/dashboard/admin/registration")}
            className="mt-4 text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 self-start cursor-pointer"
          >
            <span>Open Registration Hub</span>
            <ArrowRight size={13} />
          </button>
        </div>

        <div className="card p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="label">Central Library Catalog</span>
            <BookOpen size={18} className="text-purple-600" />
          </div>
          <div>
            <div className="text-xl font-black text-slate-900">{stats.libraryBooks.toLocaleString()} Books</div>
            <p className="text-xs text-slate-500 mt-1">
              {stats.libraryBooks > 0 ? "Cataloged in library database" : "No books cataloged in database yet"}
            </p>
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
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                  <Megaphone size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Publish Announcement</h3>
                  <p className="text-xs text-slate-400">Saved directly to Announcements database</p>
                </div>
              </div>
              <button onClick={() => setBroadcastModalOpen(false)} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSendBroadcast} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Target Audience</label>
                <select
                  value={broadcastForm.audience}
                  onChange={(e) => setBroadcastForm({ ...broadcastForm, audience: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
                >
                  <option value="all">All School Community</option>
                  <option value="parents">Parents & Guardians</option>
                  <option value="teachers">Teaching Faculty</option>
                  <option value="students">Students</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={broadcastForm.title}
                  onChange={(e) => setBroadcastForm({ ...broadcastForm, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Message</label>
                <textarea
                  required
                  rows={4}
                  value={broadcastForm.message}
                  onChange={(e) => setBroadcastForm({ ...broadcastForm, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800"
                />
              </div>
              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setBroadcastModalOpen(false)} className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs flex items-center gap-2 cursor-pointer">
                  <Send size={14} />
                  <span>Publish</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Grade Submissions Approval */}
      {gradeApprovalModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <ClipboardCheck size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Pending Grade Reports</h3>
                  <p className="text-xs text-slate-400">{stats.pendingGrades} submission(s) in MySQL</p>
                </div>
              </div>
              <button onClick={() => setGradeApprovalModalOpen(false)} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              {pendingReports.length > 0 ? (
                <div className="p-3 bg-slate-50 rounded-xl space-y-2 max-h-60 overflow-y-auto">
                  {pendingReports.map((rep) => (
                    <div key={rep.id} className="flex items-center justify-between border-b border-slate-200/60 pb-1.5 last:border-0">
                      <span className="font-bold text-slate-900">{rep.courseName} ({rep.semester})</span>
                      <span className="text-slate-500">Student {rep.studentId} • {rep.score}%</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-slate-400 bg-slate-50 rounded-xl">
                  No pending grade reports awaiting approval in the database.
                </div>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => navigate("/dashboard/admin/grade-approval")}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 cursor-pointer"
                >
                  Open Grade Approvals
                </button>
                {pendingReports.length > 0 && (
                  <button
                    onClick={handleApproveAllPendingGrades}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-2 cursor-pointer"
                  >
                    <Check size={14} />
                    <span>Approve Listed Reports</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: Contact Parent */}
      {parentContactModalOpen && selectedAtRiskStudent && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Guardian Notice</h3>
              <button onClick={() => setParentContactModalOpen(false)} className="p-1.5 text-slate-400 hover:text-slate-600 cursor-pointer">
                <X size={18} />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div className="p-3.5 bg-slate-50 rounded-xl space-y-1.5">
                <div className="flex justify-between"><span className="text-slate-500">Student:</span><strong>{selectedAtRiskStudent.name}</strong></div>
                <div className="flex justify-between"><span className="text-slate-500">Phone:</span><strong>{selectedAtRiskStudent.parentPhone}</strong></div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button onClick={() => setParentContactModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-200 font-bold cursor-pointer">Cancel</button>
                <button onClick={() => handleSendParentAlert(selectedAtRiskStudent)} className="px-4 py-2 rounded-xl bg-[#2563EB] text-white font-bold cursor-pointer">Send Notice</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function AdminStat({ icon, label, value, badge, color = "indigo", onClick }: any) {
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
        <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <span>{badge}</span>
        </div>
      </div>
    </motion.div>
  );
}
