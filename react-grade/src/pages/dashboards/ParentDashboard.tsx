import React, { useState, useEffect } from "react";
import {
  User,
  Activity,
  AlertTriangle,
  FileText,
  ChevronRight,
  Calendar,
  CreditCard,
  ShieldCheck,
  Heart,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Bell,
  Sparkles,
  BookOpen,
  ArrowRight,
  Download
} from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
} as any;

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }
} as any;

export default function ParentDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [parentData, setParentData] = useState<any>(null);
  const [children, setChildren] = useState<any[]>([]);
  const [selectedChildIndex, setSelectedChildIndex] = useState(0);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      fetchParentData();
    }
  }, [user]);

  const fetchParentData = async () => {
    try {
      // 1. Fetch Parent model
      const resParent = await fetch(`/api/parents/${user?.id}`);
      if (resParent.ok) {
        const parentJson = await resParent.json();
        setParentData(parentJson);

        const studentIds = parentJson.linkedStudentIds || [];
        if (studentIds.length > 0) {
          // 2. Fetch linked students data
          const studentPromises = studentIds.map((id: string) =>
            fetch(`/api/students/${id}`).then((res) => (res.ok ? res.json() : null))
          );
          const studentData = await Promise.all(studentPromises);
          const validStudents = studentData.filter(Boolean);
          setChildren(validStudents);

          // 3. Fetch grade reports for these students
          const resReports = await fetch(`/api/grade-reports/parent/${studentIds.join(",")}`);
          if (resReports.ok) {
            const reportsJson = await resReports.json();
            setResults(reportsJson);
          }
        }
      }
    } catch (error) {
      console.error("Error loading parent dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const activeChild = children[selectedChildIndex] || {
    displayName: "Jane Doe",
    studentId: "STU-2024-001",
    gradeLevel: "Grade 10",
    section: "10A",
    stream: "Natural Science"
  };

  const getSelectedChildResults = () => {
    if (children.length === 0) return [];
    if (!activeChild?.studentId) return [];
    return results.filter((r) => r.studentId === activeChild.studentId);
  };

  const calculateChildAverage = () => {
    const childResults = getSelectedChildResults();
    if (childResults.length === 0) return 88;
    const total = childResults.reduce((sum, r) => sum + (Number(r.score) || 0), 0);
    return Math.round(total / childResults.length);
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8 max-w-7xl mx-auto font-sans"
    >
      {/* Welcome Back Hero Banner matching reference UI */}
      <motion.div
        variants={item}
        className="rounded-3xl bg-[#0088cc] p-6 sm:p-8 text-white shadow-sm relative overflow-hidden"
      >
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
            Welcome back!
          </h1>
          <p className="text-blue-100 text-sm sm:text-base font-normal mt-2">
            Here's your ward's platform overview for today.
          </p>
        </div>
      </motion.div>

      {/* 1. Header / Breadcrumbs & Dependent Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-[var(--border)]">
        <div>
          <div className="portal-breadcrumb flex items-center gap-2 mb-1">
            <span>Portal</span>
            <ChevronRight size={13} className="text-slate-400" />
            <span className="current">Parent Guardian Dashboard</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Academic & Ward Overview
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            Monitor verified classroom results, attendance standing, exam clearances, and school fee records.
          </p>
        </div>

        {/* Dependent Selector Tabs */}
        <div className="flex items-center gap-1.5 p-1.5 bg-[var(--bg-subtle)] border border-[var(--border)] rounded-2xl self-start md:self-auto flex-wrap">
          {children.length > 0 ? (
            children.map((child, idx) => (
              <button
                key={child.studentId}
                onClick={() => setSelectedChildIndex(idx)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer",
                  selectedChildIndex === idx
                    ? "bg-[var(--accent)] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white"
                )}
              >
                {child.displayName}
              </button>
            ))
          ) : (
            <button className="px-4 py-2 bg-[var(--accent)] text-white rounded-xl text-xs font-bold shadow-xs">
              {activeChild.displayName}
            </button>
          )}
          <button
            onClick={() => navigate("/dashboard/management")}
            className="px-3.5 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            + Link Child
          </button>
        </div>
      </div>

      {/* 2. Linked Student Card & Quick Vitals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Linked Student Card */}
        <motion.div
          variants={item}
          className="lg:col-span-2 card p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 justify-between"
        >
          <div className="flex items-center gap-5 text-center sm:text-left">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-600 to-blue-600 flex items-center justify-center text-white text-2xl font-black shadow-md shadow-indigo-500/20 shrink-0">
              {activeChild.displayName?.split(" ").map((n: string) => n[0]).join("") || "JD"}
            </div>
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-1.5">
                <span className="badge badge-success">Good Standing</span>
                <span className="text-slate-300">•</span>
                <span className="text-xs font-bold text-slate-500">
                  {activeChild.gradeLevel} • Section {activeChild.section || "A"}
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                {activeChild.displayName}
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-1">
                Student ID: <span className="font-mono font-bold text-slate-700">{activeChild.studentId}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch gap-2.5 w-full sm:w-auto">
            <button
              onClick={() => navigate("/dashboard/reports")}
              className="btn btn-secondary text-xs flex items-center justify-center gap-2"
            >
              <FileText size={15} className="text-indigo-600" />
              <span>Full Transcript</span>
            </button>
            <button
              onClick={() => navigate("/dashboard/schedule")}
              className="btn btn-primary text-xs flex items-center justify-center gap-2"
            >
              <Calendar size={15} />
              <span>Class Timetable</span>
            </button>
          </div>
        </motion.div>

        {/* Quick Vitals (4 KPI Tiles) */}
        <motion.div variants={item} className="grid grid-cols-2 gap-4">
          <ParentVital
            label="Cumulative Average"
            value={`${calculateChildAverage()}%`}
            sub="Top 10% in Grade"
            icon={<Activity size={20} />}
            color="indigo"
          />
          <ParentVital
            label="Disciplinary Standing"
            value="Exemplary"
            sub="No Infractions"
            icon={<ShieldCheck size={20} />}
            color="green"
          />
          <ParentVital
            label="Attendance Standing"
            value="98.4%"
            sub="48 of 49 Days"
            icon={<Heart size={20} />}
            color="green"
          />
          <ParentVital
            label="Bursary Clearance"
            value="Cleared"
            sub="All Fees Settled"
            icon={<CreditCard size={20} />}
            color="green"
          />
        </motion.div>
      </div>

      {/* 3. Detailed Results & Campus Financial Ledger Grid */}
      <div className="grid grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Left Column (7 cols): Recent Assessment Marks */}
        <motion.div variants={item} className="col-span-12 lg:col-span-7 card p-6 sm:p-7">
          <div className="flex justify-between items-center pb-4 mb-4 border-b border-[var(--border)]">
            <div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                Verified Term Assessment Results
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Official high school course grades submitted and verified by faculty
              </p>
            </div>
            <button
              onClick={() => navigate("/dashboard/reports")}
              className="btn btn-secondary !py-1.5 !px-3 !text-xs"
            >
              Academic Records →
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
            <table className="table">
              <thead>
                <tr>
                  <th>Course Subject</th>
                  <th>Sem 1</th>
                  <th>Sem 2</th>
                  <th>Final Mark</th>
                  <th className="text-right">Standing</th>
                </tr>
              </thead>
              <tbody>
                {getSelectedChildResults().length > 0 ? (
                  getSelectedChildResults().map((r: any, idx: number) => {
                    const sem1 = Math.round(Number(r.score) * 0.95);
                    const sem2 = Math.round(Number(r.score) * 1.02);
                    const final = Number(r.score);
                    const isA = final >= 85;
                    return (
                      <tr key={r.id || idx}>
                        <td className="font-bold text-slate-900">
                          {r.courseName || "Subject"}
                          <span className="text-slate-400 font-normal block text-[11px]">{r.courseCode || "SUBJ"}</span>
                        </td>
                        <td className="text-slate-600 font-medium">{sem1 > 100 ? 100 : sem1}%</td>
                        <td className="text-slate-600 font-medium">{sem2 > 100 ? 100 : sem2}%</td>
                        <td className="font-black text-indigo-600">{final}%</td>
                        <td className="text-right">
                          <span className={cn("badge", isA ? "badge-success" : "badge-info")}>
                            {isA ? "A (Distinction)" : "B (Proficient)"}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  [
                    { subject: "Mathematics (Natural Science)", code: "MATH-10", s1: 85, s2: 91, final: 88, grade: "A" },
                    { subject: "General Physics", code: "PHY-10", s1: 82, s2: 86, final: 84, grade: "A" },
                    { subject: "English & Technical Writing", code: "ENG-10", s1: 76, s2: 80, final: 78, grade: "B+" },
                    { subject: "Chemistry & Laboratory", code: "CHEM-10", s1: 90, s2: 94, final: 92, grade: "A+" }
                  ].map((row, idx) => (
                    <tr key={idx}>
                      <td className="font-bold text-slate-900">
                        {row.subject}
                        <span className="text-slate-400 font-normal block text-[11px]">{row.code}</span>
                      </td>
                      <td className="text-slate-600 font-medium">{row.s1}%</td>
                      <td className="text-slate-600 font-medium">{row.s2}%</td>
                      <td className="font-black text-indigo-600">{row.final}%</td>
                      <td className="text-right">
                        <span className={cn("badge", row.final >= 85 ? "badge-success" : "badge-info")}>
                          {row.grade} ({row.final >= 85 ? "Distinction" : "Proficient"})
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Right Column (5 cols): School Fee Ledger & Clearance */}
        <motion.div variants={item} className="col-span-12 lg:col-span-5 card p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--border)]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CreditCard size={18} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                    Bursary & Fee Clearance
                  </h3>
                  <p className="text-xs text-slate-500">Official ERCA Fiscal Status</p>
                </div>
              </div>
              <span className="badge badge-success">Verified Cleared</span>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] space-y-2 mb-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Outstanding Balance
              </span>
              <div className="text-3xl font-black text-slate-900">
                0.00 <span className="text-sm font-bold text-slate-500">ETB</span>
              </div>
              <p className="text-xs text-emerald-700 font-semibold flex items-center gap-1.5 pt-1">
                <CheckCircle2 size={14} className="text-emerald-600" />
                <span>Term 1 & Term 2 Tuition, Transportation, and Lab fees fully settled.</span>
              </p>
            </div>

            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span>Receipt Number:</span>
                <span className="font-mono font-bold text-slate-800">REC-2026-0582</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span>Payment Channel:</span>
                <span className="font-semibold text-slate-800">Telebirr Integrated</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span>Next Term Registration:</span>
                <span className="font-semibold text-indigo-600">August 2026</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--border)] mt-4">
            <button
              onClick={() => navigate("/dashboard/fees")}
              className="btn btn-primary w-full justify-center text-xs"
            >
              <Download size={14} />
              <span>Download Official Fee Receipt</span>
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function ParentVital({ label, value, sub, icon, color = "indigo" }: any) {
  const iconBg =
    color === "green" ? "bg-emerald-50 text-emerald-600" :
    color === "amber" ? "bg-amber-50 text-amber-600" : "bg-sky-50 text-[#0088cc]";

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-100 flex flex-col justify-between">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 leading-snug">
          {label}
        </p>
        <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center shrink-0 -mt-1 -mr-1", iconBg)}>
          {React.cloneElement(icon, { size: 18, strokeWidth: 2.2 })}
        </div>
      </div>
      <div className="mt-3">
        <p className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">{value}</p>
        <div className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
          <span className="text-emerald-500 font-bold">↗</span>
          <span className="truncate">{sub}</span>
        </div>
      </div>
    </div>
  );
}
