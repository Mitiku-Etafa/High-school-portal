import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  BookOpen,
  School,
  Layers,
  UserPlus,
  Calendar,
  ClipboardCheck,
  CheckCircle,
  GraduationCap,
  TrendingUp,
  FileText,
  Search,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Info,
  CheckCircle2,
  Clock,
  Layers3,
  Award
} from "lucide-react";

export default function AdminAcademicsHub() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPlace, setSelectedPlace] = useState<string>("all");
  const [stats, setStats] = useState({
    totalSections: 24,
    totalSubjects: 18,
    pendingExams: 3,
    pendingGrades: 12,
  });

  useEffect(() => {
    const fetchAcademicStats = async () => {
      try {
        const response = await fetch("/api/analytics/overview");
        if (response.ok) {
          const data = await response.json();
          setStats((prev) => ({
            ...prev,
            pendingGrades: data.pendingGrades || prev.pendingGrades,
          }));
        }
      } catch (err) {
        // Fallback to defaults
      }
    };
    fetchAcademicStats();
  }, []);

  const academicModules = [
    // Place 1: Curriculum & Class Structure
    {
      id: "class-sections",
      place: "structure",
      placeLabel: "Structure & Curriculum",
      title: "Class & Section Management",
      badge: "Grades 9–12 • Section Setup",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      icon: School,
      iconColor: "text-indigo-600 bg-indigo-50 border-indigo-100",
      accentBorder: "hover:border-indigo-300",
      desc: "Configure Grade 9–12 sections, set student enrollment capacities, assign homeroom advisors, and designate dedicated classroom halls.",
      highlights: [
        "Capacity & Roster Limits",
        "Homeroom Teacher Allocation",
        "Physical Room & Building Links",
      ],
      path: "/dashboard/admin/class-sections",
      actionLabel: "Manage Sections",
      statusBadge: `${stats.totalSections} Active Sections`,
    },
    {
      id: "stream-selection",
      place: "structure",
      placeLabel: "Structure & Curriculum",
      title: "Stream & Track Selection",
      badge: "Grades 11–12 • Academic Tracks",
      badgeColor: "bg-violet-50 text-violet-700 border-violet-200",
      icon: Layers,
      iconColor: "text-violet-600 bg-violet-50 border-violet-100",
      accentBorder: "hover:border-violet-300",
      desc: "Manage Grade 11 & 12 specialization tracks between Natural Science and Social Science, assign student streams, and set track quotas.",
      highlights: [
        "Natural vs Social Science Tracks",
        "Student Merit-Based Streaming",
        "Track Quota & Balance Control",
      ],
      path: "/dashboard/admin/stream-selection",
      actionLabel: "Configure Streams",
      statusBadge: "Natural & Social Tracks",
    },
    {
      id: "subjects",
      place: "structure",
      placeLabel: "Structure & Curriculum",
      title: "Subjects & Curriculum Registry",
      badge: "Ministry Aligned • Subject Load",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: BookOpen,
      iconColor: "text-emerald-600 bg-emerald-50 border-emerald-100",
      accentBorder: "hover:border-emerald-300",
      desc: "Define official curriculum subjects, credit weightings, weekly period loads, passing benchmarks, and track-specific electives.",
      highlights: [
        "Weekly Period Allotments",
        "Ministry Course Code Mapping",
        "Track-Specific Elective Rules",
      ],
      path: "/dashboard/admin/subjects",
      actionLabel: "Manage Subjects",
      statusBadge: `${stats.totalSubjects} Registered Courses`,
    },

    // Place 2: Faculty & Schedules
    {
      id: "teacher-assignment",
      place: "faculty",
      placeLabel: "Faculty & Schedules",
      title: "Teacher Subject Assignment",
      badge: "Faculty Deployment • Workload",
      badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
      icon: UserPlus,
      iconColor: "text-amber-600 bg-amber-50 border-amber-100",
      accentBorder: "hover:border-amber-300",
      desc: "Allocate subject teachers to specific grade levels and class sections, balance weekly teaching workloads, and resolve staffing gaps.",
      highlights: [
        "Workload Balancing Metrics",
        "Section & Course Allocation",
        "Department Head Clearance",
      ],
      path: "/dashboard/admin/teacher-assignment",
      actionLabel: "Assign Teachers",
      statusBadge: "Staffing Active",
    },
    {
      id: "timetable",
      place: "faculty",
      placeLabel: "Faculty & Schedules",
      title: "Master Timetable & Schedules",
      badge: "Period Matrix • Conflict-Free",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      icon: Calendar,
      iconColor: "text-blue-600 bg-blue-50 border-blue-100",
      accentBorder: "hover:border-blue-300",
      desc: "Build and publish school-wide weekly schedules, automatically detect teacher and room collisions, and generate printable timetables.",
      highlights: [
        "Automated Collision Detection",
        "Room & Hall Availability Matrix",
        "Instant Student & Staff Publish",
      ],
      path: "/dashboard/admin/timetable",
      actionLabel: "Open Timetable",
      statusBadge: "Semester Schedule Live",
    },

    // Place 3: Exams & Result Governance
    {
      id: "exam-approval",
      place: "assessment",
      placeLabel: "Exams & Results",
      title: "Exam Management & Approval",
      badge: "Examinations • Head Sign-Off",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
      icon: ClipboardCheck,
      iconColor: "text-rose-600 bg-rose-50 border-rose-100",
      accentBorder: "hover:border-rose-300",
      desc: "Review and approve midterm and final examination schedules, test weightings, paper submissions, and hall invigilation assignments.",
      highlights: [
        "Examination Schedule Lock",
        "Weighting & Score Verification",
        "Invigilation Duty Matrix",
      ],
      path: "/dashboard/admin/exam-approval",
      actionLabel: "Review Exam Approvals",
      statusBadge: `${stats.pendingExams} Awaiting Approval`,
    },
    {
      id: "grade-approval",
      place: "assessment",
      placeLabel: "Exams & Results",
      title: "Result & Grade Finalization",
      badge: "Official Marks • Registrar Gate",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: CheckCircle,
      iconColor: "text-emerald-600 bg-emerald-50 border-emerald-100",
      accentBorder: "hover:border-emerald-300",
      desc: "Audit and authorize submitted teacher markbooks, verify semester GPA distributions, unlock grade corrections, and publish official results.",
      highlights: [
        "Official Semester Publishing",
        "Audit Trail & Tamper Checks",
        "Administrative Grade Overrides",
      ],
      path: "/dashboard/admin/grade-approval",
      actionLabel: "Review Grade Approvals",
      statusBadge: `${stats.pendingGrades} Pending Approval`,
    },
    {
      id: "report-cards",
      place: "assessment",
      placeLabel: "Exams & Results",
      title: "Official Report Card Generation",
      badge: "Semester Records • MOE Compliant",
      badgeColor: "bg-sky-50 text-sky-700 border-sky-200",
      icon: FileText,
      iconColor: "text-sky-600 bg-sky-50 border-sky-100",
      accentBorder: "hover:border-sky-300",
      desc: "Generate official Ministry-aligned report cards, printable student transcripts, semester rank orders, and parent digital scorecards.",
      highlights: [
        "Batch PDF Card Generation",
        "Official School Seal & Signatures",
        "Historical Transcript Archiving",
      ],
      path: "/dashboard/admin/report-cards",
      actionLabel: "Generate Report Cards",
      statusBadge: "Format Ready",
    },

    // Place 4: Student Progression & Graduation
    {
      id: "promotion",
      place: "progression",
      placeLabel: "Progression & Cohorts",
      title: "Student Promotion & Retention",
      badge: "Year-End Rollout • Pass / Fail",
      badgeColor: "bg-teal-50 text-teal-700 border-teal-200",
      icon: TrendingUp,
      iconColor: "text-teal-600 bg-teal-50 border-teal-100",
      accentBorder: "hover:border-teal-300",
      desc: "Automate end-of-year grade promotion based on national passing thresholds, manage remediation lists, and advance cohorts to next grades.",
      highlights: [
        "Automated Promotion Rules",
        "Conditional Pass Reviews",
        "Next Academic Year Rolling",
      ],
      path: "/dashboard/admin/promotion",
      actionLabel: "Manage Promotion",
      statusBadge: "Year-End Engine",
    },
    {
      id: "graduation",
      place: "progression",
      placeLabel: "Progression & Cohorts",
      title: "Cohort Graduation & Certification",
      badge: "Grade 12 Exit • National Clearance",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      icon: GraduationCap,
      iconColor: "text-indigo-600 bg-indigo-50 border-indigo-100",
      accentBorder: "hover:border-indigo-300",
      desc: "Validate Grade 12 completion criteria, certify National Exam candidates, generate graduation diplomas, and archive alumni academic records.",
      highlights: [
        "National Examination Candidate List",
        "Official Diploma Certification",
        "Alumni Transition Archival",
      ],
      path: "/dashboard/admin/graduation",
      actionLabel: "Open Graduation Portal",
      statusBadge: "Class of 2026/27",
    },
  ];

  const places = [
    { id: "all", label: "All Academic Modules" },
    { id: "structure", label: "1. Structure & Curriculum" },
    { id: "faculty", label: "2. Faculty & Schedules" },
    { id: "assessment", label: "3. Exams & Results" },
    { id: "progression", label: "4. Progression & Graduation" },
  ];

  const filteredModules = academicModules.filter((mod) => {
    const matchesPlace = selectedPlace === "all" || mod.place === selectedPlace;
    const matchesSearch =
      mod.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mod.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mod.badge.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mod.placeLabel.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesPlace && matchesSearch;
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Breadcrumb & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          <Link to="/dashboard" className="hover:text-blue-600 transition-colors">
            Dashboard
          </Link>
          <ChevronRight size={14} className="text-slate-400" />
          <span className="text-blue-600 font-bold">Academics Command Hub</span>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold">
          <Sparkles size={14} className="text-blue-600" />
          <span>Curriculum Active • MOE Ethiopia Aligned</span>
        </div>
      </div>

      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 p-8 sm:p-10 text-white shadow-xl shadow-slate-900/10">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider mb-4 border border-blue-400/30">
            <BookOpen size={14} />
            Academic Operations Center
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-3">
            Academic Management & Governance Hub
          </h1>
          <p className="text-slate-300 text-base leading-relaxed">
            Organized control across class sections, stream specializations (Natural & Social),
            master timetables, teacher subject allocations, examination gates, and cohort graduation.
          </p>
        </div>

        {/* Ambient Decorative Blurs */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-20 bottom-0 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Key Metric Indicators Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Class Sections", value: stats.totalSections, icon: School, color: "text-indigo-600", bg: "bg-indigo-50" },
          { label: "Curriculum Courses", value: stats.totalSubjects, icon: BookOpen, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Pending Exam Reviews", value: stats.pendingExams, icon: ClipboardCheck, color: "text-rose-600", bg: "bg-rose-50" },
          { label: "Grade Approvals Queue", value: stats.pendingGrades, icon: CheckCircle, color: "text-blue-600", bg: "bg-blue-50" },
        ].map((stat, i) => (
          <div
            key={i}
            className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow"
          >
            <div className={`w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center font-bold shrink-0`}>
              <stat.icon size={22} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {stat.label}
              </p>
              <p className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Search & "Places" Category Filter Tabs */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search academic modules, timetables, exams..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {places.map((place) => (
            <button
              key={place.id}
              onClick={() => setSelectedPlace(place.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedPlace === place.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {place.label}
            </button>
          ))}
        </div>
      </div>

      {/* Academic Modules Grid Grouped by Facilitated Places */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModules.map((mod) => (
          <div
            key={mod.id}
            className={`flex flex-col justify-between bg-white rounded-2xl border border-slate-200/80 p-7 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${mod.accentBorder} group`}
          >
            <div>
              {/* Header Icon + Badge + Place Category */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <div
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-105 ${mod.iconColor}`}
                >
                  <mod.icon size={24} />
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${mod.badgeColor}`}
                  >
                    {mod.badge}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {mod.placeLabel}
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-black text-slate-900 tracking-tight mb-2 group-hover:text-blue-600 transition-colors">
                {mod.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium">
                {mod.desc}
              </p>

              {/* Highlights Checklist */}
              <div className="space-y-2 mb-6 pt-4 border-t border-slate-100">
                {mod.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <CheckCircle2 size={15} className="text-blue-600 shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer with Status and Primary Action Button */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-4">
                <span>Module Status</span>
                <span className="text-slate-900 font-bold">{mod.statusBadge}</span>
              </div>
              <button
                onClick={() => navigate(mod.path)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-500/20 transition-all hover:gap-3 cursor-pointer"
              >
                <span>{mod.actionLabel}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Structured "Academic Cycle" Roadmap Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Info size={20} />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              Integrated Academic Cycle & Milestone Sequence
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Understand how curriculum, schedules, examinations, and graduations link together seamlessly.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              1
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Structure & Curricula</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Establish Grade 9–12 sections, stream tracks (Natural/Social), and subject period loads.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-amber-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              2
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Teaching & Timetable</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Assign subject teachers, balance period loads, and compile conflict-free master timetables.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-rose-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              3
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Exams & Result Gates</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Approve assessment papers, clear invigilation rosters, and authorize final semester markbooks.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              4
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Promotion & Graduation</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Promote passing students to next grade levels, generate report cards, and certify Grade 12 graduates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
