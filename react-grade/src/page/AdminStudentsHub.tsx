import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  UserRound,
  AlertTriangle,
  Users,
  Heart,
  Search,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Info,
  CheckCircle2,
  ShieldCheck,
  Award,
  Activity,
  Smile,
  Stethoscope
} from "lucide-react";

export default function AdminStudentsHub() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const [stats] = useState({
    activeStudents: 842,
    conductIncidents: 4,
    activeClubs: 14,
    healthAlerts: 8,
  });

  const studentModules = [
    {
      id: "conduct",
      category: "discipline",
      title: "Conduct & Behavioral Discipline",
      badge: "Student Affairs • Demerits & Merits",
      badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
      icon: AlertTriangle,
      iconColor: "text-amber-600 bg-amber-50 border-amber-100",
      accentBorder: "hover:border-amber-300",
      desc: "Log and monitor student behavioral records, positive merit recognitions, corrective actions, and parent disciplinary notices.",
      highlights: [
        "Positive Merit Point Rewards",
        "Disciplinary Incident Tracking",
        "Parent Notification & Counseling Logs",
      ],
      path: "/dashboard/admin/conduct",
      actionLabel: "Manage Conduct & Discipline",
      statusBadge: `${stats.conductIncidents} Pending Inquiries`,
    },
    {
      id: "activities",
      category: "extracurricular",
      title: "Clubs & Extracurricular Activities",
      badge: "Student Life • Sports & Societies",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
      icon: Users,
      iconColor: "text-rose-600 bg-rose-50 border-rose-100",
      accentBorder: "hover:border-rose-300",
      desc: "Coordinate student leadership, STEM/debate clubs, athletic teams, cultural societies, and community outreach events.",
      highlights: [
        "Club Roster & Leader Roster",
        "Athletics & Tournament Schedules",
        "Activity Participation Badges",
      ],
      path: "/dashboard/admin/activities",
      actionLabel: "Manage Clubs & Activities",
      statusBadge: `${stats.activeClubs} Active Registered Clubs`,
    },
    {
      id: "health",
      category: "health",
      title: "Clinic & Health Records",
      badge: "Medical Clearance • Emergency Care",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: Heart,
      iconColor: "text-emerald-600 bg-emerald-50 border-emerald-100",
      accentBorder: "hover:border-emerald-300",
      desc: "Maintain confidential medical histories, food/drug allergy alerts, physical fitness clearances, and daily infirmary visit logs.",
      highlights: [
        "Critical Allergy & Chronic Alerts",
        "Daily Clinic Visit Logbook",
        "Direct Guardian Emergency Paging",
      ],
      path: "/dashboard/admin/health",
      actionLabel: "Access Health Records",
      statusBadge: `${stats.healthAlerts} Monitored Care Profiles`,
    },
  ];

  const filteredModules = studentModules.filter((mod) => {
    const matchesFilter = selectedFilter === "all" || mod.category === selectedFilter;
    const matchesSearch =
      mod.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mod.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mod.badge.toLowerCase().includes(searchTerm.toLowerCase());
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
          <span className="text-blue-600 font-bold">Students & Welfare Hub</span>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold">
          <Sparkles size={14} className="text-blue-600" />
          <span>Active Student Population: {stats.activeStudents}</span>
        </div>
      </div>

      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-950 p-8 sm:p-10 text-white shadow-xl shadow-slate-900/10">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-400/30">
            <UserRound size={14} />
            Student Affairs & Welfare
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-3">
            Student Life, Conduct & Wellness Command
          </h1>
          <p className="text-slate-300 text-base leading-relaxed">
            Holistic management of student life beyond the classroom: disciplinary conduct records,
            merit recognitions, student club initiatives, and confidential clinic health profiles.
          </p>
        </div>

        {/* Ambient Decorative Blurs */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-20 bottom-0 w-64 h-64 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Key Metric Indicators Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Enrolled Students", value: stats.activeStudents, icon: UserRound, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Conduct Inquiries", value: stats.conductIncidents, icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Registered Clubs", value: stats.activeClubs, icon: Users, color: "text-rose-600", bg: "bg-rose-50" },
          { label: "Clinic Care Alerts", value: stats.healthAlerts, icon: Heart, color: "text-emerald-600", bg: "bg-emerald-50" },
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

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search student conduct, clubs, health records..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: "all", label: "All Student Services" },
            { id: "discipline", label: "Conduct & Discipline" },
            { id: "extracurricular", label: "Clubs & Activities" },
            { id: "health", label: "Clinic & Health" },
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

      {/* Student Welfare Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredModules.map((mod) => (
          <div
            key={mod.id}
            className={`flex flex-col justify-between bg-white rounded-2xl border border-slate-200/80 p-7 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${mod.accentBorder} group`}
          >
            <div>
              {/* Header Icon + Badge */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <div
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-105 ${mod.iconColor}`}
                >
                  <mod.icon size={24} />
                </div>
                <span
                  className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${mod.badgeColor}`}
                >
                  {mod.badge}
                </span>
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

            {/* Footer with Status and Blue Action Button */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-4">
                <span>Welfare Status</span>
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

      {/* Holistic Student Guidance Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Info size={20} />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              Holistic Student Well-Being Philosophy
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Supporting academic excellence through proactive behavioral mentoring, rich extracurriculars, and health support.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-amber-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              1
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Restorative Conduct</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Every conduct incident triggers supportive counseling before escalating to formal disciplinary penalties.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-rose-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              2
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Universal Participation</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Every student is encouraged to enroll in at least one club, sport, or leadership council per academic year.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              3
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Confidential Care</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Medical records and allergy notes remain strictly confidential and accessible only to authorized infirmary staff.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
