import React, { useState, useEffect, useMemo } from "react";
import {
  TrendingUp,
  BookOpen,
  Clock,
  Award,
  Star,
  Calendar,
  CheckCircle2,
  FileText,
  CreditCard,
  Library as LibraryIcon,
  ShieldCheck,
  Megaphone,
  Heart,
  ArrowRight,
  Bus,
  Flame
} from "lucide-react";
import { motion } from "motion/react";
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
import { useNavigate } from "react-router-dom";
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

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [results, setResults] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [schedule, setSchedule] = useState<any[]>([]);
  const [exams, setExams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [liveStudentStats, setLiveStudentStats] = useState<{
    displayName?: string;
    studentId?: string;
    department?: string | null;
    gradeLevel?: string | null;
    advisorName?: string | null;
    emergencyContact?: string | null;
    gpa?: number | null;
    averageScore?: number | null;
    attendanceRate?: number | null;
    presentDays?: number;
    totalAttendanceDays?: number;
    coursesCount?: number;
    pendingTasksCount?: number;
    examsCount?: number;
    academicStanding?: string | null;
    healthRecord?: any;
    transportAssignment?: any;
  }>({});

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return { text: "Good morning", icon: "☀️" };
    if (hour < 18) return { text: "Good afternoon", icon: "🌤️" };
    return { text: "Good evening", icon: "🌙" };
  }, []);

  useEffect(() => {
    if (user?.id) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      if (user?.id) {
        const [statsRes, assignRes, reportsRes, annRes] = await Promise.allSettled([
          axios.get(`/api/analytics/student-stats/${user.id}`),
          axios.get("/api/assignments"),
          axios.get(`/api/grade-reports/student/${user.id}`),
          axios.get(`/api/announcements/user/${user.id}/student`)
        ]);

        if (statsRes.status === "fulfilled" && statsRes.value.data && !statsRes.value.data.error) {
          const d = statsRes.value.data;
          setLiveStudentStats(d);
          setSchedule(Array.isArray(d.schedule) ? d.schedule : []);
          setExams(Array.isArray(d.exams) ? d.exams : []);
        }

        if (assignRes.status === "fulfilled" && Array.isArray(assignRes.value.data)) {
          setTasks(
            assignRes.value.data.map((a: any, idx: number) => ({
              id: a.id?.toString() || `t${idx + 1}`,
              title: a.title,
              code: a.courseId || "COURSE",
              dueDate: a.dueDate || "TBD",
              points: a.maxPoints || 0
            }))
          );
        }

        if (reportsRes.status === "fulfilled" && Array.isArray(reportsRes.value.data)) {
          setResults(reportsRes.value.data);
        }

        if (annRes.status === "fulfilled" && Array.isArray(annRes.value.data)) {
          setAnnouncements(annRes.value.data.slice(0, 4));
        }
      }
    } catch (error) {
      console.error("Error fetching student dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const studentInfo = {
    name: liveStudentStats.displayName || user?.displayName || profile?.displayName || "Student",
    studentId: liveStudentStats.studentId || profile?.studentId || user?.id || "—",
    gradeLevel: liveStudentStats.gradeLevel || profile?.gradeLevel || "Not Assigned",
    stream: liveStudentStats.department || profile?.department || "General Track",
    advisor: liveStudentStats.advisorName || "Not Assigned",
    emergencyContact: liveStudentStats.emergencyContact || profile?.emergencyContact || "Not on file"
  };

  const chartData = useMemo(
    () =>
      results.map((r: any) => ({
        assessment: r.courseCode || r.courseName,
        score: Number(r.score) || 0
      })),
    [results]
  );

  const nextExam = exams[0] || null;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8 p-4 sm:p-6 md:p-8 max-w-7xl mx-auto min-h-screen font-sans"
    >
      {/* Hero Banner */}
      <motion.div
        variants={itemVariants}
        className="hero-banner relative overflow-hidden text-white p-7 sm:p-9 shadow-2xl"
      >
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-5">
            <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-indigo-500 via-blue-500 to-cyan-400 p-0.5 shrink-0">
              <div className="w-full h-full bg-slate-900/90 rounded-[14px] flex items-center justify-center text-white font-black text-2xl sm:text-3xl">
                {studentInfo.name.charAt(0)}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-sm font-medium text-indigo-300 flex items-center gap-1.5">
                  <span>{greeting.icon}</span> {greeting.text},
                </span>
                <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-200 border border-indigo-400/30">
                  {studentInfo.gradeLevel}
                </span>
                {liveStudentStats.academicStanding && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                    <Flame size={12} />
                    {liveStudentStats.academicStanding}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
                {studentInfo.name}
              </h1>

              <div className="flex items-center gap-2.5 text-xs text-slate-300/90 flex-wrap">
                <span className="font-mono bg-white/10 px-2 py-0.5 rounded text-white/90">{studentInfo.studentId}</span>
                <span>•</span>
                <span className="text-indigo-200">{studentInfo.stream}</span>
                <span>•</span>
                <span>Advisor: {studentInfo.advisor}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate("/dashboard/schedule")}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-400 hover:to-blue-500 text-white font-bold text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <Calendar size={16} />
            <span>Class Schedule</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pt-4 border-t border-white/10 relative z-10">
          <HeroQuickLink icon={<Calendar size={14} />} label="Timetable" path="/dashboard/schedule" />
          <HeroQuickLink icon={<FileText size={14} />} label="Exams" path="/dashboard/exams" />
          <HeroQuickLink icon={<BookOpen size={14} />} label="Assignments" path="/dashboard/assignments" />
          <HeroQuickLink icon={<Award size={14} />} label="Grades" path="/dashboard/grades" />
          <HeroQuickLink icon={<Bus size={14} />} label="Transport" path="/dashboard/transportation" />
          <HeroQuickLink icon={<LibraryIcon size={14} />} label="Library" path="/dashboard/library" />
          <HeroQuickLink icon={<CreditCard size={14} />} label="Fees" path="/dashboard/fees" />
        </div>
      </motion.div>

      {/* 5 Real KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPIStatCard
          label="Cumulative Average"
          value={loading ? "…" : liveStudentStats.averageScore !== null && liveStudentStats.averageScore !== undefined ? `${liveStudentStats.averageScore}%` : "No Grades"}
          sub={liveStudentStats.gpa !== null && liveStudentStats.gpa !== undefined ? `GPA: ${liveStudentStats.gpa}` : "No GPA recorded"}
          color="indigo"
          icon={<Star />}
          onClick={() => navigate("/dashboard/grades")}
        />
        <KPIStatCard
          label="Attendance Rate"
          value={loading ? "…" : liveStudentStats.attendanceRate !== null && liveStudentStats.attendanceRate !== undefined ? `${liveStudentStats.attendanceRate}%` : "0 Records"}
          sub={liveStudentStats.totalAttendanceDays ? `${liveStudentStats.presentDays} of ${liveStudentStats.totalAttendanceDays} days` : "No attendance logged"}
          color="emerald"
          icon={<CheckCircle2 />}
          onClick={() => navigate("/dashboard/attendance")}
        />
        <KPIStatCard
          label="Published Courses"
          value={loading ? "…" : (liveStudentStats.coursesCount ?? results.length).toString()}
          sub="Approved Grade Reports"
          color="blue"
          icon={<BookOpen />}
          onClick={() => navigate("/dashboard/grades")}
        />
        <KPIStatCard
          label="Active Assignments"
          value={loading ? "…" : (liveStudentStats.pendingTasksCount ?? tasks.length).toString()}
          sub={tasks[0] ? `Next: ${tasks[0].title}` : "No pending tasks"}
          color="amber"
          icon={<Clock />}
          onClick={() => navigate("/dashboard/assignments")}
        />
        <KPIStatCard
          label="Transportation"
          value={loading ? "…" : liveStudentStats.transportAssignment?.routeName || "Unassigned"}
          sub={liveStudentStats.transportAssignment ? `Stop: ${liveStudentStats.transportAssignment.stopName}` : "No bus assignment"}
          color="violet"
          icon={<Bus />}
          onClick={() => navigate("/dashboard/transportation")}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-12 gap-6 sm:gap-7 items-start">
        <div className="col-span-12 lg:col-span-8 space-y-7">
          {/* Performance Chart */}
          <motion.div variants={itemVariants} className="card p-6 sm:p-7">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
              <span className="p-2 rounded-xl bg-indigo-50 text-indigo-600"><TrendingUp size={18} /></span>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Approved Assessment Scores</h3>
                <p className="text-xs text-slate-500">Scores across your published Grade Reports in MySQL</p>
              </div>
            </div>

            <div className="h-64 w-full mt-5 flex items-center justify-center">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="assessment" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
                    <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="score" name="Score (%)" stroke="#4f46e5" strokeWidth={2.5} fill="#4f46e5" fillOpacity={0.15} />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-center text-slate-400 text-xs">
                  No published grade reports available in your record yet.
                </div>
              )}
            </div>
          </motion.div>

          {/* Timetable */}
          <motion.div variants={itemVariants} className="card p-6 sm:p-7">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">Class Schedule</h3>
              <button onClick={() => navigate("/dashboard/schedule")} className="text-xs font-bold text-indigo-600 cursor-pointer flex items-center gap-1">
                <span>Full Timetable</span> <ArrowRight size={13} />
              </button>
            </div>
            {schedule.length > 0 ? (
              <div className="space-y-3">
                {schedule.map((item: any, idx: number) => (
                  <div key={idx} className="p-4 rounded-2xl border border-slate-100 bg-white flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{item.courseId}</h4>
                      <p className="text-xs text-slate-500">{item.dayOfWeek} • {item.room}</p>
                    </div>
                    <span className="text-xs font-semibold text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                      {item.startTime} – {item.endTime}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-10 text-center text-slate-400 text-xs">No class periods scheduled in database yet.</div>
            )}
          </motion.div>

          {/* Course Grade List */}
          <motion.div variants={itemVariants} className="card overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Published Grade Reports</h3>
              <button onClick={() => navigate("/dashboard/grades")} className="text-xs font-bold text-indigo-600 cursor-pointer flex items-center gap-1">
                <span>View All</span> <ArrowRight size={13} />
              </button>
            </div>
            <div className="p-4 sm:p-5 divide-y divide-slate-100">
              {results.length > 0 ? (
                results.map((r: any, idx: number) => (
                  <div key={r.id || idx} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{r.courseName || r.courseId}</h4>
                      <p className="text-xs text-slate-500">{r.courseCode || r.courseId} • {r.semester}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-indigo-600">{r.score}%</span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700">{r.grade}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-10 text-center text-slate-400 text-xs">No published course grades found in MySQL yet.</div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* Upcoming Exam */}
          <motion.div variants={itemVariants} className="rounded-3xl bg-slate-950 p-6 text-white shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300">
                Examinations
              </span>
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <ShieldCheck size={14} /> {exams.length} Scheduled
              </span>
            </div>
            {nextExam ? (
              <div className="space-y-2 text-xs">
                <h3 className="text-lg font-black text-white">{nextExam.title}</h3>
                <p className="text-slate-300">{nextExam.courseId} • {nextExam.date} ({nextExam.durationMinutes} mins)</p>
              </div>
            ) : (
              <p className="text-xs text-slate-400 py-2">No upcoming exams recorded in the database.</p>
            )}
            <button
              onClick={() => navigate("/dashboard/exams")}
              className="mt-4 w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs cursor-pointer"
            >
              Open Exam Portal
            </button>
          </motion.div>

          {/* Assignments */}
          <motion.div variants={itemVariants} className="card p-5">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-amber-600" />
                <h4 className="text-sm font-bold text-slate-900">Assignments</h4>
              </div>
              <button onClick={() => navigate("/dashboard/assignments")} className="text-[11px] font-bold text-indigo-600 cursor-pointer">
                All
              </button>
            </div>
            {tasks.length > 0 ? (
              <div className="space-y-2.5">
                {tasks.slice(0, 4).map((t) => (
                  <div key={t.id} onClick={() => navigate("/dashboard/assignments")} className="p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                    <span className="text-[10px] font-bold text-slate-400">{t.code} • {t.points} Pts</span>
                    <h5 className="text-xs font-bold text-slate-900 mt-0.5">{t.title}</h5>
                    <span className="text-[11px] text-slate-500">{t.dueDate}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 py-4 text-center">No active assignments in database.</p>
            )}
          </motion.div>

          {/* Real Announcements */}
          <motion.div variants={itemVariants} className="card p-5">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Megaphone size={16} className="text-blue-600" />
                <h4 className="text-sm font-bold text-slate-900">Campus Notices</h4>
              </div>
              <button onClick={() => navigate("/dashboard/announcements")} className="text-[11px] font-bold text-blue-600 cursor-pointer">
                All Notices
              </button>
            </div>
            {announcements.length > 0 ? (
              <div className="space-y-2.5">
                {announcements.map((ann: any, idx: number) => (
                  <div key={ann.id || idx} onClick={() => navigate("/dashboard/announcements")} className="p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                    <h5 className="text-xs font-bold text-slate-900 line-clamp-1">{ann.title}</h5>
                    <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">{ann.content}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 py-4 text-center">No campus notices posted.</p>
            )}
          </motion.div>

          {/* Emergency & Health Pass */}
          <motion.div variants={itemVariants} className="bg-rose-50/60 rounded-3xl border border-rose-200/80 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Heart size={16} className="text-rose-600" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800">Emergency & Health Info</h4>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center bg-white/80 p-2.5 rounded-xl border border-rose-100">
                <span className="text-slate-500 font-medium">Blood Group</span>
                <span className="font-bold text-rose-700">{liveStudentStats.healthRecord?.bloodType || "Not on file"}</span>
              </div>
              <div className="flex justify-between items-center bg-white/80 p-2.5 rounded-xl border border-rose-100">
                <span className="text-slate-500 font-medium">Emergency Contact</span>
                <span className="font-bold text-slate-800">{studentInfo.emergencyContact}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function HeroQuickLink({ icon, label, path }: { icon: React.ReactNode; label: string; path: string }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(path)}
      className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all border border-white/10 cursor-pointer"
    >
      <span className="text-indigo-300">{icon}</span>
      <span className="truncate">{label}</span>
    </button>
  );
}

function KPIStatCard({ label, value, sub, color, icon, onClick }: any) {
  const iconBg =
    color === "blue" ? "bg-sky-50 text-[#0088cc]" :
    color === "emerald" ? "bg-emerald-50 text-emerald-600" :
    color === "violet" ? "bg-purple-50 text-purple-600" :
    color === "amber" ? "bg-amber-50 text-amber-600" : "bg-sky-50 text-[#0088cc]";

  return (
    <motion.div
      variants={itemVariants}
      onClick={onClick}
      className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:border-slate-200 transition-all cursor-pointer flex flex-col justify-between"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 leading-snug">{label}</p>
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 -mt-1 -mr-1", iconBg)}>
          {React.cloneElement(icon, { size: 18, strokeWidth: 2.2 })}
        </div>
      </div>
      <div className="mt-4">
        <h4 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">{value}</h4>
        <div className="mt-2 text-xs font-semibold text-slate-500 truncate">{sub}</div>
      </div>
    </motion.div>
  );
}
