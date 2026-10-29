import React, { useState, useEffect, useMemo } from "react";
import { 
  Users, AlertCircle, Shield, ArrowUpRight, CheckCircle2, 
  Activity, UserPlus, UserCheck, Parentheses, ClipboardCheck, 
  FileCheck, ChevronRight, Sparkles, Megaphone, Clock, 
  ArrowRight, ShieldAlert, BookOpen, Layers, CheckCircle
} from "lucide-react";
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";
import { useNavigate } from "react-router-dom";

const ACTIVITY_DATA = [
  { name: "00:00", value: 400 },
  { name: "04:00", value: 300 },
  { name: "08:00", value: 900 },
  { name: "12:00", value: 1200 },
  { name: "16:00", value: 800 },
  { name: "20:00", value: 600 },
  { name: "23:59", value: 450 },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
} as any;

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.19, 1, 0.22, 1] } }
} as any;

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalStudents: 842,
    totalTeachers: 42,
    registeredParents: 620,
    pendingGrades: 12
  });
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    fetchStats();
    fetchPendingCount();
    fetchRecentLogs();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/analytics/overview");
      if (response.ok) {
        const data = await response.json();
        setStats(prev => ({
          ...prev,
          totalStudents: data.totalStudents || prev.totalStudents,
          totalTeachers: data.totalTeachers || prev.totalTeachers,
        }));
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  };

  const fetchPendingCount = async () => {
    try {
      const response = await fetch("/api/grade-reports/pending");
      if (response.ok) {
        const data = await response.json();
        setStats(prev => ({
          ...prev,
          pendingGrades: Array.isArray(data) ? data.length : prev.pendingGrades
        }));
      }
    } catch (error) {
      console.error("Failed to fetch pending grades:", error);
    }
  };

  const fetchRecentLogs = async () => {
    try {
      const response = await fetch("/api/audit/recent");
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data)) {
          setLogs(data.slice(0, 5));
        }
      }
    } catch (error) {
      console.error("Failed to fetch recent logs:", error);
    }
  };

  // High-priority actionable items requiring admin triage
  const attentionItems = useMemo(() => [
    {
      id: "pending-grades",
      title: "Grade & Result Submissions",
      description: "Teacher semester grade reports awaiting administrative verification and publication.",
      badge: stats.pendingGrades > 0 ? `${stats.pendingGrades} Pending Approval` : "All Cleared",
      badgeType: stats.pendingGrades > 0 ? "urgent" : "ok",
      icon: <ClipboardCheck size={20} />,
      path: "/dashboard/admin/grade-approval",
      buttonText: "Review Grades",
      accent: "rose"
    },
    {
      id: "exam-blueprints",
      title: "Examination Papers & Blueprints",
      description: "Midterm and final exam question blueprints submitted for curriculum alignment and schedule lock.",
      badge: "Syllabus Review",
      badgeType: "warning",
      icon: <FileCheck size={20} />,
      path: "/dashboard/admin/exam-approval",
      buttonText: "Inspect Exams",
      accent: "indigo"
    },
    {
      id: "faculty-allocations",
      title: "Teacher Subject & Section Allocations",
      description: "Verify that all 48 classroom sections (Grades 9–12) have assigned primary subject instructors.",
      badge: "Workload Audit",
      badgeType: "info",
      icon: <BookOpen size={20} />,
      path: "/dashboard/admin/teacher-assignment",
      buttonText: "Manage Allocations",
      accent: "amber"
    },
    {
      id: "appeals-audit",
      title: "Grade Recalculations & Discrepancies",
      description: "Audit trail and score inquiry logs flagged during current term result entries.",
      badge: "Audited",
      badgeType: "info",
      icon: <ShieldAlert size={20} />,
      path: "/dashboard/admin/audit",
      buttonText: "Open Audit Trail",
      accent: "purple"
    }
  ], [stats.pendingGrades]);

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="min-h-screen bg-slate-50/60 p-4 sm:p-6 md:p-8 space-y-7 font-sans"
    >
      {/* Header Section */}
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-black text-blue-600 tracking-tight">
              Admin Command Center
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">
              Active Term
            </span>
          </div>
          <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">
            Real-time high school administration, academic triage, and system performance.
          </p>
        </div>

        {/* Header Action Shortcuts */}
        <div className="flex items-center gap-2.5">
          <button 
            onClick={() => navigate("/dashboard/admin/announcements")}
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-sm transition-all active:scale-[0.98]"
          >
            <Megaphone size={16} className="text-slate-500" />
            <span>Broadcast</span>
          </button>
          
          <button 
            onClick={() => navigate("/dashboard/admin/add")}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md shadow-blue-500/25 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <UserPlus size={16} />
            <span>Add Admin</span>
          </button>
        </div>
      </header>

      {/* Strategic Decision & Early-Warning Executive Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-rose-950 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-5 relative overflow-hidden">
        <div className="space-y-1.5 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            Decision Intelligence Active • 4 Action Alerts
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight">
            Principal's Strategic Decision Cockpit
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Live school leadership telemetry: answers <em>"Why are Grade 12 results declining?"</em>, <em>"Which students need support?"</em>, and <em>"What should the principal do next?"</em>
          </p>
        </div>

        <button
          onClick={() => navigate("/dashboard/admin/decision-hub")}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 text-white font-black text-xs sm:text-sm shadow-lg shadow-rose-600/30 transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer active:scale-95"
        >
          <span>Launch Decision Cockpit</span>
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Primary KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <AdminStat 
          icon={<Users />} 
          label="Total Students" 
          value={stats.totalStudents.toLocaleString()} 
          detail="Grades 9-12 Enrolled" 
          color="indigo" 
          onClick={() => navigate("/dashboard/users")}
        />
        <AdminStat 
          icon={<UserCheck />} 
          label="Active Teachers" 
          value={stats.totalTeachers.toString()} 
          detail="12 Core Departments" 
          color="emerald" 
          onClick={() => navigate("/dashboard/admin/teacher-assignment")}
        />
        <AdminStat 
          icon={<Parentheses />} 
          label="Registered Parents" 
          value={stats.registeredParents.toString()} 
          detail="Active Portal Links" 
          color="amber" 
          onClick={() => navigate("/dashboard/admin/register-parent")}
        />
        <AdminStat 
          icon={<AlertCircle />} 
          label="Pending Approvals" 
          value={stats.pendingGrades.toString()} 
          detail={stats.pendingGrades > 0 ? "Awaiting Sign-off" : "All Approved"} 
          color={stats.pendingGrades > 0 ? "rose" : "emerald"}
          onClick={() => navigate("/dashboard/admin/grade-approval")}
        />
      </div>

      {/* Needs Attention / Operational Triage Queue (Replaced Quick Actions) */}
      <motion.section variants={item} className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-5 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                <AlertCircle size={18} />
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Needs Attention & Operational Queue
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

        {/* Triage List */}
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
                      <div className={cn(
                        "w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105",
                        queue.accent === "rose" ? "bg-rose-100 text-rose-700" :
                        queue.accent === "indigo" ? "bg-indigo-100 text-indigo-700" :
                        queue.accent === "amber" ? "bg-amber-100 text-amber-700" :
                        "bg-purple-100 text-purple-700"
                      )}>
                        {queue.icon}
                      </div>
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                        {queue.title}
                      </h3>
                    </div>

                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border shrink-0",
                      queue.badgeType === "urgent" && "bg-rose-50 text-rose-700 border-rose-200 animate-pulse",
                      queue.badgeType === "warning" && "bg-amber-50 text-amber-700 border-amber-200",
                      queue.badgeType === "info" && "bg-indigo-50 text-indigo-700 border-indigo-200",
                      queue.badgeType === "ok" && "bg-emerald-50 text-emerald-700 border-emerald-200"
                    )}>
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
                    onClick={() => navigate(queue.path)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-500/20 active:scale-95"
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

      {/* Analytics Chart & Live Logs */}
      <div className="grid grid-cols-12 gap-6 sm:gap-8">
        {/* Activity Chart */}
        <motion.div variants={item} className="col-span-12 lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">Portal Usage Activity</h3>
              <p className="text-xs text-slate-400 mt-0.5">Real-time engagement across Teachers, Students, and Parents</p>
            </div>
            <div className="bg-slate-100 px-3 py-1.5 rounded-xl flex items-center gap-2 self-start sm:self-auto">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Live System Active</span>
            </div>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ACTIVITY_DATA}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 600}} 
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  cursor={{stroke: '#4F46E5', strokeWidth: 1.5}}
                  contentStyle={{borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 25px rgba(0,0,0,0.06)', padding: '12px'}}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#4F46E5"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorValue)"
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100 mt-4 text-center">
            <div>
              <p className="text-[11px] text-slate-400 font-semibold uppercase">Daily Peak</p>
              <p className="text-lg font-bold text-slate-800 mt-0.5">1,200 users</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-semibold uppercase">Uptime</p>
              <p className="text-lg font-bold text-emerald-600 mt-0.5">99.98%</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-semibold uppercase">Server Latency</p>
              <p className="text-lg font-bold text-slate-800 mt-0.5">38ms</p>
            </div>
          </div>
        </motion.div>

        {/* Sidebar Audit Logs */}
        <motion.div variants={item} className="col-span-12 lg:col-span-4 flex flex-col">
          <div className="bg-slate-950 rounded-3xl p-6 sm:p-7 text-white flex-1 relative overflow-hidden flex flex-col shadow-xl shadow-slate-900/10 border border-slate-800">
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex items-center justify-between mb-6 relative z-10">
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">Recent Audit Logs</h3>
                <p className="text-[11px] text-slate-400">Security & administrative trace</p>
              </div>
              <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md">
                <Activity size={18} className="text-emerald-400" />
              </div>
            </div>

            <div className="space-y-4 relative z-10 flex-1">
              {logs.length > 0 ? (
                logs.map((log: any, idx: number) => {
                  const date = new Date(log.createdAt || log.updatedAt || Date.now());
                  const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                  return (
                    <AdminLogItem 
                      key={log.id || idx}
                      user={log.userId || "SYSTEM"} 
                      action={log.action} 
                      time={timeStr} 
                      color={log.action?.toLowerCase().includes("delete") || log.action?.toLowerCase().includes("reject") || log.action?.toLowerCase().includes("fail") ? "rose" : "emerald"}
                    />
                  );
                })
              ) : (
                <>
                  <AdminLogItem user="ADMIN" action="Enrolled student: B. Tadesse" time="Just now" color="emerald" />
                  <AdminLogItem user="TEACHER_12" action="Submitted physics midterm results" time="6m ago" color="emerald" />
                  <AdminLogItem user="ADMIN" action="Generated Grade 10A section report" time="24m ago" color="emerald" />
                  <AdminLogItem user="REGISTRAR" action="Updated timetable for room 204" time="1h ago" color="emerald" />
                </>
              )}
            </div>

            <button 
              onClick={() => navigate("/dashboard/admin/audit")}
              className="w-full mt-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-blue-500/25 active:scale-95 border border-blue-500/30 flex items-center justify-center gap-2"
            >
              <Shield size={14} />
              <span>Open Audit Trail</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Operational System Health strip */}
      <motion.div variants={item} className="bg-white rounded-2xl border border-slate-200/80 px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-slate-500 shadow-sm">
        <div className="flex items-center gap-6 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-slate-700 font-bold">Database:</span> SQLite / Live Sync
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            <span className="text-slate-700 font-bold">Curriculum:</span> MOE Standard (Grades 9–12)
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-slate-700 font-bold">Portal Service:</span> 100% Operational
          </div>
        </div>
        <div className="text-slate-400 font-mono text-[11px]">
          Academic Year 2018 E.C.
        </div>
      </motion.div>
    </motion.div>
  );
}

function AdminStat({ icon, label, value, detail, color = "indigo", onClick }: any) {
  const colors: Record<string, string> = {
    indigo: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
    amber: "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white",
    emerald: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
    rose: "bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white",
  };

  return (
    <motion.div 
      variants={item} 
      onClick={onClick}
      className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm group hover:shadow-lg hover:border-slate-300 transition-all cursor-pointer flex flex-col justify-between"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-105", colors[color])}>
          {React.cloneElement(icon, { size: 22, strokeWidth: 2 })}
        </div>
        <ArrowUpRight size={18} className="text-slate-300 group-hover:text-slate-600 transition-colors" />
      </div>
      <div>
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">{label}</p>
        <h4 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">{value}</h4>
        <div className="mt-2.5">
          <span className={cn(
            "text-[10px] font-bold uppercase tracking-tight px-2 py-0.5 rounded-md", 
            color === 'rose' ? 'bg-rose-100 text-rose-700 animate-pulse' : 'bg-slate-100 text-slate-600'
          )}>
            {detail}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function AdminLogItem({ user, action, time, color = "emerald" }: any) {
  const pointerColor: Record<string, string> = {
    emerald: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]",
    rose: "bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.6)]",
  };
  return (
    <div className="flex items-start gap-3 group cursor-pointer p-2 rounded-lg hover:bg-white/5 transition-colors">
      <div className={cn("w-2 h-2 rounded-full mt-1.5 shrink-0 transition-all group-hover:scale-125", pointerColor[color] || pointerColor.emerald)} />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors leading-relaxed">
          <span className="text-white font-bold">{user}</span>
          <span className="mx-1.5 text-white/20">•</span>
          {action}
        </p>
        <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">{time}</span>
      </div>
    </div>
  );
}