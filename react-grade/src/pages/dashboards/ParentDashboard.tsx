import React, { useState, useEffect } from "react";
import {
  Activity,
  FileText,
  ChevronRight,
  Calendar,
  CreditCard,
  ShieldCheck,
  Heart,
  CheckCircle2,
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
  const [children, setChildren] = useState<any[]>([]);
  const [selectedChildIndex, setSelectedChildIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      fetch(`/api/analytics/parent-stats/${user.id}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && Array.isArray(data.children)) {
            setChildren(data.children);
          }
        })
        .catch((err) => console.error("Error loading parent dashboard data:", err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  const activeChild = children[selectedChildIndex] || null;
  const childResults = activeChild?.gradeReports || [];
  const childFees = activeChild?.fees || { totalBilled: 0, totalPaid: 0, outstandingBalance: 0, lastReceipt: null };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8 max-w-7xl mx-auto font-sans"
    >
      {/* Hero Banner */}
      <motion.div
        variants={item}
        className="rounded-3xl bg-[#0088cc] p-6 sm:p-8 text-white shadow-sm relative overflow-hidden"
      >
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
            Welcome back!
          </h1>
          <p className="text-blue-100 text-sm sm:text-base font-normal mt-2">
            {children.length > 0
              ? `Monitoring ${children.length} linked student account(s) in your family portal.`
              : "No linked student accounts found yet."}
          </p>
        </div>
      </motion.div>

      {/* Header & Child Switcher */}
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
        </div>

        <div className="flex items-center gap-1.5 p-1.5 bg-[var(--bg-subtle)] border border-[var(--border)] rounded-2xl self-start md:self-auto flex-wrap">
          {children.map((child, idx) => (
            <button
              key={child.studentId || child.userId}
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
          ))}
        </div>
      </div>

      {loading ? (
        <div className="page-card p-10 text-center text-slate-400 text-sm">Loading linked student records...</div>
      ) : !activeChild ? (
        <div className="page-card p-10 text-center text-slate-500 text-sm">
          No students are currently linked to this parent account in the database.
        </div>
      ) : (
        <>
          {/* Linked Student Card & Quick Vitals */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div
              variants={item}
              className="lg:col-span-2 card p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 justify-between"
            >
              <div className="flex items-center gap-5 text-center sm:text-left">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-600 to-blue-600 flex items-center justify-center text-white text-2xl font-black shrink-0">
                  {activeChild.displayName?.split(" ").map((n: string) => n[0]).join("") || "ST"}
                </div>
                <div>
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1.5">
                    <span className="badge badge-success">{activeChild.academicStanding || "Enrolled"}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs font-bold text-slate-500">
                      {activeChild.year || "Grade Unassigned"}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">{activeChild.displayName}</h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Student ID: <span className="font-mono font-bold text-slate-700">{activeChild.studentId}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch gap-2.5 w-full sm:w-auto">
                <button onClick={() => navigate("/dashboard/reports")} className="btn btn-secondary text-xs flex items-center justify-center gap-2">
                  <FileText size={15} className="text-indigo-600" />
                  <span>Full Transcript</span>
                </button>
                <button onClick={() => navigate("/dashboard/schedule")} className="btn btn-primary text-xs flex items-center justify-center gap-2">
                  <Calendar size={15} />
                  <span>Class Timetable</span>
                </button>
              </div>
            </motion.div>

            {/* 4 Real Quick Vitals */}
            <motion.div variants={item} className="grid grid-cols-2 gap-4">
              <ParentVital
                label="Cumulative Average"
                value={activeChild.averageScore !== null ? `${activeChild.averageScore}%` : "No Grades"}
                sub={`${childResults.length} Course(s)`}
                icon={<Activity size={20} />}
                color="indigo"
              />
              <ParentVital
                label="Academic Standing"
                value={activeChild.academicStanding || "Active"}
                sub={activeChild.gpa ? `GPA ${activeChild.gpa}` : "In Progress"}
                icon={<ShieldCheck size={20} />}
                color="green"
              />
              <ParentVital
                label="Attendance Standing"
                value={activeChild.attendanceRate !== null ? `${activeChild.attendanceRate}%` : "0 Records"}
                sub={activeChild.totalAttendanceDays > 0 ? `${activeChild.presentDays} of ${activeChild.totalAttendanceDays} days` : "No attendance logs"}
                icon={<Heart size={20} />}
                color="green"
              />
              <ParentVital
                label="Fee Balance"
                value={`ETB ${childFees.outstandingBalance.toLocaleString()}`}
                sub={childFees.totalBilled === 0 ? "No invoices" : childFees.outstandingBalance === 0 ? "Cleared" : "Balance Due"}
                icon={<CreditCard size={20} />}
                color={childFees.outstandingBalance > 0 ? "amber" : "green"}
              />
            </motion.div>
          </div>

          {/* Results & Fee Ledger Grid */}
          <div className="grid grid-cols-12 gap-6 sm:gap-8 items-start">
            <motion.div variants={item} className="col-span-12 lg:col-span-7 card p-6 sm:p-7">
              <div className="flex justify-between items-center pb-4 mb-4 border-b border-[var(--border)]">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Verified Term Assessment Results</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Published grade reports for {activeChild.displayName}</p>
                </div>
                <button onClick={() => navigate("/dashboard/parent/grades")} className="btn btn-secondary !py-1.5 !px-3 !text-xs">
                  All Grades →
                </button>
              </div>

              {childResults.length > 0 ? (
                <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Course Subject</th>
                        <th>Semester</th>
                        <th>Score</th>
                        <th className="text-right">Grade</th>
                      </tr>
                    </thead>
                    <tbody>
                      {childResults.map((r: any, idx: number) => (
                        <tr key={r.id || idx}>
                          <td className="font-bold text-slate-900">
                            {r.courseName}
                            <span className="text-slate-400 font-normal block text-[11px]">{r.courseCode || "SUBJ"}</span>
                          </td>
                          <td className="text-slate-600 font-medium">{r.semester}</td>
                          <td className="font-black text-indigo-600">{r.score}%</td>
                          <td className="text-right">
                            <span className="badge badge-success">{r.grade}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-12 text-center text-slate-400 text-xs">
                  No approved grade reports published for {activeChild.displayName} in the database yet.
                </div>
              )}
            </motion.div>

            <motion.div variants={item} className="col-span-12 lg:col-span-5 card p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--border)]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <CreditCard size={18} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Bursary & Fee Ledger</h3>
                      <p className="text-xs text-slate-500">Live fee records from MySQL</p>
                    </div>
                  </div>
                  <span className={cn("badge", childFees.outstandingBalance > 0 ? "badge-warning" : "badge-success")}>
                    {childFees.totalBilled === 0 ? "No Fees Billed" : childFees.outstandingBalance === 0 ? "Cleared" : "Pending"}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] space-y-2 mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Outstanding Balance</span>
                  <div className="text-3xl font-black text-slate-900">
                    {childFees.outstandingBalance.toLocaleString()} <span className="text-sm font-bold text-slate-500">ETB</span>
                  </div>
                  <p className="text-xs text-slate-600 flex items-center gap-1.5 pt-1">
                    <CheckCircle2 size={14} className="text-emerald-600" />
                    <span>Total Billed: ETB {childFees.totalBilled.toLocaleString()} • Paid: ETB {childFees.totalPaid.toLocaleString()}</span>
                  </p>
                </div>

                <div className="space-y-2 text-xs text-slate-600">
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span>Latest Receipt:</span>
                    <span className="font-mono font-bold text-slate-800">{childFees.lastReceipt || "None recorded"}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[var(--border)] mt-4">
                <button onClick={() => navigate("/dashboard/fees")} className="btn btn-primary w-full justify-center text-xs">
                  <Download size={14} />
                  <span>Open Fee Management</span>
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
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
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 leading-snug">{label}</p>
        <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center shrink-0 -mt-1 -mr-1", iconBg)}>
          {React.cloneElement(icon, { size: 18, strokeWidth: 2.2 })}
        </div>
      </div>
      <div className="mt-3">
        <p className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">{value}</p>
        <div className="mt-1 text-xs font-semibold text-slate-500 truncate">{sub}</div>
      </div>
    </div>
  );
}
