import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Users,
  Clock,
  ChevronRight,
  Calendar,
  AlertTriangle,
  Award,
  CheckSquare,
  FileEdit,
  Megaphone,
  TrendingUp,
  FileText,
  Send,
  X,
  CheckCheck
} from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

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

interface TeachingScheduleItem {
  period: number;
  time: string;
  courseCode: string;
  subjectName: string;
  room: string;
  dayOfWeek: string;
}

interface CourseProgress {
  id: string;
  name: string;
  code: string;
  students: number;
  plannedLessons: number;
  completedLessons: number;
  status: "Ahead" | "On Track" | "Needs Attention";
  averageScore: number;
}

interface StrugglingStudent {
  id: string;
  name: string;
  studentId: string;
  section: string;
  subject: string;
  score: number;
  attendanceRate: number | null;
  concern: string;
  status: string;
}

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();

  const teacherName = user?.displayName || profile?.displayName || "Faculty Member";
  const [loading, setLoading] = useState(true);
  const [schedule, setSchedule] = useState<TeachingScheduleItem[]>([]);
  const [courses, setCourses] = useState<CourseProgress[]>([]);
  const [strugglingStudents, setStrugglingStudents] = useState<StrugglingStudent[]>([]);
  const [liveTeacherStats, setLiveTeacherStats] = useState<{
    studentsTaught: number;
    totalSchoolStudents: number;
    activeClasses: number;
    syllabusCompletion: number;
    classAverage: number | null;
    pendingGrades: number;
    approvedGrades: number;
    attendanceRate: number | null;
  }>({
    studentsTaught: 0,
    totalSchoolStudents: 0,
    activeClasses: 0,
    syllabusCompletion: 0,
    classAverage: null,
    pendingGrades: 0,
    approvedGrades: 0,
    attendanceRate: null
  });

  const [isInterveneModalOpen, setIsInterveneModalOpen] = useState(false);
  const [selectedStudentForIntervene, setSelectedStudentForIntervene] = useState<StrugglingStudent | null>(null);
  const [interventionType, setInterventionType] = useState<"Parent Alert" | "Remedial Class" | "Counseling Referral">("Parent Alert");
  const [interventionNote, setInterventionNote] = useState("");
  const [interveneSuccess, setInterveneSuccess] = useState(false);

  useEffect(() => {
    const teacherId = user?.id;
    if (!teacherId) return;

    setLoading(true);
    Promise.all([
      fetch(`/api/analytics/teacher-stats/${teacherId}`).then((r) => r.json()).catch(() => null),
      fetch(`/api/schedule/teacher/${teacherId}`).then((r) => r.json()).catch(() => [])
    ])
      .then(([statsData, scheduleData]) => {
        if (statsData && !statsData.error) {
          setLiveTeacherStats({
            studentsTaught: statsData.studentsTaught ?? 0,
            totalSchoolStudents: statsData.totalSchoolStudents ?? 0,
            activeClasses: statsData.activeClasses ?? 0,
            syllabusCompletion: statsData.syllabusCompletion ?? 0,
            classAverage: statsData.classAverage ?? null,
            pendingGrades: statsData.pendingGrades ?? 0,
            approvedGrades: statsData.approvedGrades ?? 0,
            attendanceRate: statsData.attendanceRate ?? null
          });
          setCourses(Array.isArray(statsData.courses) ? statsData.courses : []);
          setStrugglingStudents(Array.isArray(statsData.strugglingStudents) ? statsData.strugglingStudents : []);
        }
        if (Array.isArray(scheduleData)) {
          setSchedule(
            scheduleData.map((item: any, idx: number) => ({
              period: idx + 1,
              time: `${item.startTime} – ${item.endTime}`,
              courseCode: item.courseId || "COURSE",
              subjectName: item.courseId || "Assigned Course",
              room: item.room || "TBD",
              dayOfWeek: item.dayOfWeek || "Scheduled"
            }))
          );
        }
      })
      .finally(() => setLoading(false));
  }, [user]);

  const handleOpenIntervene = (student: StrugglingStudent) => {
    setSelectedStudentForIntervene(student);
    setInterventionType("Parent Alert");
    setInterventionNote(`Academic follow-up regarding ${student.subject} performance (Current score: ${student.score}%).`);
    setInterveneSuccess(false);
    setIsInterveneModalOpen(true);
  };

  const handleSubmitIntervention = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentForIntervene) return;
    setStrugglingStudents((prev) =>
      prev.map((s) =>
        s.id === selectedStudentForIntervene.id
          ? {
              ...s,
              status:
                interventionType === "Parent Alert"
                  ? "Parent Notified"
                  : interventionType === "Remedial Class"
                  ? "Remedial Scheduled"
                  : "Under Review"
            }
          : s
      )
    );
    setInterveneSuccess(true);
    setTimeout(() => {
      setIsInterveneModalOpen(false);
      setInterveneSuccess(false);
    }, 1200);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-8 p-1 sm:p-2 font-sans"
    >
      {/* Hero Banner */}
      <motion.div
        variants={itemVariants}
        className="rounded-3xl bg-[#0088cc] p-6 sm:p-8 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden"
      >
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
            Welcome back, {teacherName}!
          </h1>
          <p className="text-blue-100 text-sm sm:text-base font-normal mt-2">
            Live teaching summary: {liveTeacherStats.activeClasses} active course(s), {liveTeacherStats.pendingGrades} pending grade report(s).
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap relative z-10">
          <button
            onClick={() => navigate("/dashboard/attendance-management")}
            className="px-4 py-2.5 rounded-xl bg-white text-[#0088cc] font-bold text-xs shadow-xs hover:bg-blue-50 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <CheckSquare size={16} />
            <span>Take Attendance</span>
          </button>
          <button
            onClick={() => navigate("/dashboard/teacher/grades")}
            className="px-4 py-2.5 rounded-xl bg-white/15 text-white border border-white/20 font-bold text-xs hover:bg-white/25 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Award size={16} />
            <span>Enter Marks</span>
          </button>
          <button
            onClick={() => navigate("/dashboard/teacher/announcements")}
            className="px-4 py-2.5 rounded-xl bg-white/15 text-white border border-white/20 font-bold text-xs hover:bg-white/25 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Megaphone size={16} />
            <span>Post Notice</span>
          </button>
        </div>
      </motion.div>

      {/* Real DB KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <TeacherStatCard
          label="Graded Students"
          value={loading ? "…" : liveTeacherStats.studentsTaught}
          sub={`${liveTeacherStats.totalSchoolStudents} Total in School`}
          icon={<Users size={22} />}
          color="indigo"
          onClick={() => navigate("/dashboard/teacher/courses")}
        />
        <TeacherStatCard
          label="Assigned Periods"
          value={loading ? "…" : schedule.length}
          sub={schedule[0] ? `Next: ${schedule[0].time}` : "No schedule rows"}
          icon={<Clock size={22} />}
          color="blue"
          onClick={() => navigate("/dashboard/schedule")}
        />
        <TeacherStatCard
          label="Approval Progress"
          value={loading ? "…" : `${liveTeacherStats.syllabusCompletion}%`}
          sub={`${liveTeacherStats.approvedGrades} Approved • ${liveTeacherStats.pendingGrades} Pending`}
          icon={<BookOpen size={22} />}
          color="emerald"
          onClick={() => navigate("/dashboard/teacher/grades")}
        />
        <TeacherStatCard
          label="Submitted Avg"
          value={loading ? "…" : liveTeacherStats.classAverage !== null ? `${liveTeacherStats.classAverage}%` : "—"}
          sub={liveTeacherStats.attendanceRate !== null ? `${liveTeacherStats.attendanceRate}% Attendance` : "No attendance rows"}
          icon={<TrendingUp size={22} />}
          color="violet"
          onClick={() => navigate("/dashboard/teacher/grades")}
        />
        <TeacherStatCard
          label="Support Needed"
          value={loading ? "…" : strugglingStudents.length}
          sub="Score < 50% Flagged"
          icon={<AlertTriangle size={22} />}
          color="rose"
          onClick={() => {
            const el = document.getElementById("remedial-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        />
      </div>

      {/* Main Grid: Today's Schedule & Assigned Course Grade Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <motion.div
          variants={itemVariants}
          className="col-span-12 lg:col-span-7 card p-6 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100 flex-wrap">
              <div>
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <Calendar size={18} />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Teaching Schedule</h3>
                </div>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  Timetable records assigned to your account in MySQL
                </p>
              </div>
              <button
                onClick={() => navigate("/dashboard/schedule")}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1 cursor-pointer"
              >
                Full Timetable <ChevronRight size={14} />
              </button>
            </div>

            {schedule.length > 0 ? (
              <div className="space-y-3.5">
                {schedule.map((item) => (
                  <div
                    key={item.period}
                    className="p-4 sm:p-5 rounded-2xl border bg-white border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 flex flex-col items-center justify-center shrink-0 font-black">
                        <span className="text-[10px] uppercase font-bold leading-none">Period</span>
                        <span className="text-lg leading-tight">{item.period}</span>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700">
                            {item.dayOfWeek}
                          </span>
                          <span className="text-xs font-bold text-slate-600">{item.time}</span>
                          <span className="text-xs font-semibold text-slate-500">• {item.room}</span>
                        </div>
                        <h4 className="text-base font-black text-slate-900 tracking-tight">{item.subjectName}</h4>
                      </div>
                    </div>
                    <button
                      onClick={() => navigate("/dashboard/attendance-management")}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1"
                    >
                      <CheckSquare size={13} />
                      <span>Take Roll</span>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-slate-400 text-xs">
                No class schedule entries assigned to your teacher ID in the database yet.
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="col-span-12 lg:col-span-5 card p-6 sm:p-8 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <BookOpen size={18} />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Course Submissions</h3>
                </div>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  Approved vs submitted grade reports per course
                </p>
              </div>
              <button
                onClick={() => navigate("/dashboard/teacher/courses")}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1 cursor-pointer"
              >
                All Courses <ChevronRight size={14} />
              </button>
            </div>

            {courses.length > 0 ? (
              <div className="space-y-4">
                {courses.map((course) => {
                  const percent = course.plannedLessons > 0 ? Math.round((course.completedLessons / course.plannedLessons) * 100) : 0;
                  return (
                    <div key={course.id} className="p-4 rounded-2xl border border-slate-100 bg-slate-50/40 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md mr-2">
                            {course.code}
                          </span>
                          <span className="text-xs font-bold text-slate-900">{course.name}</span>
                          <p className="text-[11px] text-slate-500 mt-1">
                            {course.students} Student(s) • Average: <strong>{course.averageScore}%</strong>
                          </p>
                        </div>
                        <span className="px-2 py-0.5 rounded-lg text-[10px] font-black uppercase bg-blue-50 text-blue-700">
                          {course.status}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-indigo-600" style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-12 text-center text-slate-400 text-xs">
                No courses or grade reports recorded for your account yet.
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Remedial Section */}
      <motion.div
        variants={itemVariants}
        id="remedial-section"
        className="card p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <AlertTriangle size={18} />
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">
                Academic Intervention Flags
              </h3>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Students from your database grade reports scoring below 50%
            </p>
          </div>
          <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-bold">
            {strugglingStudents.length} Flagged
          </span>
        </div>

        {strugglingStudents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {strugglingStudents.map((student) => (
              <div key={student.id} className="p-5 rounded-2xl border border-slate-200/80 bg-slate-50/30 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base font-black text-slate-900">{student.name}</h4>
                      <p className="text-xs text-slate-400">{student.studentId} • {student.section}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-lg text-[10px] font-black uppercase bg-rose-50 text-rose-700">
                      {student.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 bg-white p-3 rounded-xl border border-slate-100 text-xs">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Score</span>
                      <span className="text-base font-black text-rose-600">{student.score}%</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Attendance</span>
                      <span className="text-base font-black text-slate-800">
                        {student.attendanceRate !== null ? `${student.attendanceRate}%` : "N/A"}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600">{student.concern}</p>
                </div>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-400">{student.subject}</span>
                  <button
                    onClick={() => handleOpenIntervene(student)}
                    className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Send size={12} />
                    <span>Take Action</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center text-slate-400 text-xs">
            No students scoring below 50% in your submitted grade reports.
          </div>
        )}
      </motion.div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <QuickActionButton icon={<CheckSquare size={20} />} title="Attendance Roll" desc="Daily register" color="indigo" onClick={() => navigate("/dashboard/attendance-management")} />
        <QuickActionButton icon={<Award size={20} />} title="Enter Marks" desc="Grade submissions" color="emerald" onClick={() => navigate("/dashboard/teacher/grades")} />
        <QuickActionButton icon={<FileEdit size={20} />} title="Homework" desc="Publish & score tasks" color="amber" onClick={() => navigate("/dashboard/assignments")} />
        <QuickActionButton icon={<FileText size={20} />} title="Exam Blueprints" desc="Create test papers" color="violet" onClick={() => navigate("/dashboard/teacher/create-exam")} />
        <QuickActionButton icon={<Megaphone size={20} />} title="Announcements" desc="Class notices" color="rose" onClick={() => navigate("/dashboard/teacher/announcements")} />
        <QuickActionButton icon={<BookOpen size={20} />} title="Teaching Hub" desc="Resources" color="blue" onClick={() => navigate("/dashboard/resources")} />
      </div>

      {/* Intervention Modal */}
      {isInterveneModalOpen && selectedStudentForIntervene && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h3 className="text-lg font-black text-slate-900">Academic Intervention</h3>
                <p className="text-xs text-slate-500">{selectedStudentForIntervene.name}</p>
              </div>
              <button onClick={() => setIsInterveneModalOpen(false)} className="p-2 hover:bg-slate-200/60 rounded-xl cursor-pointer">
                <X size={18} className="text-slate-500" />
              </button>
            </div>
            <form onSubmit={handleSubmitIntervention} className="p-6 space-y-4">
              <div className="grid grid-cols-3 gap-2">
                {(["Parent Alert", "Remedial Class", "Counseling Referral"] as const).map((type) => (
                  <button
                    type="button"
                    key={type}
                    onClick={() => setInterventionType(type)}
                    className={cn(
                      "py-2.5 px-2 rounded-xl text-xs font-black cursor-pointer",
                      interventionType === type ? "bg-indigo-600 text-white" : "bg-slate-50 border border-slate-200 text-slate-600"
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>
              <textarea
                rows={4}
                required
                value={interventionNote}
                onChange={(e) => setInterventionNote(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs outline-none"
              />
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setIsInterveneModalOpen(false)} className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-black text-xs cursor-pointer flex items-center justify-center gap-1.5">
                  {interveneSuccess ? <><CheckCheck size={16} /> Dispatched</> : "Dispatch Intervention"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function TeacherStatCard({ label, value, sub, icon, color = "indigo", onClick }: any) {
  const iconBg =
    color === "blue" ? "bg-sky-50 text-[#0088cc]" :
    color === "emerald" ? "bg-emerald-50 text-emerald-600" :
    color === "violet" ? "bg-purple-50 text-purple-600" :
    color === "rose" ? "bg-rose-50 text-rose-600" : "bg-sky-50 text-[#0088cc]";

  return (
    <motion.div
      variants={itemVariants}
      onClick={onClick}
      className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:border-slate-200 transition-all cursor-pointer group flex flex-col justify-between"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 leading-snug">{label}</p>
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 -mt-1 -mr-1", iconBg)}>
          {React.cloneElement(icon, { size: 18, strokeWidth: 2.2 })}
        </div>
      </div>
      <div className="mt-4">
        <h4 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">{value}</h4>
        <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <span className="truncate">{sub}</span>
        </div>
      </div>
    </motion.div>
  );
}

function QuickActionButton({ icon, title, desc, color, onClick }: any) {
  const colors: Record<string, string> = {
    indigo: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
    emerald: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
    amber: "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white",
    violet: "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
    rose: "bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white",
    blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white"
  };

  return (
    <button
      onClick={onClick}
      className="p-5 rounded-[28px] bg-white border border-slate-200/80 hover:border-slate-300 shadow-sm hover:shadow-md transition-all text-left group cursor-pointer active:scale-95 flex flex-col justify-between"
    >
      <div className={cn("w-11 h-11 rounded-2xl flex items-center justify-center transition-all mb-3", colors[color] || colors.indigo)}>
        {icon}
      </div>
      <div>
        <h4 className="text-sm font-black text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight">{title}</h4>
        <p className="text-[10px] font-medium text-slate-400 mt-0.5 leading-snug line-clamp-1">{desc}</p>
      </div>
    </button>
  );
}
