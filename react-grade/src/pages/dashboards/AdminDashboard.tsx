import React, { useState, useEffect } from "react";
import { TrendingUp, Users, AlertCircle, Shield, ArrowUpRight, CheckCircle2, Activity, Database, Server, Settings, Search, Zap, Globe, UserPlus, UserCheck, UserRound, Parentheses } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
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
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] } }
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
          pendingGrades: data.length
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
        setLogs(data.slice(0, 5));
      }
    } catch (error) {
      console.error("Failed to fetch recent logs:", error);
    }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 space-y-10 font-sans"
    >
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Admin Dashboard
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">School Management</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search logs..." 
              className="bg-white border-2 border-slate-100 rounded-2xl pl-12 pr-4 py-3.5 text-sm font-medium focus:border-indigo-100 focus:ring-4 focus:ring-indigo-50/50 transition-all outline-none w-full md:w-72 shadow-sm"
            />
          </div>
          <button 
            onClick={() => navigate("/admin/add")}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3.5 rounded-2xl shadow-lg shadow-purple-300/50 hover:shadow-xl hover:shadow-purple-400/70 hover:-translate-y-0.5 transition-all active:scale-[0.98]"
          >
            <UserPlus size={20} className="text-white" />
            <span className="text-sm font-black tracking-tight">Add Admin</span>
          </button>
        </div>
      </header>

      {/* Quick Access Apps - Optimized for visual hierarchy */}
      <motion.div variants={item} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-4">
        <QuickLink icon={<Users />} label="Users" color="indigo" onClick={() => navigate("/users")} />
        <QuickLink icon={<CheckCircle2 />} label="Result Approval" color="emerald" onClick={() => navigate("/admin/grade-approval")} />
        <QuickLink icon={<UserCheck />} label="Advisors" color="lime" onClick={() => navigate("/admin/advisor-assignment")} />
        <QuickLink icon={<UserRound />} label="Register Student" color="blue" onClick={() => navigate("/admin/register-student")} />
        <QuickLink icon={<Parentheses />} label="Register Parent" color="pink" onClick={() => navigate("/admin/register-parent")} />
        <QuickLink icon={<Shield />} label="Security" color="rose" onClick={() => navigate("/admin/settings")} />
        <QuickLink icon={<Activity />} label="Audit" color="amber" onClick={() => navigate("/admin/audit")} />
        <QuickLink icon={<Database />} label="Storage" color="blue" onClick={() => navigate("/admin/upload")} />
      </motion.div>

      {/* Primary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AdminStat icon={<Users />} label="Total Students" value={stats.totalStudents.toString()} detail="Grades 9-12" color="indigo" />
        <AdminStat icon={<UserCheck />} label="Active Teachers" value={stats.totalTeachers.toString()} detail="All Subjects" color="emerald" />
        <AdminStat icon={<Parentheses />} label="Registered Parents" value={stats.registeredParents.toString()} detail="Active" color="amber" />
        <AdminStat icon={<AlertCircle />} label="Pending Results" value={stats.pendingGrades.toString()} detail="For Approval" color="rose" />
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Chart Card */}
        <motion.div variants={item} className="col-span-12 lg:col-span-8 bg-white p-8 md:p-10 rounded-[40px] border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.02)]">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">School Activity</h3>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Daily portal usage by users</p>
            </div>
            <div className="bg-slate-50 px-4 py-2 rounded-xl flex items-center gap-2">
               <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
               <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Live Stream</span>
            </div>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ACTIVITY_DATA}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 600}} 
                    dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  cursor={{stroke: '#4F46E5', strokeWidth: 2}}
                  contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.08)', padding: '16px'}}
                />
                <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#4F46E5"
                      strokeWidth={4}
                      fillOpacity={1}
                      fill="url(#colorValue)"
                      animationDuration={2000}
                    />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Sidebar Logs */}
        <motion.div variants={item} className="col-span-12 lg:col-span-4 flex flex-col">
          <div className="bg-slate-950 rounded-[40px] p-8 md:p-10 text-white flex-1 relative overflow-hidden flex flex-col shadow-2xl shadow-slate-900/20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px]" />
            
            <div className="flex items-center justify-between mb-10 relative z-10">
              <h3 className="text-xl font-black italic tracking-tight">Activity Logs</h3>
              <div className="p-2 bg-white/10 rounded-lg backdrop-blur-md">
                <Activity size={20} className="text-emerald-400" />
              </div>
            </div>

            <div className="space-y-7 relative z-10 flex-1">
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
                  <AdminLogItem user="ADMIN" action="Registered new student" time="Now" />
                  <AdminLogItem user="T_SMITH" action="Submitted results" time="4m" color="rose" />
                  <AdminLogItem user="P_JONES" action="Viewed child results" time="12m" />
                  <AdminLogItem user="ADMIN" action="Approved result report" time="45m" />
                </>
              )}
            </div>

            <button 
              onClick={() => navigate("/admin/audit")}
              className="w-full mt-10 py-4 rounded-2xl bg-white/5 border border-white/10 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-white text-slate-950 transition-all active:scale-95 relative z-10"
            >
View All Logs
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function QuickLink({ icon, label, onClick, color }: any) {
    const colorMap: any = {
        indigo: "group-hover:bg-indigo-600 text-indigo-600",
        purple: "group-hover:bg-purple-600 text-purple-600",
        emerald: "group-hover:bg-emerald-600 text-emerald-600",
        rose: "group-hover:bg-rose-600 text-rose-600",
        amber: "group-hover:bg-amber-600 text-amber-600",
        blue: "group-hover:bg-blue-600 text-blue-600",
        cyan: "group-hover:bg-cyan-600 text-cyan-600",
        violet: "group-hover:bg-violet-600 text-violet-600",
        slate: "group-hover:bg-slate-900 text-slate-600",
    };

  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-3 p-5 bg-white border border-slate-100 rounded-[28px] hover:shadow-xl hover:shadow-indigo-100/50 transition-all hover:-translate-y-1 group"
    >
      <div className={cn("w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:text-white transition-all duration-300", colorMap[color])}>
        {React.cloneElement(icon, { size: 20 })}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-slate-900 transition-colors">{label}</span>
    </button>
  );
}

function AdminStat({ icon, label, value, detail, color = "indigo" }: any) {
  const colors: any = {
    indigo: "bg-indigo-50 text-indigo-600",
    amber: "bg-amber-50 text-amber-600",
    emerald: "bg-emerald-50 text-emerald-600",
    rose: "bg-rose-50 text-rose-600",
  };

  return (
    <motion.div variants={item} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm group hover:shadow-xl transition-all">
      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3", colors[color])}>
        {React.cloneElement(icon, { size: 26, strokeWidth: 2 })}
      </div>
      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      <h4 className="text-3xl font-black text-slate-950 tracking-tighter">{value}</h4>
      <div className="flex items-center gap-1.5 mt-3">
         <span className={cn("text-[10px] font-bold uppercase tracking-tight px-2 py-0.5 rounded-md", color === 'rose' ? 'bg-rose-100 text-rose-600 animate-pulse' : 'bg-slate-100 text-slate-500')}>
            {detail}
         </span>
      </div>
    </motion.div>
  );
}

function AdminLogItem({ user, action, time, color = "emerald" }: any) {
  const pointerColor: any = {
    emerald: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]",
    rose: "bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.6)]",
  };
  return (
    <div className="flex items-center gap-4 group cursor-pointer">
      <div className={cn("w-2 h-2 rounded-full transition-all group-hover:scale-125", pointerColor[color])} />
      <div className="flex-1">
        <p className="text-sm font-medium text-slate-400 group-hover:text-indigo-200 transition-colors">
          <span className="text-white font-bold">{user}</span>
          <span className="mx-2 text-white/20">•</span>
          {action}
        </p>
      </div>
      <span className="text-[10px] font-bold text-slate-500 tabular-nums uppercase">{time}</span>
    </div>
  );
}