import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  School,
  BookOpen,
  Bus,
  CreditCard,
  Search,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Info,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  MapPin,
  Clock,
  DollarSign
} from "lucide-react";

export default function AdminOperationsHub() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const [stats, setStats] = useState({
    libraryBooks: 0,
    activeBuses: 0,
    feeCollectionRate: "0%",
    dailyRiders: 0,
  });

  useEffect(() => {
    fetch("/api/analytics/overview")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          setStats({
            libraryBooks: data.libraryBooks ?? 0,
            activeBuses: data.activeBuses ?? 0,
            feeCollectionRate: `${data.feeCollectionRate ?? 0}%`,
            dailyRiders: data.dailyRiders ?? 0,
          });
        }
      })
      .catch(() => {});
  }, []);

  const operationsModules = [
    {
      id: "library",
      category: "library",
      title: "Digital Library & Resource Center",
      badge: "Knowledge Hub • Physical & Digital",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      icon: BookOpen,
      iconColor: "text-indigo-600 bg-indigo-50 border-indigo-100",
      accentBorder: "hover:border-indigo-300",
      desc: "Manage the school's book catalog, track borrower checkouts, monitor overdue returns, and curate electronic learning resources.",
      highlights: [
        "Barcode & ISBN Cataloging",
        "Student & Teacher Check-out Tracking",
        "Digital PDF & E-Book Library",
      ],
      path: "/dashboard/admin/library",
      actionLabel: "Manage Library Resources",
      statusBadge: `${stats.libraryBooks} Books Cataloged`,
    },
    {
      id: "transportation",
      category: "transport",
      title: "School Transportation & Fleet",
      badge: "Logistics • Routes & Drivers",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      icon: Bus,
      iconColor: "text-blue-600 bg-blue-50 border-blue-100",
      accentBorder: "hover:border-blue-300",
      desc: "Coordinate school bus fleet routes, pickup/dropoff checkpoints, driver duty assignments, vehicle safety maintenance, and student manifests.",
      highlights: [
        "Live Bus Route Mapping",
        "Student Daily Passenger Manifests",
        "Driver & Vehicle Safety Compliance",
      ],
      path: "/dashboard/admin/transportation",
      actionLabel: "Manage Fleet & Routes",
      statusBadge: `${stats.activeBuses} Active Buses (${stats.dailyRiders} Riders)`,
    },
    {
      id: "fees",
      category: "finance",
      title: "School Fees & Financial Clearance",
      badge: "Bursary • Term Billing",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: CreditCard,
      iconColor: "text-emerald-600 bg-emerald-50 border-emerald-100",
      accentBorder: "hover:border-emerald-300",
      desc: "Administer semester tuition fee structures, track installment payments, issue verified receipts, and clear students for exam admission.",
      highlights: [
        "Semester Fee Schedule Configuration",
        "Automated Payment Receipts & History",
        "Exam Clearance Slip Issuance",
      ],
      path: "/dashboard/fees",
      actionLabel: "Manage Fees & Payments",
      statusBadge: `${stats.feeCollectionRate} Collection Rate`,
    },
  ];

  const filteredModules = operationsModules.filter((mod) => {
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          <Link to="/dashboard" className="hover:text-blue-600 transition-colors">
            Dashboard
          </Link>
          <ChevronRight size={14} className="text-slate-400" />
          <span className="text-blue-600 font-bold">Operations & Services Hub</span>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold w-fit">
          <Sparkles size={14} className="text-blue-600" />
          <span>Campus Facilities Operational</span>
        </div>
      </div>

      {/* Clean Page Header */}
      <div className="pb-4 border-b border-slate-200/80">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200/80 text-xs font-bold uppercase tracking-wider mb-2">
          <School size={13} />
          <span>Campus Logistics & Services</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
          School Operations, Logistics & Fleet Hub
        </h1>
        <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1 max-w-3xl leading-relaxed">
          Centralized management for essential campus operational pillars: digital library resources,
          school bus transportation networks, and tuition billing with bursary clearances.
        </p>
      </div>

      {/* Key Metric Indicators Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Library Catalog", value: stats.libraryBooks, icon: BookOpen, color: "text-indigo-600", bg: "bg-indigo-50" },
          { label: "Active School Fleet", value: `${stats.activeBuses} Buses`, icon: Bus, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Daily Bus Riders", value: stats.dailyRiders, icon: MapPin, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Fee Collection", value: stats.feeCollectionRate, icon: CreditCard, color: "text-emerald-600", bg: "bg-emerald-50" },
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
            placeholder="Search library, transportation, fee schedules..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: "all", label: "All Operations" },
            { id: "library", label: "Library Resources" },
            { id: "transport", label: "Transportation" },
            { id: "finance", label: "Tuition & Fees" },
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

      {/* Operations Modules Grid */}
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
                <span>Operational Status</span>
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

      {/* Facilities & Services Coordination Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Info size={20} />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              Operational Standards & Service Delivery
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              High-efficiency logistical standards ensuring students and faculty experience uninterrupted school services.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              1
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Resource Circulation</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Every course textbook and supplemental reading is barcoded for frictionless check-in and checkout audits.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              2
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Rider Safety & Checkpoints</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Bus routes run on fixed schedules with dedicated driver tracking and verified pickup/drop-off rosters.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-sm">
              3
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Transparent Bursary</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Tuition payments instantly generate verifiable digital receipts and update student exam clearance status.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
