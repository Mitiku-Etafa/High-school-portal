import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Upload, CheckCircle, UserPlus, Database, Search, FileText, ChevronRight, Settings, UserCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { useNavigate } from "react-router-dom";

export default function Management() {
  const { role } = useAuth();
  const [activeTab, setActiveTab] = useState(role === "admin" ? "approvals" : "upload");
  const navigate = useNavigate();

  const tabs = [
    ...(role === "admin" ? [
      { id: "approvals", name: "Approvals", icon: CheckCircle },
      { id: "users", name: "User Directory", icon: UserPlus },
      { id: "system", name: "System Config", icon: Database },
    ] : []),
    ...(role === "teacher" || role === "admin" ? [
      { id: "upload", name: "Bulk Upload", icon: Upload },
      { id: "assignments", name: "Assignments", icon: FileText },
    ] : [])
  ];

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1">
            <span>Administration</span>
            <span>•</span>
            <span className="text-[#0088cc]">School Operations</span>
          </div>
          <h1 className="page-title">School Management</h1>
          <p className="page-subtitle">
            Administrative control center for grade publishing approvals, file imports, and live user records.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/dashboard/admin/advisor-assignment")}
            className="btn-primary"
          >
            <UserCheck size={16} />
            <span>Assign Advisor</span>
          </button>
          <button
            aria-label="System Settings"
            title="System Settings"
            onClick={() => navigate("/dashboard/admin/settings")}
            className="btn-secondary"
          >
            <Settings size={16} />
            <span>Settings</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-1.5 p-1 bg-slate-100/80 rounded-xl w-fit border border-slate-200/60">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-xs tracking-tight transition-all cursor-pointer",
                isActive ? "bg-[#0088cc] text-white shadow-xs" : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
              )}
            >
              <tab.icon size={15} />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      <div className="min-h-[420px]">
        <AnimatePresence mode="wait">
          {activeTab === "approvals" && <ApprovalsTab key="approvals" />}
          {activeTab === "upload" && <UploadTab key="upload" />}
          {activeTab === "users" && <UsersTab key="users" />}
          {activeTab === "system" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-card text-center py-16 text-slate-400">
              <Database size={36} className="mx-auto mb-3 text-slate-300" />
              <p className="text-sm font-semibold">Database Pipeline Operational</p>
              <p className="text-xs text-slate-400 mt-1">Connected to live Clever Cloud MySQL database.</p>
            </motion.div>
          )}
          {activeTab === "assignments" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="page-card text-center py-16 text-slate-400">
              <FileText size={36} className="mx-auto mb-3 text-slate-300" />
              <p className="text-sm font-semibold">Course Assignments Desk</p>
              <p className="text-xs text-slate-400 mt-1">Manage teacher allocations from Teacher Assignment Hub.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ApprovalsTab() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [pendingReports, setPendingReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPending = () => {
    setLoading(true);
    fetch("/api/grade-reports/pending")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setPendingReports(Array.isArray(data) ? data : []))
      .catch(() => setPendingReports([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadPending();
  }, []);

  const handleApprove = async (id: number) => {
    await fetch(`/api/grade-reports/${id}/approve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        adminId: user?.id || "admin-1",
        visibleToStudent: true,
        visibleToParent: true
      })
    });
    loadPending();
  };

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">
      <div className="flex justify-between items-center px-1">
        <div>
          <h4 className="text-sm font-bold text-slate-800">Pending Result Submissions</h4>
          <p className="text-xs text-slate-400">Live grade reports in MySQL awaiting publishing approval</p>
        </div>
        <span className="text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full uppercase tracking-wider">
          {pendingReports.length} Awaiting Review
        </span>
      </div>

      {loading ? (
        <div className="page-card py-12 text-center text-xs text-slate-400">Loading pending submissions...</div>
      ) : pendingReports.length > 0 ? (
        <div className="space-y-3">
          {pendingReports.map((item) => (
            <div key={item.id} className="page-card flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:border-[#0088cc]/40 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-50 text-[#0088cc] border border-sky-100 flex items-center justify-center font-black text-sm">
                  {item.grade || item.score}
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#0088cc] bg-sky-50 px-2 py-0.5 rounded-md border border-sky-100">
                      {item.semester} • {item.academicYear}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400">Score: {item.score}%</span>
                  </div>
                  <h5 className="text-base font-bold text-slate-900">{item.courseName}</h5>
                  <p className="text-xs text-slate-500 font-medium">
                    Student: {item.studentId} • Teacher: {item.teacherId}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigate("/dashboard/admin/grade-approval")}
                  className="btn-secondary text-xs py-2 px-3.5"
                >
                  Review Queue
                </button>
                <button
                  onClick={() => handleApprove(item.id)}
                  className="btn-primary text-xs py-2 px-4"
                >
                  Approve & Publish
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="page-card py-14 text-center text-xs text-slate-400">
          All grade submissions are verified. Zero pending reports in the database.
        </div>
      )}
    </motion.div>
  );
}

function UploadTab() {
  const [dragActive, setDragActive] = useState(false);

  return (
    <motion.div initial={{ opacity: 0, scale: 0.99 }} animate={{ opacity: 1, scale: 1 }} className="page-card max-w-2xl mx-auto py-12 px-8 text-center">
      <div
        className={cn(
          "border-2 border-dashed rounded-2xl p-10 text-center transition-all flex flex-col items-center",
          dragActive ? "border-[#0088cc] bg-sky-50/50" : "border-slate-200 bg-slate-50/50 hover:bg-slate-50"
        )}
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => { e.preventDefault(); setDragActive(false); }}
      >
        <div className="w-14 h-14 bg-sky-50 text-[#0088cc] border border-sky-100 rounded-2xl flex items-center justify-center mb-4">
          <Upload size={26} />
        </div>
        <h4 className="text-xl font-bold text-slate-900 mb-2">Bulk Grade Sheet Upload</h4>
        <p className="text-slate-500 max-w-md mb-6 text-xs font-normal leading-relaxed">
          Upload .CSV or .XLSX containing StudentID, SubjectCode, Grade, and Scores.
        </p>
        <input type="file" id="bulk-upload" className="hidden" />
        <label htmlFor="bulk-upload" className="btn-primary cursor-pointer px-6 py-2.5">
          Select Spreadsheet File
        </label>
      </div>
    </motion.div>
  );
}

function UsersTab() {
  const navigate = useNavigate();
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    Promise.all([
      fetch("/api/students").then((r) => (r.ok ? r.json() : [])).catch(() => []),
      fetch("/api/auth/teachers", {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      }).then((r) => (r.ok ? r.json() : { teachers: [] })).catch(() => ({ teachers: [] }))
    ])
      .then(([studentsRes, teachersRes]) => {
        const studentList = (Array.isArray(studentsRes) ? studentsRes : []).map((s: any) => ({
          id: s.studentId || s.userId,
          name: s.displayName || s.email,
          email: s.email,
          roleBadge: "Student",
          sub: `Student ID: ${s.studentId}`
        }));
        const teacherList = (Array.isArray(teachersRes?.teachers) ? teachersRes.teachers : []).map((t: any) => ({
          id: t.userId,
          name: t.displayName || t.email,
          email: t.email,
          roleBadge: "Teacher",
          sub: t.isApproved ? "Approved Faculty" : "Pending Approval"
        }));
        setUsers([...studentList, ...teacherList]);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase()) ||
      u.id?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="page-card !p-3 flex gap-3">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search real students or faculty by name, email, or ID..."
            className="w-full bg-slate-50 border border-slate-200/80 rounded-xl pl-10 pr-4 py-2 text-xs font-medium focus:ring-2 focus:ring-[#0088cc]/20 focus:border-[#0088cc] focus:bg-white transition-all outline-none"
          />
        </div>
      </div>

      {loading ? (
        <div className="page-card py-12 text-center text-xs text-slate-400">Loading directory from MySQL...</div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((u) => (
            <div key={`${u.roleBadge}-${u.id}`} className="page-card group hover:border-[#0088cc]/40 transition-all flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-600 text-sm group-hover:bg-sky-50 group-hover:text-[#0088cc]">
                    {u.name.slice(0, 2).toUpperCase()}
                  </div>
                  <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-wider bg-sky-50 text-[#0088cc] border border-sky-100">
                    {u.roleBadge}
                  </span>
                </div>
                <h5 className="text-sm font-bold text-slate-900 mb-0.5">{u.name}</h5>
                <p className="text-xs text-slate-400 font-medium mb-4">{u.email}</p>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400">{u.sub}</span>
                <button
                  onClick={() => navigate("/dashboard/users")}
                  className="text-[11px] font-bold text-[#0088cc] hover:underline flex items-center gap-0.5 cursor-pointer"
                >
                  Manage <ChevronRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="page-card py-12 text-center text-xs text-slate-400">No matching users found in database.</div>
      )}
    </motion.div>
  );
}
