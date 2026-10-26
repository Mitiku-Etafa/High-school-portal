import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Settings,
  BarChart2,
  UserCheck,
  History,
  ShieldAlert,
  MessageSquare,
  UserPlus,
  Search,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Info,
  CheckCircle2,
  ShieldCheck,
  Lock,
  Database,
  Cpu,
  FileSpreadsheet,
  Users
} from "lucide-react";

export default function AdminSystemHub() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPlace, setSelectedPlace] = useState<string>("all");

  const [stats] = useState({
    activeUsers: 954,
    auditEvents: 3420,
    systemUptime: "99.98%",
    pendingLinks: 5,
  });

  const systemModules = [
    // Place 1: Identity & Access Management
    {
      id: "users",
      place: "identity",
      placeLabel: "Identity & Access",
      title: "User Accounts & ID Management",
      badge: "Security • Credentials & Access",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: UserCheck,
      iconColor: "text-emerald-600 bg-emerald-50 border-emerald-100",
      accentBorder: "hover:border-emerald-300",
      desc: "Administer system login credentials, reset student and teacher passwords, manage active user accounts, and generate ID cards.",
      highlights: [
        "Instant Credential & Password Reset",
        "Role Privileges & Account Locking",
        "Student Digital ID Card Issuance",
      ],
      path: "/dashboard/users",
      actionLabel: "Manage User Accounts",
      statusBadge: `${stats.activeUsers} Registered Accounts`,
    },
    {
      id: "provisioning",
      place: "identity",
      placeLabel: "Identity & Access",
      title: "Staff & Admin Provisioning",
      badge: "System Authority • Roles",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      icon: UserPlus,
      iconColor: "text-indigo-600 bg-indigo-50 border-indigo-100",
      accentBorder: "hover:border-indigo-300",
      desc: "Provision privileged staff credentials, assign academic registrar roles, exam director permissions, and grant superadmin access.",
      highlights: [
        "Multi-Tier Role Assignment",
        "Registrar & Exam Director Roles",
        "Two-Tier Staff Authorization",
      ],
      path: "/dashboard/admin/add",
      actionLabel: "Provision Staff Account",
      statusBadge: "Role Hierarchy Active",
    },
    {
      id: "links",
      place: "identity",
      placeLabel: "Identity & Access",
      title: "Relational Guardian Links",
      badge: "Family Verification • Student Pairing",
      badgeColor: "bg-violet-50 text-violet-700 border-violet-200",
      icon: MessageSquare,
      iconColor: "text-violet-600 bg-violet-50 border-violet-100",
      accentBorder: "hover:border-violet-300",
      desc: "Review and approve parent-student linking requests, verify guardian legal authority, and resolve family relationship linkages.",
      highlights: [
        "Guardian Legal Verification Queue",
        "Parent-to-Student Multi-Pairing",
        "Notice & Scorecard Access Clearance",
      ],
      path: "/dashboard/admin/links",
      actionLabel: "Review Guardian Links",
      statusBadge: `${stats.pendingLinks} Requests Pending`,
    },

    // Place 2: Data & Operations
    {
      id: "upload",
      place: "data",
      placeLabel: "Data & Ingestion",
      title: "Mass Ingest via Excel / CSV",
      badge: "Bulk Data • High-Speed Import",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
      icon: FileSpreadsheet,
      iconColor: "text-rose-600 bg-rose-50 border-rose-100",
      accentBorder: "hover:border-rose-300",
      desc: "Bulk import entire grade cohorts, student demographic rosters, and historical scores using automated spreadsheet templates.",
      highlights: [
        "Excel & CSV Template Mapping",
        "Automated Duplicate Validation",
        "Zero-Downtime Data Pipeline",
      ],
      path: "/dashboard/admin/upload",
      actionLabel: "Launch Batch Ingest",
      statusBadge: "Pipeline Ready",
    },
    {
      id: "management",
      place: "data",
      placeLabel: "Data & Ingestion",
      title: "Portal Configuration & Master Settings",
      badge: "Core System • Academic Rules",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      icon: Settings,
      iconColor: "text-blue-600 bg-blue-50 border-blue-100",
      accentBorder: "hover:border-blue-300",
      desc: "Configure academic calendar term boundaries, portal lock dates, passing grade thresholds, school metadata, and branding.",
      highlights: [
        "Academic Year & Term Boundaries",
        "Grade Threshold Formulas",
        "School Metadata & Contact Setup",
      ],
      path: "/dashboard/management",
      actionLabel: "Open System Settings",
      statusBadge: "Year 2026/27 Active",
    },

    // Place 3: Governance & Security
    {
      id: "audit",
      place: "security",
      placeLabel: "Governance & Security",
      title: "Security Audit Trail & Logs",
      badge: "Compliance • Tamper-Proof Trail",
      badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
      icon: History,
      iconColor: "text-amber-600 bg-amber-50 border-amber-100",
      accentBorder: "hover:border-amber-300",
      desc: "Review comprehensive, immutable audit logs for all administrative actions, grade changes, user logins, and privilege escalations.",
      highlights: [
        "Full Event Logbook & Timestamps",
        "Grade Change Forensic Tracking",
        "IP Address & User Session Capture",
      ],
      path: "/dashboard/admin/audit",
      actionLabel: "Inspect Audit Trail",
      statusBadge: `${stats.auditEvents} Events Logged`,
    },
    {
      id: "analytics",
      place: "security",
      placeLabel: "Governance & Security",
      title: "Advanced Executive Analytics",
      badge: "Intelligence • System Telemetry",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      icon: BarChart2,
      iconColor: "text-indigo-600 bg-indigo-50 border-indigo-100",
      accentBorder: "hover:border-indigo-300",
      desc: "Monitor school-wide academic trajectories, attendance engagement metrics, pass rate forecasts, and department performance.",
      highlights: [
        "Pass Rate & Performance Trends",
        "Teacher Submission Completion",
        "Interactive Charting & Forecasts",
      ],
      path: "/dashboard/analytics",
      actionLabel: "Explore Executive Analytics",
      statusBadge: "Real-time Telemetry",
    },
  ];

  const places = [
    { id: "all", label: "All System Modules" },
    { id: "identity", label: "1. Identity & Access" },
    { id: "data", label: "2. Data & Settings" },
    { id: "security", label: "3. Governance & Security" },
  ];

  const filteredModules = systemModules.filter((mod) => {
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
          <span className="text-blue-600 font-bold">System Administration Hub</span>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold">
          <Sparkles size={14} className="text-blue-600" />
          <span>System Health: {stats.systemUptime} Uptime</span>
        </div>
      </div>

      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-950 p-8 sm:p-10 text-white shadow-xl shadow-slate-900/10">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-4 border border-indigo-400/30">
            <Settings size={14} />
            Security & Administration
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-3">
            System Administration & Governance Hub
          </h1>
          <p className="text-slate-300 text-base leading-relaxed">
            Enterprise-grade governance for user identities, role-based access privileges,
            immutable forensic audit trails, bulk spreadsheet data pipelines, and portal settings.
          </p>
        </div>

        {/* Ambient Decorative Blurs */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-20 bottom-0 w-64 h-64 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Key Metric Indicators Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Active User Accounts", value: stats.activeUsers, icon: Users, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Audit Log Records", value: stats.auditEvents, icon: History, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Pending Guardian Links", value: stats.pendingLinks, icon: MessageSquare, color: "text-violet-600", bg: "bg-violet-50" },
          { label: "System Uptime", value: stats.systemUptime, icon: Cpu, color: "text-blue-600", bg: "bg-blue-50" },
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

      {/* Search & "Places" Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search users, audit logs, mass ingest, settings..."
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

      {/* System Modules Grid */}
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

            {/* Footer with Status and Blue Action Button */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-4">
                <span>System Status</span>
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

      {/* Security & Data Integrity Assurance Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              Enterprise Security & Data Protection Guarantees
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Every data mutation, login session, and administrative privilege escalation is cryptographically secured and tracked.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              1
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Least-Privilege RBAC</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Admins, teachers, parents, and students operate within strictly segmented authorization scopes.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-amber-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              2
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Immutable Audit Trail</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Grade modifications, roster imports, and user promotions generate immutable audit records.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              3
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">High-Volume Batch Safety</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              CSV/Excel bulk ingests run in transactional batches with automatic rollback if corruption is detected.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
