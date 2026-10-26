import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  UserPlus,
  UserRound,
  Users,
  GraduationCap,
  ShieldCheck,
  FileSpreadsheet,
  ArrowRight,
  Search,
  CheckCircle2,
  Sparkles,
  Info,
  Layers,
  ChevronRight,
  HelpCircle,
  Clock,
  ShieldAlert
} from "lucide-react";

export default function AdminRegistrationHub() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [stats, setStats] = useState({
    totalStudents: 842,
    registeredParents: 620,
    totalTeachers: 42,
    activeAdmins: 5,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("/api/analytics/overview");
        if (response.ok) {
          const data = await response.json();
          setStats((prev) => ({
            ...prev,
            totalStudents: data.totalStudents || prev.totalStudents,
            totalTeachers: data.totalTeachers || prev.totalTeachers,
            registeredParents: data.registeredParents || prev.registeredParents,
          }));
        }
      } catch (err) {
        // Fallback to initial stats
      }
    };
    fetchStats();
  }, []);

  const registrationOptions = [
    {
      id: "student",
      category: "student",
      title: "Register New Student",
      badge: "Grades 9–12 • Core Enrollment",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      icon: UserRound,
      iconColor: "text-blue-600 bg-blue-50 border-blue-100",
      accentBorder: "hover:border-blue-300",
      desc: "Enroll a new student into the school system, assign grade level (9–12), track section, and configure emergency contacts.",
      highlights: [
        "Automated Student ID Generation",
        "Grade & Section Allocation",
        "Emergency Contact Linking",
      ],
      path: "/dashboard/admin/register-student",
      actionLabel: "Start Student Registration",
      statsLabel: `${stats.totalStudents} Enrolled`,
    },
    {
      id: "parent",
      category: "parent",
      title: "Register Parent / Guardian",
      badge: "Family Portal • Multi-Child",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: Users,
      iconColor: "text-emerald-600 bg-emerald-50 border-emerald-100",
      accentBorder: "hover:border-emerald-300",
      desc: "Create guardian accounts and link them directly to student profiles for automated report cards, attendance alerts, and direct notices.",
      highlights: [
        "Multi-Student Family Linking",
        "Attendance & Score Notifications",
        "Secure Mobile Access Portal",
      ],
      path: "/dashboard/admin/register-parent",
      actionLabel: "Register Parent",
      statsLabel: `${stats.registeredParents} Linked Parents`,
    },
    {
      id: "teacher",
      category: "teacher",
      title: "Create Teacher Account",
      badge: "Faculty & Staff • Department",
      badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
      icon: GraduationCap,
      iconColor: "text-amber-600 bg-amber-50 border-amber-100",
      accentBorder: "hover:border-amber-300",
      desc: "Onboard new teaching staff, allocate subject specializations, assign homeroom advising sections, and configure grade submission privileges.",
      highlights: [
        "Subject Specialization Setup",
        "Homeroom Advisor Allocation",
        "Direct Gradebook Entry Rights",
      ],
      path: "/dashboard/admin/create-teacher",
      actionLabel: "Create Teacher",
      statsLabel: `${stats.totalTeachers} Active Faculty`,
    },
    {
      id: "admin",
      category: "admin",
      title: "Provision Administrator",
      badge: "System Authority • Security",
      badgeColor: "bg-violet-50 text-violet-700 border-violet-200",
      icon: ShieldCheck,
      iconColor: "text-violet-600 bg-violet-50 border-violet-100",
      accentBorder: "hover:border-violet-300",
      desc: "Grant administrative authority, configure roles for registrars, academic heads, or exam coordinators with granular security access.",
      highlights: [
        "Granular Role Permissions",
        "Full Audit Log Clearance",
        "Multi-Tier Security Rights",
      ],
      path: "/dashboard/admin/add",
      actionLabel: "Provision Admin",
      statsLabel: `${stats.activeAdmins} System Admins`,
    },
    {
      id: "bulk",
      category: "bulk",
      title: "Mass Ingest via Excel / CSV",
      badge: "Bulk Onboarding • Fast Upload",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
      icon: FileSpreadsheet,
      iconColor: "text-rose-600 bg-rose-50 border-rose-100",
      accentBorder: "hover:border-rose-300",
      desc: "Upload entire class rosters or multi-grade cohorts in bulk with automated validation, schema mapping, and conflict resolution.",
      highlights: [
        "Ready-to-Use Excel Template",
        "Automated Duplicate Checking",
        "Instant Cohort Provisioning",
      ],
      path: "/dashboard/admin/upload",
      actionLabel: "Open Batch Ingest",
      statsLabel: "Batch Processing Ready",
    },
  ];

  const filteredOptions = registrationOptions.filter((opt) => {
    const matchesFilter = selectedFilter === "all" || opt.category === selectedFilter;
    const matchesSearch =
      opt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opt.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opt.badge.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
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
          <span className="text-blue-600 font-bold">Registration Command</span>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold">
          <Sparkles size={14} className="text-blue-600" />
          <span>Active Enrollment Period • 2026/27</span>
        </div>
      </div>

      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 p-8 sm:p-10 text-white shadow-xl shadow-slate-900/10">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider mb-4 border border-blue-400/30">
            <UserPlus size={14} />
            Unified Registration Center
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-3">
            Onboarding & Registration Hub
          </h1>
          <p className="text-slate-300 text-base leading-relaxed">
            Select a target registration stream below to onboard new students, pair guardian
            accounts, create teacher credentials, or batch import school rosters.
          </p>
        </div>

        {/* Ambient Decorative Blurs */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-20 bottom-0 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Quick Metrics Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Students", value: stats.totalStudents, icon: UserRound, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Registered Parents", value: stats.registeredParents, icon: Users, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Faculty Members", value: stats.totalTeachers, icon: GraduationCap, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "System Admins", value: stats.activeAdmins, icon: ShieldCheck, color: "text-violet-600", bg: "bg-violet-50" },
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

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search registration types..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: "all", label: "All Types" },
            { id: "student", label: "Students" },
            { id: "parent", label: "Parents" },
            { id: "teacher", label: "Teachers" },
            { id: "admin", label: "Admins" },
            { id: "bulk", label: "Bulk / CSV" },
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedFilter === filter.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Registration Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOptions.map((opt) => (
          <div
            key={opt.id}
            className={`flex flex-col justify-between bg-white rounded-2xl border border-slate-200/80 p-7 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${opt.accentBorder} group`}
          >
            <div>
              {/* Header Icon + Badge */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <div
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-105 ${opt.iconColor}`}
                >
                  <opt.icon size={24} />
                </div>
                <span
                  className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${opt.badgeColor}`}
                >
                  {opt.badge}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-black text-slate-900 tracking-tight mb-2 group-hover:text-blue-600 transition-colors">
                {opt.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium">
                {opt.desc}
              </p>

              {/* Key Highlights Checklist */}
              <div className="space-y-2 mb-6 pt-4 border-t border-slate-100">
                {opt.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <CheckCircle2 size={15} className="text-blue-600 shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer with Stats and Action Button */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-4">
                <span>Current Status</span>
                <span className="text-slate-900 font-bold">{opt.statsLabel}</span>
              </div>
              <button
                onClick={() => navigate(opt.path)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-500/20 transition-all hover:gap-3 cursor-pointer"
              >
                <span>{opt.actionLabel}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Best Practices & Onboarding Sequence Guide */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Info size={20} />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              Recommended Onboarding Order for New Academic Year
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Follow these sequential steps to ensure all student, parent, and teacher records link seamlessly.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              1
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Enroll Students First</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Register students to generate official Student IDs and assign Grade (9–12) and Section.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              2
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Link Parents & Guardians</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Register parents using the student's ID so attendance alerts and point summaries connect automatically.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-amber-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              3
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Assign Teachers & Subjects</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Create teacher profiles, then assign their subjects and homeroom sections under Academic Management.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
