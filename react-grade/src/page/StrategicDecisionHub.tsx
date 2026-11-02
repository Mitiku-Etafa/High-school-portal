import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Target,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Users,
  BookOpen,
  Calendar,
  ShieldAlert,
  ArrowRight,
  Clock,
  Sparkles,
  Filter,
  Search,
  Award,
  School,
  BarChart3,
  Layers,
  UserCheck,
  Flame,
  Activity,
  ChevronRight,
  PhoneCall,
  FileCheck,
  ArrowUpRight,
  GraduationCap,
  PieChart,
  UserX,
  Compass,
  AlertCircle
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";
import { cn } from "../lib/utils";

// 1. Grade 12 vs Other Grades Performance Trajectory Data
const GRADE_TREND_DATA = [
  { term: "Term 1 (Quiz 1)", grade9: 82, grade10: 84, grade11: 79, grade12: 86 },
  { term: "Term 1 (Midterm)", grade9: 80, grade10: 82, grade11: 78, grade12: 81 },
  { term: "Term 1 (Final)", grade9: 83, grade10: 85, grade11: 80, grade12: 78 },
  { term: "Term 2 (Quiz 1)", grade9: 84, grade10: 86, grade11: 81, grade12: 74 },
  { term: "Term 2 (Midterm)", grade9: 85, grade10: 87, grade11: 82, grade12: 71 },
];

// 2. Subject Pass Rates for Grade 12 (identifying the bottleneck)
const SUBJECT_PASS_RATES = [
  { subject: "History", passRate: 94, stream: "Social", students: 120, status: "Good" },
  { subject: "Geography", passRate: 91, stream: "Social", students: 120, status: "Good" },
  { subject: "English", passRate: 88, stream: "Common", students: 240, status: "Good" },
  { subject: "Economics", passRate: 85, stream: "Social", students: 120, status: "Watch" },
  { subject: "Biology", passRate: 78, stream: "Natural", students: 120, status: "Watch" },
  { subject: "Chemistry", passRate: 72, stream: "Natural", students: 120, status: "Warning" },
  { subject: "Mathematics", passRate: 64, stream: "Common", students: 240, status: "Critical" },
  { subject: "Physics", passRate: 58, stream: "Natural", students: 120, status: "Critical" },
];

// 3. Day of Week Attendance Drops
const ATTENDANCE_PATTERNS = [
  { day: "Monday", attendance: 86, absentRate: 14, unexcused: 48, note: "High transport/bus delay" },
  { day: "Tuesday", attendance: 96, absentRate: 4, unexcused: 12, note: "Peak attendance" },
  { day: "Wednesday", attendance: 95, absentRate: 5, unexcused: 16, note: "Stable" },
  { day: "Thursday", attendance: 94, absentRate: 6, unexcused: 18, note: "Stable" },
  { day: "Friday", attendance: 88, absentRate: 12, unexcused: 39, note: "Drop after period 4" },
];

// 4. Syllabus Coverage Tracker (Target vs Actual)
interface SyllabusItem {
  id: string;
  subject: string;
  grade: number;
  section: string;
  teacher: string;
  targetChapter: number;
  currentChapter: number;
  totalChapters: number;
  lagWeeks: number;
  status: "On Schedule" | "Slight Lag" | "Critical Lag";
}

const SYLLABUS_DATA: SyllabusItem[] = [
  { id: "s1", subject: "Physics", grade: 12, section: "12A", teacher: "Mr. Daniel", targetChapter: 8, currentChapter: 5, totalChapters: 10, lagWeeks: 3, status: "Critical Lag" },
  { id: "s2", subject: "Mathematics", grade: 12, section: "12B", teacher: "Mr. Tesfaye", targetChapter: 9, currentChapter: 7, totalChapters: 12, lagWeeks: 2, status: "Slight Lag" },
  { id: "s3", subject: "Chemistry", grade: 12, section: "12A", teacher: "Mr. Solomon", targetChapter: 7, currentChapter: 5, totalChapters: 9, lagWeeks: 2, status: "Slight Lag" },
  { id: "s4", subject: "Biology", grade: 12, section: "12A", teacher: "Ms. Birtukan", targetChapter: 8, currentChapter: 8, totalChapters: 10, lagWeeks: 0, status: "On Schedule" },
  { id: "s5", subject: "English", grade: 12, section: "12A/B", teacher: "Ms. Almaz", targetChapter: 10, currentChapter: 10, totalChapters: 12, lagWeeks: 0, status: "On Schedule" },
  { id: "s6", subject: "History", grade: 12, section: "12C", teacher: "Ms. Birtukan", targetChapter: 7, currentChapter: 7, totalChapters: 8, lagWeeks: 0, status: "On Schedule" },
];

// 5. At-Risk / Early-Warning Students Roster
interface AtRiskStudent {
  id: string;
  name: string;
  studentId: string;
  grade: number;
  section: string;
  stream: "Natural" | "Social" | "General";
  attendanceRate: number;
  gpa: number;
  primaryRiskReason: string;
  failingSubjects: string[];
  riskLevel: "High" | "Moderate" | "Watchlist";
  referrals: number;
  recommendedAction: string;
}

const AT_RISK_STUDENTS: AtRiskStudent[] = [
  {
    id: "stu-1",
    name: "Yared Bekele",
    studentId: "STU-12A-041",
    grade: 12,
    section: "12A",
    stream: "Natural",
    attendanceRate: 72,
    gpa: 46.5,
    primaryRiskReason: "Chronic absence + Physics & Math failure",
    failingSubjects: ["Physics (41%)", "Mathematics (44%)"],
    riskLevel: "High",
    referrals: 3,
    recommendedAction: "Mandatory Remedial Physics & Parent Conference"
  },
  {
    id: "stu-2",
    name: "Hanan Mohammed",
    studentId: "STU-12A-088",
    grade: 12,
    section: "12A",
    stream: "Natural",
    attendanceRate: 88,
    gpa: 51.0,
    primaryRiskReason: "Sudden drop in Chemistry & Math",
    failingSubjects: ["Chemistry (48%)", "Mathematics (49%)"],
    riskLevel: "High",
    referrals: 2,
    recommendedAction: "Peer Tutoring & Academic Advisor Intervention"
  },
  {
    id: "stu-3",
    name: "Biruk Tadesse",
    studentId: "STU-10B-019",
    grade: 10,
    section: "10B",
    stream: "General",
    attendanceRate: 68,
    gpa: 48.0,
    primaryRiskReason: "Consecutive unexcused Monday absences",
    failingSubjects: ["General Physics (45%)", "English (50%)"],
    riskLevel: "High",
    referrals: 4,
    recommendedAction: "Counselor Referral & Home Contact"
  },
  {
    id: "stu-4",
    name: "Selamawit Girma",
    studentId: "STU-11A-032",
    grade: 11,
    section: "11A",
    stream: "Natural",
    attendanceRate: 84,
    gpa: 56.5,
    primaryRiskReason: "Struggling with calculus derivatives",
    failingSubjects: ["Mathematics (52%)"],
    riskLevel: "Moderate",
    referrals: 1,
    recommendedAction: "Targeted After-School Math Clinic"
  },
  {
    id: "stu-5",
    name: "Dawit Abebe",
    studentId: "STU-12B-015",
    grade: 12,
    section: "12B",
    stream: "Natural",
    attendanceRate: 79,
    gpa: 54.0,
    primaryRiskReason: "Low lab practical scores & attendance slip",
    failingSubjects: ["Physics (51%)", "Chemistry (53%)"],
    riskLevel: "Moderate",
    referrals: 2,
    recommendedAction: "Lab Catch-Up Session"
  },
  {
    id: "stu-6",
    name: "Marta Haile",
    studentId: "STU-10A-077",
    grade: 10,
    section: "10A",
    stream: "General",
    attendanceRate: 89,
    gpa: 61.0,
    primaryRiskReason: "Attendance slip in period 1 only",
    failingSubjects: ["Civics (58%)"],
    riskLevel: "Watchlist",
    referrals: 1,
    recommendedAction: "Morning Arrival Follow-up"
  }
];

export default function StrategicDecisionHub() {
  const navigate = useNavigate();

  // Active question / view tab matching the user's requirements
  const [activeTab, setActiveTab] = useState<
    "actions" | "grade12" | "atrisk" | "syllabus" | "attendance" | "targets"
  >("actions");

  // Filter states for At-Risk tab
  const [riskFilter, setRiskFilter] = useState<"All" | "High" | "Moderate" | "Watchlist">("All");
  const [gradeFilter, setGradeFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Action status state
  const [actionSuccessMessage, setActionSuccessMessage] = useState<string | null>(null);

  const handleExecuteAction = (actionTitle: string) => {
    setActionSuccessMessage(`Successfully triggered: "${actionTitle}". Action dispatched to departments.`);
    setTimeout(() => setActionSuccessMessage(null), 4500);
  };

  const filteredAtRiskStudents = useMemo(() => {
    return AT_RISK_STUDENTS.filter((stu) => {
      if (riskFilter !== "All" && stu.riskLevel !== riskFilter) return false;
      if (gradeFilter !== "All" && stu.grade.toString() !== gradeFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          stu.name.toLowerCase().includes(q) ||
          stu.studentId.toLowerCase().includes(q) ||
          stu.section.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [riskFilter, gradeFilter, searchQuery]);

  return (
    <div className="space-y-8 max-w-7xl mx-auto p-4 sm:p-6 md:p-8 font-sans">
      {/* Top Breadcrumb & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          <Link to="/dashboard" className="hover:text-blue-600 transition-colors">
            Dashboard
          </Link>
          <ChevronRight size={14} className="text-slate-400" />
          <span className="text-rose-600 font-bold">Strategic Decision Cockpit</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab("actions")}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold hover:bg-rose-100 transition-colors cursor-pointer"
          >
            <Sparkles size={14} className="text-rose-600" />
            <span>4 Priority Interventions Ready</span>
          </button>
        </div>
      </div>

      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 p-8 sm:p-10 text-white shadow-xl shadow-slate-900/10">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold uppercase tracking-wider mb-4 border border-rose-400/30">
            <Target size={14} />
            Strategic Decision Engine
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-3">
            Strategic Decision & Early-Warning Cockpit
          </h1>
          <p className="text-slate-300 text-base leading-relaxed">
            Data-driven intelligence answering vital leadership inquiries: Grade 12 matriculation bottlenecks,
            syllabus coverage lags, attendance leakages, and proactive student intervention triages.
          </p>
        </div>

        {/* Ambient Decorative Blurs */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-rose-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-20 bottom-0 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Success Notification Alert */}
      {actionSuccessMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-600" />
            <span>{actionSuccessMessage}</span>
          </div>
          <button onClick={() => setActionSuccessMessage(null)} className="text-emerald-700 hover:text-emerald-900">
            ✕
          </button>
        </div>
      )}

      {/* 2. THE 6 PRACTICAL QUESTIONS NAVIGATION BAR */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
          <Compass size={13} className="text-indigo-600" />
          <span>Core Leadership Decision Areas</span>
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          <QuestionTabButton
            active={activeTab === "actions"}
            onClick={() => setActiveTab("actions")}
            question="What to do next?"
            subtitle="Executive Action Checklist"
            badge="4 Pending"
            badgeColor="bg-rose-500 text-white"
          />
          <QuestionTabButton
            active={activeTab === "atrisk"}
            onClick={() => setActiveTab("atrisk")}
            question="Who needs support?"
            subtitle="At-Risk Student Telemetry"
            badge="6 Students"
            badgeColor="bg-amber-100 text-amber-800"
          />
          <QuestionTabButton
            active={activeTab === "grade12"}
            onClick={() => setActiveTab("grade12")}
            question="Why are results dropping?"
            subtitle="Grade 12 Bottlenecks"
            badge="-7.2% Physics"
            badgeColor="bg-rose-100 text-rose-800"
          />
          <QuestionTabButton
            active={activeTab === "syllabus"}
            onClick={() => setActiveTab("syllabus")}
            question="Is syllabus on track?"
            subtitle="Lesson Plan Coverage"
            badge="1 Critical Lag"
            badgeColor="bg-amber-100 text-amber-800"
          />
          <QuestionTabButton
            active={activeTab === "attendance"}
            onClick={() => setActiveTab("attendance")}
            question="Why absent frequently?"
            subtitle="Attendance Hotspots"
            badge="Monday Drop"
            badgeColor="bg-blue-100 text-blue-800"
          />
          <QuestionTabButton
            active={activeTab === "targets"}
            onClick={() => setActiveTab("targets")}
            question="Meeting annual targets?"
            subtitle="Annual Strategic KPIs"
            badge="87.2% / 90%"
            badgeColor="bg-emerald-100 text-emerald-800"
          />
        </div>
      </div>

      {/* 3. DYNAMIC CONTENT PANELS */}

      {/* VIEW A: "WHAT SHOULD THE PRINCIPAL DO NEXT?" */}
      {activeTab === "actions" && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-slate-900 to-indigo-950 p-6 sm:p-7 rounded-3xl text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-rose-500/30 text-rose-300 border border-rose-400/30">
                  Priority Action Engine
                </span>
                <h2 className="text-xl sm:text-2xl font-black mt-2">
                  What Should the Principal Do Next?
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                  These 4 recommended interventions are generated from live correlation of exam scores, teacher lesson coverage, and attendance leakage.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Decision Ready</span>
                  <span className="text-xl font-black text-emerald-400">4 Interventions</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ActionCard
              priority="CRITICAL"
              priorityColor="border-l-rose-600 bg-rose-50/20"
              title="Grade 12 Physics Syllabus Deficit"
              problem="Grade 12 Natural Science Physics is 3 weeks behind syllabus schedule. Final national matriculation exam is in 10 weeks."
              recommendation="Schedule 3 consecutive Saturday intensive catch-up sessions with Mr. Daniel & approve extra lab hours."
              actionLabel="Approve Remedial Catch-Up Plan"
              onAction={() => handleExecuteAction("Approved Saturday Intensive Physics Sessions for Grade 12")}
            />

            <ActionCard
              priority="URGENT"
              priorityColor="border-l-amber-500 bg-amber-50/20"
              title="Mathematics Fail Rate in Section 10B"
              problem="18 students in Grade 10B scored under 50% on Coordinate Geometry. Section average is 14% lower than Section 10A."
              recommendation="Mandate 2 weeks of peer tutoring and hold a departmental curriculum review with Mr. Tesfaye."
              actionLabel="Deploy Peer Tutoring & Dept Review"
              onAction={() => handleExecuteAction("Dispatched Math Review & Peer Tutoring to Section 10B")}
            />

            <ActionCard
              priority="ATTENDANCE"
              priorityColor="border-l-blue-600 bg-blue-50/20"
              title="Monday Period 1 Chronic Absenteeism"
              problem="Unexcused Monday morning absences exceed 14% school-wide, primarily concentrated on Route 14 bus commuters."
              recommendation="Notify Transportation Coordinator to adjust Route 14 morning departure from 06:45 AM to 06:30 AM."
              actionLabel="Dispatch Route 14 Adjustment"
              onAction={() => handleExecuteAction("Requested Bus Route 14 Schedule Shift to 06:30 AM")}
            />

            <ActionCard
              priority="PARENTAL"
              priorityColor="border-l-purple-600 bg-purple-50/20"
              title="6 Students Flagged for Severe Dropout Risk"
              problem="6 students exhibit combined attendance under 75% and multiple failing scores with 2+ teacher referrals."
              recommendation="Issue immediate automated parent meeting summons and assign each student to an academic mentor."
              actionLabel="Summon Parent Conference & Mentors"
              onAction={() => handleExecuteAction("Triggered Parent Meeting Summons for 6 High-Risk Students")}
            />
          </div>
        </div>
      )}

      {/* VIEW B: "WHICH STUDENTS NEED SUPPORT?" (AT-RISK TELEMETRY) */}
      {activeTab === "atrisk" && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">
                Early-Warning & At-Risk Student Directory
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Students flagged for immediate intervention based on low attendance, falling assessment points, and teacher referrals.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-xl bg-rose-50 text-rose-700 text-xs font-black border border-rose-200">
                3 High Risk
              </span>
              <span className="px-3 py-1 rounded-xl bg-amber-50 text-amber-700 text-xs font-black border border-amber-200">
                2 Moderate
              </span>
              <span className="px-3 py-1 rounded-xl bg-blue-50 text-blue-700 text-xs font-black border border-blue-200">
                1 Watchlist
              </span>
            </div>
          </div>

          {/* Filters & Search */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              <span className="text-xs font-bold text-slate-400 mr-1">Risk:</span>
              {(["All", "High", "Moderate", "Watchlist"] as const).map((level) => (
                <button
                  key={level}
                  onClick={() => setRiskFilter(level)}
                  className={cn(
                    "px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap",
                    riskFilter === level
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  )}
                >
                  {level}
                </button>
              ))}

              <span className="text-xs font-bold text-slate-400 ml-2 mr-1">Grade:</span>
              {(["All", "10", "11", "12"] as const).map((g) => (
                <button
                  key={g}
                  onClick={() => setGradeFilter(g)}
                  className={cn(
                    "px-2.5 py-1 rounded-xl text-xs font-bold transition cursor-pointer",
                    gradeFilter === g
                      ? "bg-slate-900 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  )}
                >
                  {g === "All" ? "All" : `G${g}`}
                </button>
              ))}
            </div>

            <div className="relative sm:w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search student or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition"
              />
            </div>
          </div>

          {/* Students List Table */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
              {filteredAtRiskStudents.map((student) => (
                <div
                  key={student.id}
                  className="p-5 sm:p-6 hover:bg-slate-50/70 transition flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm shrink-0",
                        student.riskLevel === "High"
                          ? "bg-rose-100 text-rose-700 border border-rose-200"
                          : student.riskLevel === "Moderate"
                          ? "bg-amber-100 text-amber-700 border border-amber-200"
                          : "bg-blue-100 text-blue-700 border border-blue-200"
                      )}
                    >
                      {student.riskLevel === "High" ? "ALERT" : student.riskLevel === "Moderate" ? "WARN" : "WATCH"}
                    </div>

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-black text-slate-900 text-base">{student.name}</h4>
                        <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          {student.studentId}
                        </span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                          Grade {student.grade} ({student.section}) • {student.stream}
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-rose-700 mt-1 flex items-center gap-1.5">
                        <AlertCircle size={13} />
                        <span>Trigger: {student.primaryRiskReason}</span>
                      </p>

                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-1.5 flex-wrap">
                        <span>Attendance: <strong className={student.attendanceRate < 80 ? "text-rose-600 font-bold" : "text-slate-700"}>{student.attendanceRate}%</strong></span>
                        <span>•</span>
                        <span>Current GPA: <strong className={student.gpa < 50 ? "text-rose-600 font-bold" : "text-slate-700"}>{student.gpa}%</strong></span>
                        <span>•</span>
                        <span>Failing: {student.failingSubjects.join(", ")}</span>
                        <span>•</span>
                        <span>Referrals: <strong>{student.referrals} Staff Reports</strong></span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 lg:self-center pl-16 lg:pl-0">
                    <div className="text-right hidden xl:block mr-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Recommended Action</p>
                      <p className="text-xs font-bold text-slate-800">{student.recommendedAction}</p>
                    </div>

                    <button
                      onClick={() => handleExecuteAction(`Assigned remedial classes to ${student.name}`)}
                      className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs shadow-xs transition cursor-pointer"
                    >
                      Assign Remedial
                    </button>
                    <button
                      onClick={() => handleExecuteAction(`Scheduled parent conference for ${student.name}`)}
                      className="px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-bold text-xs transition cursor-pointer"
                    >
                      Parent Contact
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW C: "WHY ARE GRADE 12 RESULTS DECLINING?" */}
      {activeTab === "grade12" && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  Longitudinal Performance: Grade 12 vs. Other Grades
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Visualizing where Grade 12 academic trajectory diverges from Grades 9–11.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-xl border border-rose-200 flex items-center gap-1">
                  <TrendingDown size={14} /> -15.1% Drop in G12 since Term 1
                </span>
              </div>
            </div>

            <div className="h-72 w-full mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={GRADE_TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="term" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
                  <YAxis domain={[60, 100]} axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#0f172a", borderRadius: "12px", border: "none", color: "#fff", fontSize: "12px" }}
                  />
                  <Legend />
                  <Area type="monotone" dataKey="grade12" name="Grade 12 (Critical)" stroke="#e11d48" strokeWidth={3} fill="#e11d48" fillOpacity={0.15} />
                  <Area type="monotone" dataKey="grade11" name="Grade 11" stroke="#3b82f6" strokeWidth={2} fill="#3b82f6" fillOpacity={0.05} />
                  <Area type="monotone" dataKey="grade10" name="Grade 10" stroke="#10b981" strokeWidth={2} fill="#10b981" fillOpacity={0.05} />
                  <Area type="monotone" dataKey="grade9" name="Grade 9" stroke="#6366f1" strokeWidth={2} fill="#6366f1" fillOpacity={0.05} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Subject-Level Bottlenecks */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm">
            <h4 className="text-base font-bold text-slate-900 tracking-tight mb-1">
              Grade 12 Subject Pass Rates (Identifying the Bottlenecks)
            </h4>
            <p className="text-xs text-slate-500 mb-5">
              The root cause of the Grade 12 decline is isolated to Natural Science subjects (Physics at 58% and Mathematics at 64%).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {SUBJECT_PASS_RATES.map((subj) => (
                <div
                  key={subj.subject}
                  className={cn(
                    "p-4 rounded-2xl border transition-all",
                    subj.status === "Critical"
                      ? "border-rose-300 bg-rose-50/40"
                      : subj.status === "Warning"
                      ? "border-amber-300 bg-amber-50/40"
                      : "border-slate-100 bg-white"
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-sm text-slate-900">{subj.subject}</span>
                    <span
                      className={cn(
                        "text-[10px] font-black uppercase px-2 py-0.5 rounded",
                        subj.status === "Critical"
                          ? "bg-rose-100 text-rose-800"
                          : subj.status === "Warning"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-emerald-100 text-emerald-800"
                      )}
                    >
                      {subj.status}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between mt-3">
                    <span className="text-2xl font-black text-slate-900">{subj.passRate}%</span>
                    <span className="text-xs text-slate-500 font-medium">{subj.stream} Stream</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2.5 overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        subj.passRate < 60 ? "bg-rose-600" : subj.passRate < 75 ? "bg-amber-500" : "bg-emerald-500"
                      )}
                      style={{ width: `${subj.passRate}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW D: "ARE TEACHERS COVERING THE PLANNED SYLLABUS?" */}
      {activeTab === "syllabus" && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">
                Curriculum & Lesson Coverage Pacing Tracker
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Monitoring department chapter progress against national matriculation examination targets.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold border border-rose-200">
                1 Subject at Critical Lag
              </span>
              <span className="px-3 py-1 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                3 Subjects on Schedule
              </span>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
            <div className="p-4 sm:p-5 divide-y divide-slate-100">
              {SYLLABUS_DATA.map((item) => {
                const percent = Math.round((item.currentChapter / item.totalChapters) * 100);
                const targetPercent = Math.round((item.targetChapter / item.totalChapters) * 100);

                return (
                  <div key={item.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={cn(
                          "w-11 h-11 rounded-2xl flex items-center justify-center font-black text-xs shrink-0",
                          item.status === "Critical Lag"
                            ? "bg-rose-100 text-rose-700"
                            : item.status === "Slight Lag"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-emerald-100 text-emerald-700"
                        )}
                      >
                        {item.grade}th
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-slate-900 text-sm">{item.subject} (Section {item.section})</h4>
                          <span
                            className={cn(
                              "text-[10px] font-black uppercase px-2 py-0.5 rounded-md",
                              item.status === "Critical Lag"
                                ? "bg-rose-100 text-rose-700"
                                : item.status === "Slight Lag"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-emerald-100 text-emerald-700"
                            )}
                          >
                            {item.status} ({item.lagWeeks > 0 ? `-${item.lagWeeks} Wks` : "On Track"})
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Faculty: <span className="font-medium text-slate-700">{item.teacher}</span> • Current: Chapter {item.currentChapter} of {item.totalChapters} (Target: Ch {item.targetChapter})
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 pl-15 md:pl-0">
                      <div className="w-36 sm:w-48">
                        <div className="flex justify-between text-[11px] font-bold text-slate-600 mb-1">
                          <span>{percent}% Completed</span>
                          <span className="text-slate-400">Target: {targetPercent}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div
                            className={cn(
                              "h-full rounded-full transition-all duration-500",
                              item.status === "Critical Lag" ? "bg-rose-600" : item.status === "Slight Lag" ? "bg-amber-500" : "bg-emerald-500"
                            )}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>

                      <button
                        onClick={() => handleExecuteAction(`Approved extra periods for ${item.subject} (${item.teacher})`)}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold hover:bg-slate-50 text-slate-700 transition cursor-pointer"
                      >
                        Adjust Schedule
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* VIEW E: "WHY ARE STUDENTS ABSENT FREQUENTLY?" */}
      {activeTab === "attendance" && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">
              Day-of-Week Absenteeism Patterns
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 mb-6">
              Analyzing unexcused absences by day to identify systemic root causes (transit delays vs period-skipping).
            </p>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ATTENDANCE_PATTERNS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} />
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderRadius: "12px", border: "none", color: "#fff", fontSize: "12px" }} />
                  <Legend />
                  <Bar dataKey="unexcused" name="Unexcused Absence Count" fill="#e11d48" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="absentRate" name="Absence Rate (%)" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-3xl bg-rose-50/60 border border-rose-200 text-xs space-y-2">
              <h4 className="font-black text-rose-900 text-sm flex items-center gap-1.5">
                <AlertTriangle size={15} /> Monday Lateness & Absence Spike
              </h4>
              <p className="text-rose-800 leading-relaxed">
                48 unexcused absences recorded on Mondays. 72% of these students are assigned to School Bus Route 14. Adjusting morning transport pickup will recover approximately 34 student attendance hours weekly.
              </p>
            </div>

            <div className="p-5 rounded-3xl bg-amber-50/60 border border-amber-200 text-xs space-y-2">
              <h4 className="font-black text-amber-900 text-sm flex items-center gap-1.5">
                <Clock size={15} /> Friday Afternoon Skip Pattern
              </h4>
              <p className="text-amber-800 leading-relaxed">
                Period 6 and 7 on Fridays experience a 22% drop compared to morning periods. Recommend switching high-engagement subjects (PE and STEM Clubs) to Friday afternoons to incentivize full-day attendance.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* VIEW F: "IS THE SCHOOL MEETING ITS ANNUAL TARGETS?" */}
      {activeTab === "targets" && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm">
            <h2 className="text-xl font-black text-slate-900 tracking-tight">
              Annual School Improvement Plan (SIP) Goals vs. Actuals
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 mb-6">
              Evaluation of annual school milestones aligned with Ethiopian Ministry of Education standards.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TargetCard
                title="Grade 12 National Exam Pass Rate"
                target="90.0%"
                actual="87.2%"
                status="Near Target"
                color="indigo"
                description="Projected pass rate based on midterms and model examination benchmarks."
              />
              <TargetCard
                title="Average Student Attendance"
                target="96.0%"
                actual="94.5%"
                status="On Track"
                color="emerald"
                description="Cumulative school-wide attendance across all grades."
              />
              <TargetCard
                title="Curriculum On-Schedule Rate"
                target="100%"
                actual="88.0%"
                status="Needs Focus"
                color="amber"
                description="Percentage of departments meeting weekly chapter benchmarks."
              />
              <TargetCard
                title="Remedial Program Recovery Rate"
                target="80.0%"
                actual="84.2%"
                status="Exceeded"
                color="emerald"
                description="Students who successfully improved from failing to passing after 4 weeks of support."
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* SUB-COMPONENTS */

function QuestionTabButton({
  active,
  onClick,
  question,
  subtitle,
  badge,
  badgeColor
}: {
  active: boolean;
  onClick: () => void;
  question: string;
  subtitle: string;
  badge: string;
  badgeColor: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer flex flex-col justify-between group",
        active
          ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 scale-[1.02] ring-2 ring-indigo-400"
          : "bg-white border border-slate-200/90 hover:bg-slate-50 text-slate-800 shadow-2xs"
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-1 mb-1">
          <span
            className={cn(
              "text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md",
              badgeColor
            )}
          >
            {badge}
          </span>
        </div>
        <h4 className={cn("text-xs font-black tracking-tight leading-tight", active ? "text-white" : "text-slate-900")}>
          {question}
        </h4>
      </div>
      <p className={cn("text-[10px] font-medium mt-2 truncate", active ? "text-indigo-200" : "text-slate-400")}>
        {subtitle}
      </p>
    </button>
  );
}

function ActionCard({
  priority,
  priorityColor,
  title,
  problem,
  recommendation,
  actionLabel,
  onAction
}: {
  priority: string;
  priorityColor: string;
  title: string;
  problem: string;
  recommendation: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <div className={cn("p-6 rounded-3xl bg-white border border-slate-200/90 border-l-[6px] shadow-sm flex flex-col justify-between gap-4", priorityColor)}>
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded bg-slate-100 text-slate-700">
            {priority}
          </span>
        </div>
        <h3 className="text-base font-black text-slate-900 tracking-tight">{title}</h3>
        <p className="text-xs text-slate-600 mt-2 leading-relaxed">
          <strong>Problem:</strong> {problem}
        </p>
        <p className="text-xs text-indigo-900 bg-indigo-50/70 p-3 rounded-xl mt-3 border border-indigo-100">
          <strong>Suggested Action:</strong> {recommendation}
        </p>
      </div>

      <button
        onClick={onAction}
        className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white font-bold text-xs shadow-xs transition cursor-pointer flex items-center justify-center gap-2"
      >
        <span>{actionLabel}</span>
        <ArrowRight size={14} />
      </button>
    </div>
  );
}

function TargetCard({
  title,
  target,
  actual,
  status,
  color,
  description
}: {
  title: string;
  target: string;
  actual: string;
  status: string;
  color: "indigo" | "emerald" | "amber";
  description: string;
}) {
  return (
    <div className="p-5 rounded-2xl border border-slate-200/90 bg-white shadow-2xs space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="font-bold text-sm text-slate-900">{title}</h4>
        <span
          className={cn(
            "text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full",
            color === "emerald"
              ? "bg-emerald-100 text-emerald-800"
              : color === "amber"
              ? "bg-amber-100 text-amber-800"
              : "bg-indigo-100 text-indigo-800"
          )}
        >
          {status}
        </span>
      </div>

      <div className="flex items-baseline justify-between pt-1">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase block">Actual</span>
          <span className="text-2xl font-black text-slate-900">{actual}</span>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">Annual Goal</span>
          <span className="text-xl font-bold text-slate-500">{target}</span>
        </div>
      </div>

      <p className="text-[11px] text-slate-500 border-t border-slate-100 pt-2">{description}</p>
    </div>
  );
}

