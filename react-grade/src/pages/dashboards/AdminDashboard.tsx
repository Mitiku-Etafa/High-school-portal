import React, { useState, useEffect, useMemo } from "react";
import { 
  TrendingUp, Users, AlertCircle, Shield, ArrowUpRight, CheckCircle2, 
  Activity, Database, Server, Settings, Search, Zap, Globe, UserPlus, 
  UserCheck, UserRound, Parentheses, GraduationCap, ClipboardCheck, 
  FileCheck, Calendar, Layers, Award, FileText, ChevronRight, Sparkles,
  School, Megaphone, Clock, CreditCard, HelpCircle, X, ArrowRight,
  ShieldAlert, BookOpen
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { motion, AnimatePresence } from "motion/react";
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
    transition: { staggerChildren: 0.04 }
  }
} as any;

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.19, 1, 0.22, 1] } }
} as any;

type Category = "all" | "academics" | "people" | "structure" | "operations";

interface ActionItem {
  id: string;
  title: string;
  desc: string;
  category: "academics" | "people" | "structure" | "operations";
  path: string;
  icon: React.ReactNode;
  badge?: string;
  badgeColor?: string;
  accent: string;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalStudents: 842,
    totalTeachers: 42,
    registeredParents: 620,
    pendingGrades: 12
  });
  const [logs, setLogs] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");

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

  // Quick Action Registry
  const actions: ActionItem[] = useMemo(() => [
    // Academics & Approvals
    {
      id: "grade-approvals",
      title: "Grade & Result Approvals",
      desc: "Review teacher semester submissions, check MOE points, and approve final grades.",
      category: "academics",
      path: "/dashboard/admin/grade-approval",
      icon: <ClipboardCheck size={22} />,
      badge: stats.pendingGrades > 0 ? `${stats.pendingGrades} Pending` : "Up to date",
      badgeColor: stats.pendingGrades > 0 ? "bg-rose-500/10 text-rose-600 border-rose-200" : "bg-emerald-500/10 text-emerald-600 border-emerald-200",
      accent: "from-rose-500 to-pink-600",
    },
    {
      id: "exam-approvals",
      title: "Exam Paper Approvals",
      desc: "Approve midterm and final examination blueprints, questions, and duration.",
      category: "academics",
      path: "/dashboard/admin/exam-approval",
      icon: <FileCheck size={22} />,
      badge: "Curriculum Review",
      badgeColor: "bg-indigo-500/10 text-indigo-600 border-indigo-200",
      accent: "from-indigo-500 to-blue-600",
    },
    {
      id: "report-cards",
      title: "Report Card Generation",
      desc: "Batch generate, stamp, and export Ministry-standard student semester report cards.",
      category: "academics",
      path: "/dashboard/admin/report-cards",
      icon: <Award size={22} />,
      badge: "Term 1 & 2",
      badgeColor: "bg-amber-500/10 text-amber-600 border-amber-200",
      accent: "from-amber-500 to-orange-600",
    },
    {
      id: "appeals",
      title: "Grade Appeals Resolution",
      desc: "Investigate and resolve student and parent score recalculation requests.",
      category: "academics",
      path: "/dashboard/admin/appeals",
      icon: <ShieldAlert size={22} />,
      badge: "Audited",
      badgeColor: "bg-purple-500/10 text-purple-600 border-purple-200",
      accent: "from-purple-500 to-violet-600",
    },

    // People & Admissions
    {
      id: "register-student",
      title: "Register New Student",
      desc: "Enroll Grades 9–12 students, capture bio data, parent links, and generate Student IDs.",
      category: "people",
      path: "/dashboard/admin/register-student",
      icon: <UserPlus size={22} />,
      badge: "Grades 9-12",
      badgeColor: "bg-blue-500/10 text-blue-600 border-blue-200",
      accent: "from-blue-500 to-cyan-600",
    },
    {
      id: "create-teacher",
      title: "Register New Teacher",
      desc: "Create staff records, assign departmental permissions, and issue portal credentials.",
      category: "people",
      path: "/dashboard/admin/create-teacher",
      icon: <GraduationCap size={22} />,
      badge: "Faculty",
      badgeColor: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
      accent: "from-emerald-500 to-teal-600",
    },
    {
      id: "register-parent",
      title: "Register Parent / Guardian",
      desc: "Connect parents to their children's profiles for live notifications and grade access.",
      category: "people",
      path: "/dashboard/admin/register-parent",
      icon: <Users size={22} />,
      badge: "SMS / Portal",
      badgeColor: "bg-teal-500/10 text-teal-600 border-teal-200",
      accent: "from-teal-500 to-emerald-600",
    },
    {
      id: "advisor-assignment",
      title: "Advisor Assignment",
      desc: "Assign homeroom teachers and academic mentors for each grade section.",
      category: "people",
      path: "/dashboard/admin/advisor-assignment",
      icon: <UserCheck size={22} />,
      badge: "Homeroom",
      badgeColor: "bg-indigo-500/10 text-indigo-600 border-indigo-200",
      accent: "from-indigo-600 to-purple-600",
    },

    // Classes & Structure
    {
      id: "class-sections",
      title: "Class & Section Management",
      desc: "Configure classrooms (9A, 10B, 11C, 12D), set capacities, and allocate rosters.",
      category: "structure",
      path: "/dashboard/admin/class-sections",
      icon: <School size={22} />,
      badge: "Rooms & Rosters",
      badgeColor: "bg-violet-500/10 text-violet-600 border-violet-200",
      accent: "from-violet-500 to-indigo-600",
    },
    {
      id: "stream-selection",
      title: "Stream & Track Selection",
      desc: "Manage Grade 11 & 12 Natural Science vs Social Science student streaming rules.",
      category: "structure",
      path: "/dashboard/admin/stream-selection",
      icon: <Layers size={22} />,
      badge: "Grades 11 & 12",
      badgeColor: "bg-sky-500/10 text-sky-600 border-sky-200",
      accent: "from-sky-500 to-blue-600",
    },
    {
      id: "timetable",
      title: "Timetable & Scheduling",
      desc: "Build conflict-free period timetables, room assignments, and lab schedules.",
      category: "structure",
      path: "/dashboard/admin/timetable",
      icon: <Calendar size={22} />,
      badge: "Period Grid",
      badgeColor: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
      accent: "from-emerald-600 to-teal-700",
    },
    {
      id: "teacher-assignment",
      title: "Teacher Subject Assignment",
      desc: "Assign teachers to specific subjects, grade levels, and sections for the academic year.",
      category: "structure",
      path: "/dashboard/admin/teacher-assignment",
      icon: <BookOpen size={22} />,
      badge: "Workload",
      badgeColor: "bg-amber-500/10 text-amber-600 border-amber-200",
      accent: "from-amber-600 to-yellow-600",
    },

    // Operations & Records
    {
      id: "attendance-mgmt",
      title: "Attendance Management",
      desc: "Inspect daily school-wide roll-calls, excused absences, and biometric/QR gate logs.",
      category: "operations",
      path: "/dashboard/attendance-management",
      icon: <Clock size={22} />,
      badge: "Live Roll-Call",
      badgeColor: "bg-cyan-500/10 text-cyan-600 border-cyan-200",
      accent: "from-cyan-500 to-blue-600",
    },
    {
      id: "announcements",
      title: "School Announcements",
      desc: "Publish targeted bulletins, emergency notifications, and term updates to all portals.",
      category: "operations",
      path: "/dashboard/admin/announcements",
      icon: <Megaphone size={22} />,
      badge: "Broadcasting",
      badgeColor: "bg-pink-500/10 text-pink-600 border-pink-200",
      accent: "from-pink-500 to-rose-600",
    },
    {
      id: "academic-calendar",
      title: "Academic Calendar",
      desc: "Maintain term milestones, Ethiopian holiday closures, examination weeks, and events.",
      category: "operations",
      path: "/dashboard/calendar",
      icon: <Calendar size={22} />,
      badge: "2018 E.C.",
      badgeColor: "bg-indigo-500/10 text-indigo-600 border-indigo-200",
      accent: "from-indigo-500 to-purple-600",
    },
    {
      id: "id-management",
      title: "Digital ID & Badges",
      desc: "Issue, verify, and reprint barcoded high school identification cards for staff & students.",
      category: "operations",
      path: "/dashboard/users",
      icon: <CreditCard size={22} />,
      badge: "Barcoded",
      badgeColor: "bg-slate-500/10 text-slate-700 border-slate-200",
      accent: "from-slate-700 to-slate-900",
    },
  ], [stats.pendingGrades]);

  // Filter actions based on category & search query
  const filteredActions = useMemo(() => {
    return actions.filter(action => {
      const matchesCategory = selectedCategory === "all" || action.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || 
        action.title.toLowerCase().includes(q) || 
        action.desc.toLowerCase().includes(q) || 
        action.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [actions, selectedCategory, searchQuery]);

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="min-h-screen bg-slate-50/60 p-4 sm:p-6 md:p-8 space-y-8 font-sans"
    >
      {/* Header Section */}
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200/80">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Admin Command Center
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">
              High School Portal
            </span>
          </div>
          <p className="text-slate-500 font-medium text-sm mt-1.5">
            Centralized academic, user, and operational management for Grades 9–12.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Live Action Search */}
          <div className="relative flex-1 sm:flex-initial">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search actions, tools, logs..." 
              className="bg-white border border-slate-200 rounded-xl pl-10 pr-9 py-2.5 text-sm font-medium focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all outline-none w-full sm:w-64 md:w-80 shadow-sm"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <button 
            onClick={() => navigate("/dashboard/admin/add")}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-indigo-600/20 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <UserPlus size={17} />
            <span>Add Admin</span>
          </button>
        </div>
      </header>

      {/* Urgent Approval Banner (Conditional) */}
      {stats.pendingGrades > 0 && (
        <motion.div 
          variants={item}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-rose-600 via-rose-700 to-indigo-900 p-5 sm:p-6 text-white shadow-xl shadow-rose-950/10 border border-rose-500/30"
        >
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0 backdrop-blur-md">
                <AlertCircle size={22} className="text-rose-200 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold">Action Required: {stats.pendingGrades} Grade Reports Pending Approval</h3>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-white/20 text-white">
                    Priority
                  </span>
                </div>
                <p className="text-sm text-rose-100 mt-1 max-w-2xl leading-relaxed">
                  Teachers have submitted semester student point records. Review and approve calculations to publish official report cards and unlock parent viewing.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button 
                onClick={() => navigate("/dashboard/admin/grade-approval")}
                className="inline-flex items-center gap-2 bg-white text-rose-900 hover:bg-rose-50 px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all hover:scale-105 active:scale-95"
              >
                <ClipboardCheck size={16} />
                <span>Review Grades</span>
                <ArrowRight size={14} />
              </button>
              <button 
                onClick={() => navigate("/dashboard/admin/exam-approval")}
                className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-all border border-white/20"
              >
                <FileCheck size={16} />
                <span>Exams</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Primary KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <AdminStat 
          icon={<Users />} 
          label="Total Students" 
          value={stats.totalStudents.toLocaleString()} 
          detail="Grades 9-12 Enrolled" 
          color="indigo" 
          onClick={() => navigate("/dashboard/admin/register-student")}
        />
        <AdminStat 
          icon={<UserCheck />} 
          label="Active Teachers" 
          value={stats.totalTeachers.toString()} 
          detail="12 Core Departments" 
          color="emerald" 
          onClick={() => navigate("/dashboard/admin/create-teacher")}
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
          label="Pending Results" 
          value={stats.pendingGrades.toString()} 
          detail="Awaiting Approval" 
          color="rose" 
          onClick={() => navigate("/dashboard/admin/grade-approval")}
        />
      </div>

      {/* Quick Actions & Management Hub */}
      <motion.section variants={item} className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-indigo-600" />
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                Quick Actions & Management Hub
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Direct access to configure classes, approve academic records, and onboard school community.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none bg-slate-200/60 p-1 rounded-xl">
            {[
              { id: "all", label: "All Tools" },
              { id: "academics", label: "Academics & Approvals" },
              { id: "people", label: "Admissions & People" },
              { id: "structure", label: "Classes & Curriculum" },
              { id: "operations", label: "Operations" },
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as Category)}
                className={cn(
                  "px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap",
                  selectedCategory === cat.id 
                    ? "bg-white text-slate-900 shadow-sm" 
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/40"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Action Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredActions.map((action) => (
              <motion.div
                key={action.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                onClick={() => navigate(action.path)}
                className="group relative bg-white border border-slate-200/80 rounded-2xl p-5 hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-900/5 transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3.5">
                    <div className={cn(
                      "w-11 h-11 rounded-xl flex items-center justify-center text-white bg-gradient-to-br shadow-sm transition-transform group-hover:scale-110",
                      action.accent
                    )}>
                      {action.icon}
                    </div>
                    {action.badge && (
                      <span className={cn(
                        "text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border",
                        action.badgeColor || "bg-slate-100 text-slate-600 border-slate-200"
                      )}>
                        {action.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 text-base group-hover:text-indigo-600 transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-2">
                    {action.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600 group-hover:text-indigo-700">
                  <span>Open Tool</span>
                  <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredActions.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="font-bold text-slate-800">No tools found matching &ldquo;{searchQuery}&rdquo;</p>
            <p className="text-xs text-slate-500 mt-1">Try another keyword or reset the category filter.</p>
            <button 
              onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}
              className="mt-4 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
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
              className="w-full mt-6 py-3 rounded-xl bg-white/10 hover:bg-white text-white hover:text-slate-950 font-bold text-xs uppercase tracking-wider transition-all active:scale-95 border border-white/10 flex items-center justify-center gap-2"
            >
              <Shield size={14} />
              <span>Open Audit Trail</span>
            </button>
          </div>
        </motion.div>
      </div>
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