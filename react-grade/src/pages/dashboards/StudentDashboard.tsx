import React, { useState, useEffect } from "react";
import { TrendingUp, BookOpen, Clock, Award, Star, ArrowUpRight, GraduationCap, Calendar, Zap, Bell, CheckCircle2, PhoneCall } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
} as any;

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] } }
} as any;

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { user, profile, role } = useAuth();
  const [results, setResults] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      // 1. Fetch approved results for this student
      const resReports = await fetch(`/api/grade-reports/student/${user.id}`);
      if (resReports.ok) {
        const reportsData = await resReports.json();
        setResults(reportsData);
      }

      // 2. Fetch announcements for this student
      const userType = "student";
      const resAnn = await fetch(`/api/announcements/user/${user.id}/${userType}`);
      if (resAnn.ok) {
        const annData = await resAnn.json();
        setAnnouncements(annData.slice(0, 3));
      }
    } catch (error) {
      console.error("Error fetching student dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate overall average based on approved results
  const calculateOverallAverage = () => {
    if (results.length === 0) return 84.75; // fallback default
    const total = results.reduce((sum, r) => sum + (Number(r.score) || 0), 0);
    return Number((total / results.length).toFixed(2));
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8 p-4 md:p-6 max-w-7xl mx-auto bg-slate-50/50 min-h-screen"
    >

      {/* Hero Welcome Section */}
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
         <h1 className="text-4xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Student Dashboard</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm">Grades 9-12 Performance Overview</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <button 
            onClick={() => navigate("/schedule")} 
            className="bg-white border border-slate-200 px-5 py-3 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center gap-2 active:scale-98"
          >
            <Calendar size={16} className="text-slate-500" /> Schedule
          </button>
          <button 
            onClick={() => navigate("/grades")} 
            className="bg-indigo-600 px-5 py-3 rounded-xl text-xs font-semibold text-white hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100 flex items-center gap-2 active:scale-98"
          >
            <Zap size={16} /> Grades 2025
          </button>
        </div>
      </motion.div>

      {/* Quick Access Apps */}
      <motion.div variants={item} className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        <QuickLink icon={<BookOpen size={20} />} label="My Subjects" color="indigo" onClick={() => navigate("/student/courses")} />
        <QuickLink icon={<CheckCircle2 size={20} />} label="My Results" color="emerald" onClick={() => navigate("/grades")} />
        <QuickLink icon={<Clock size={20} />} label="Attendance" color="amber" onClick={() => navigate("/attendance")} />
        <QuickLink icon={<Zap size={20} />} label="Homework" color="violet" onClick={() => navigate("/assignments")} />
        <QuickLink icon={<GraduationCap size={20} />} label="Exams" color="rose" onClick={() => navigate("/exams")} />
        <QuickLink icon={<Star size={20} />} label="Study Guides" color="cyan" onClick={() => navigate("/resources")} />
        <QuickLink icon={<Bell size={20} />} label="Library" color="sky" onClick={() => navigate("/library")} />
        <QuickLink icon={<Calendar size={20} />} label="Student ID" color="slate" onClick={() => navigate("/id-card")} />
      </motion.div>

      {/* Top Stats Grid */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Overall Average" value={calculateOverallAverage().toString()} change="+2.5%" trend="up" icon={<Star className="text-amber-500" />} sub="/100" />
        <StatCard label="Attendance Rate" value="98%" change="Ideal" trend="up" icon={<CheckCircle2 className="text-emerald-500" />} />
        <StatCard label="Active Subjects" value={results.length > 0 ? results.length.toString() : "8"} sub="Enrolled" icon={<BookOpen className="text-indigo-500" />} />
        
        {role === "student" && profile?.emergencyContact ? (
          <div className="bg-gradient-to-br from-rose-500 via-pink-600 to-purple-600 p-6 rounded-[24px] shadow-sm relative overflow-hidden group">
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur">
                <PhoneCall size={18} className="text-white" />
              </div>
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-md tracking-wider bg-white/20 text-white uppercase">
                Emergency
              </span>
            </div>
            <p className="text-xs font-medium text-white/80 mb-0.5">Emergency Contact</p>
            <h4 className="text-xl font-bold text-white tracking-tight">{profile.emergencyContact}</h4>
          </div>
        ) : (
          <StatCard label="Library Books" value="02" sub="Due Soon" icon={<Bell className="text-rose-500" />} />
        )}
      </motion.div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-12 gap-6 items-start">
        {/* Main Content Area */}
        <motion.div variants={item} className="col-span-12 lg:col-span-8">
          <div className="bg-white rounded-[24px] border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-6 py-5 flex justify-between items-center border-b border-slate-100 bg-slate-50/50">
              <div>
                <h2 className="text-lg font-bold text-slate-900">My Subjects</h2>
                <p className="text-xs text-slate-500 mt-0.5">Current Term Progression</p>
              </div>
              <button 
                aria-label="View courses" 
                className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition-colors"
              >
                <ArrowUpRight size={18} />
              </button>
            </div>
            
            <div className="p-3 divide-y divide-slate-50">
              {results.length > 0 ? (
                results.map((r: any, idx: number) => {
                  const sem1 = Math.round(Number(r.score) * 0.95);
                  const sem2 = Math.round(Number(r.score) * 1.02);
                  const final = Number(r.score);
                  return (
                    <CourseTrack 
                      key={r.id || idx}
                      name={r.courseName || "Subject"} 
                      code={r.courseCode || "SUBJ"} 
                      progress={final} 
                      sem1={sem1 > 100 ? 100 : sem1} 
                      sem2={sem2 > 100 ? 100 : sem2} 
                      final={final} 
                      onClick={() => navigate("/grade-details")} 
                    />
                  );
                })
              ) : (
                <>
                  <CourseTrack name="Grade 9 Mathematics" code="MATH-9" progress={88} sem1={85} sem2={91} final={88} onClick={() => navigate("/grade-details")} />
                  <CourseTrack name="Grade 10 English" code="ENG-10" progress={74} sem1={72} sem2={76} final={74} onClick={() => navigate("/grade-details")} />
                  <CourseTrack name="Grade 11 Physics" code="PHY-11" progress={85} sem1={82} sem2={88} final={85} onClick={() => navigate("/grade-details")} />
                  <CourseTrack name="Grade 12 Chemistry" code="CHEM-12" progress={78} sem1={75} sem2={81} final={78} onClick={() => navigate("/grade-details")} />
                  <CourseTrack name="Grade 11 Biology" code="BIO-11" progress={95} sem1={92} sem2={98} final={95} onClick={() => navigate("/grade-details")} />
                  <CourseTrack name="Grade 10 History" code="HIST-10" progress={82} sem1={80} sem2={84} final={82} onClick={() => navigate("/grade-details")} />
                  <CourseTrack name="Grade 9 Geography" code="GEO-9" progress={86} sem1={83} sem2={89} final={86} onClick={() => navigate("/grade-details")} />
                  <CourseTrack name="Grade 12 Civics" code="CIV-12" progress={90} sem1={88} sem2={92} final={90} onClick={() => navigate("/grade-details")} />
                </>
              )}
            </div>
          </div>
        </motion.div>

        {/* Sidebar/Notifications */}
        <motion.div variants={item} className="col-span-12 lg:col-span-4 space-y-6">
          {/* Action Card */}
          <div className="bg-slate-900 rounded-[24px] p-6 text-white relative overflow-hidden shadow-md group">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all duration-700" />
            <div className="relative z-10">
              <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center mb-6 backdrop-blur text-indigo-400">
                <GraduationCap size={22} />
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-2">Upcoming Exam</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Your Physics midterm exam is coming up in <span className="text-indigo-300 font-semibold">3 days</span>. Make sure to study!
              </p>
              <button 
                onClick={() => navigate("/exams")}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl text-xs font-semibold tracking-wide transition-all active:scale-98 shadow-lg shadow-indigo-950/20"
              >
                View Exam Schedule
              </button>
            </div>
          </div>

          {/* Quick Updates Feed */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">Recent Updates / Announcements</h4>
            <div className="space-y-2.5">
              {announcements.length > 0 ? (
                announcements.map((ann: any, idx: number) => {
                  const date = new Date(ann.createdAt || Date.now());
                  const timeAgo = date.toLocaleDateString();
                  return (
                    <UpdateItem 
                      key={ann.id || idx}
                      title={ann.title} 
                      desc={ann.content} 
                      time={timeAgo} 
                      color="indigo" 
                      onClick={() => navigate("/announcements")} 
                    />
                  );
                })
              ) : (
                <>
                  <UpdateItem title="Result Posted" desc="PHY-11 Midterm Result" time="2h ago" color="indigo" onClick={() => navigate("/grades")} />
                  <UpdateItem title="Class Changed" desc="CHEM-12 moved to Lab 2" time="5h ago" color="rose" onClick={() => navigate("/schedule")} />
                  <UpdateItem title="Resource Added" desc="GEO-9 Map Worksheets" time="1d ago" color="emerald" onClick={() => navigate("/resources")} />
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function QuickLink({ icon, label, onClick, color = "indigo" }: any) {
  const colors: Record<string, string> = {
    indigo: "text-indigo-600 bg-indigo-50 hover:bg-indigo-600",
    emerald: "text-emerald-600 bg-emerald-50 hover:bg-emerald-600",
    amber: "text-amber-600 bg-amber-50 hover:bg-amber-600",
    violet: "text-violet-600 bg-violet-50 hover:bg-violet-600",
    rose: "text-rose-600 bg-rose-50 hover:bg-rose-600",
    cyan: "text-cyan-600 bg-cyan-50 hover:bg-cyan-600",
    sky: "text-sky-600 bg-sky-50 hover:bg-sky-600",
    slate: "text-slate-600 bg-slate-50 hover:bg-slate-600",
  };

  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-2.5 p-4 hover:bg-slate-50 rounded-2xl transition-all group active:scale-95"
    >
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center transition-all group-hover:scale-105 duration-200", colors[color])}>
        {icon}
      </div>
      <span className="text-[11px] font-medium text-slate-600 group-hover:text-slate-900 transition-colors truncate w-full text-center">
        {label}
      </span>
    </button>
  );
}

function StatCard({ label, value, change, sub, trend, icon }: any) {
  return (
    <div className="bg-white p-6 rounded-[22px] border border-slate-100 shadow-sm transition-all hover:shadow-md group">
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center transition-colors group-hover:bg-slate-100">
          {React.cloneElement(icon, { size: 18 })}
        </div>
        {change && (
          <span className={cn(
            "text-[10px] font-bold px-2 py-0.5 rounded-md tracking-wide", 
            trend === "up" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
          )}>
            {change}
          </span>
        )}
      </div>
      <p className="text-xs font-medium text-slate-400 mb-0.5">{label}</p>
      <div className="flex items-baseline gap-1.5">
        <h4 className="text-2xl font-bold text-slate-900 tracking-tight">{value}</h4>
        {sub && <span className="text-xs font-medium text-slate-400">{sub}</span>}
      </div>
    </div>
  );
}

function CourseTrack({ name, code, progress, sem1, sem2, final, onClick }: any) {
  return (
    <div 
      onClick={onClick}
      className="p-4 rounded-xl hover:bg-slate-50 transition-all group flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
    >
      <div className="flex items-center gap-4">
        <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center font-bold text-sm text-slate-500 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-200 shrink-0">
          {code.split("-")[0]}
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 text-sm transition-transform">{name}</h4>
          <p className="text-xs text-slate-400 mt-0.5">
            {code} • <span className="text-emerald-600 font-medium">Final Grade: {final}%</span>
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-0 pt-3 sm:pt-0 border-slate-50">
        <div className="flex items-center gap-6">
          <div className="flex gap-4 text-center">
            <div>
              <span className="text-[10px] font-medium text-slate-400 uppercase block">Sem 1</span>
              <span className="text-xs font-semibold text-slate-700">{sem1}%</span>
            </div>
            <div>
              <span className="text-[10px] font-medium text-slate-400 uppercase block">Sem 2</span>
              <span className="text-xs font-semibold text-slate-700">{sem2}%</span>
            </div>
            <div>
              <span className="text-[10px] font-medium text-slate-400 uppercase block">Final</span>
              <span className="text-xs font-bold text-indigo-600">{final}%</span>
            </div>
          </div>
          
          <div className="hidden md:block w-28 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
              className="h-full bg-indigo-600 rounded-full"
            />
          </div>
        </div>
        <button aria-label="Details" className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-indigo-600 group-hover:border-indigo-200 transition-all bg-white">
          <ArrowUpRight size={14} />
        </button>
      </div>
    </div>
  );
}

function UpdateItem({ title, desc, time, onClick, color = "indigo" }: any) {
  const badgeColors: Record<string, string> = {
    indigo: "bg-indigo-500",
    rose: "bg-rose-500",
    emerald: "bg-emerald-500"
  };
  
  return (
    <div 
      onClick={onClick}
      className="bg-white p-4 rounded-xl border border-slate-100 flex items-center gap-3.5 hover:border-slate-200 transition-all hover:shadow-sm cursor-pointer"
    >
      <div className={cn("w-1.5 h-1.5 rounded-full shrink-0", badgeColors[color])} />
      <div className="flex-1 min-w-0">
        <h5 className="text-xs font-semibold text-slate-900 truncate">{title}</h5>
        <p className="text-xs text-slate-400 truncate mt-0.5">{desc}</p>
      </div>
      <span className="text-[11px] font-medium text-slate-400 shrink-0">{time}</span>
    </div>
  );
}