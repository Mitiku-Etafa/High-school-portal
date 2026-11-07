import React, { useState, useEffect, useMemo } from "react";
import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard,
  GraduationCap,
  CalendarCheck,
  Settings,
  User as UserIcon,
  LogOut,
  Bell,
  Search,
  CheckCircle,
  BarChart2,
  Users,
  Award,
  CheckSquare,
  Calendar,
  FileText,
  BookOpen,
  FileEdit,
  ShieldAlert,
  ListRestart,
  MessageSquare,
  Library as LibraryIcon,
  CreditCard,
  UserPlus,
  KeyRound,
  FileSearch,
  Activity,
  History,
  ClipboardCheck,
  Megaphone,
  UserCheck,
  UserRound,
  Parentheses,
  ChevronDown,
  ChevronRight,
  School,
  Layers,
  AlertTriangle,
  Heart,
  Bus,
  Target,
  Menu,
  X,
  Command,
  Sparkles,
  CheckCheck,
  Sun,
  Sunrise,
  Moon
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

const colorClasses: Record<string, { bg: string; bgHover: string; text: string; bg50: string; ring: string }> = {
  indigo: {
    bg: "bg-indigo-500",
    bgHover: "hover:bg-indigo-600",
    text: "text-indigo-500",
    bg50: "bg-indigo-50",
    ring: "ring-indigo-200",
  },
  emerald: {
    bg: "bg-emerald-500",
    bgHover: "hover:bg-emerald-600",
    text: "text-emerald-500",
    bg50: "bg-emerald-50",
    ring: "ring-emerald-200",
  },
  amber: {
    bg: "bg-amber-500",
    bgHover: "hover:bg-amber-600",
    text: "text-amber-500",
    bg50: "bg-amber-50",
    ring: "ring-amber-200",
  },
  rose: {
    bg: "bg-rose-500",
    bgHover: "hover:bg-rose-600",
    text: "text-rose-500",
    bg50: "bg-rose-50",
    ring: "ring-rose-200",
  },
  blue: {
    bg: "bg-blue-500",
    bgHover: "hover:bg-blue-600",
    text: "text-blue-500",
    bg50: "bg-blue-50",
    ring: "ring-blue-200",
  },
  violet: {
    bg: "bg-violet-500",
    bgHover: "hover:bg-violet-600",
    text: "text-violet-500",
    bg50: "bg-violet-50",
    ring: "ring-violet-200",
  },
};

const getColorClasses = (color: string) => {
  return colorClasses[color] || colorClasses.indigo;
};

interface LayoutNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  category: "academic" | "finance" | "transport" | "system";
  link: string;
}

const initialNotifications: LayoutNotification[] = [
  {
    id: "notif-moe",
    title: "Official MOE Transcript Ready",
    description: "Ethiopian Ministry of Education certified transcript is available for generation in Reports.",
    time: "10m ago",
    unread: true,
    category: "academic",
    link: "/dashboard/reports"
  },
  {
    id: "notif-transit",
    title: "Bus Route 12 Morning Update",
    description: "Morning pickup at Bole Medhanialem stop rescheduled to 06:45 AM due to corridor works.",
    time: "35m ago",
    unread: true,
    category: "transport",
    link: "/dashboard/transportation"
  },
  {
    id: "notif-fee",
    title: "Bursary Fee Clearance Receipt",
    description: "Official ERCA-compliant school receipt #REC-2026-0582 verified and recorded.",
    time: "2h ago",
    unread: true,
    category: "finance",
    link: "/dashboard/fees"
  },
  {
    id: "notif-scanner",
    title: "Campus Gate Pass Verification",
    description: "Driver scanner and boarding kiosk active for afternoon departures.",
    time: "3h ago",
    unread: false,
    category: "transport",
    link: "/dashboard/transportation"
  },
  {
    id: "notif-exam",
    title: "Grade 12 Model Exams Schedule",
    description: "Chemistry and Physics practical revision sessions start this Thursday in Science Lab B.",
    time: "Yesterday",
    unread: false,
    category: "academic",
    link: "/dashboard/exams"
  }
];

export default function Layout() {
  const { user, role, profile, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [accountOpen, setAccountOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notificationsList, setNotificationsList] = useState<LayoutNotification[]>(initialNotifications);
  const [activeNotificationTab, setActiveNotificationTab] = useState<"all" | "academic" | "finance" | "transport">("all");

  const unreadCount = useMemo(() => {
    return notificationsList.filter((n) => n.unread).length;
  }, [notificationsList]);

  const filteredNotifications = useMemo(() => {
    if (activeNotificationTab === "all") return notificationsList;
    return notificationsList.filter((n) => n.category === activeNotificationTab);
  }, [notificationsList, activeNotificationTab]);

  const markAllNotificationsRead = () => {
    setNotificationsList((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleNotificationClick = (item: LayoutNotification) => {
    setNotificationsList((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
    );
    setNotificationsOpen(false);
    navigate(item.link);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Close mobile sidebar on route change
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // Command palette shortcut (Cmd + K / Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setAccountOpen(false);
        setNotificationsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Time-based greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return { text: "Good Morning", icon: Sunrise };
    if (hour < 17) return { text: "Good Afternoon", icon: Sun };
    return { text: "Good Evening", icon: Moon };
  };
  const greeting = getGreeting();

  // Formatted role label
  const roleLabel = role === "admin" ? "Administrator" : role === "teacher" ? "Teacher" : role === "student" ? "Student" : role === "parent" ? "Parent" : "User";

  // First name from profile
  const firstName = profile?.displayName?.split(" ")[0] || roleLabel;

  const getNavItems = () => {
    const common = [
      { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard, color: "indigo" },
    ];

    const roleItems: any = {
      student: [
        { name: "Announcements", path: "/dashboard/announcements", icon: Megaphone, color: "indigo" },
        { name: "My Classes", path: "/dashboard/student/courses", icon: BookOpen, color: "indigo" },
        { name: "Assignments", path: "/dashboard/assignments", icon: FileEdit, color: "amber" },
        { name: "Examinations", path: "/dashboard/exams", icon: Award, color: "violet" },
        { name: "Class Schedule", path: "/dashboard/schedule", icon: Calendar, color: "indigo" },
        { name: "Study Resources", path: "/dashboard/library", icon: LibraryIcon, color: "indigo" },
        { name: "Student ID", path: "/dashboard/id-card", icon: CreditCard, color: "indigo" },
        { name: "Transportation", path: "/dashboard/transportation", icon: Bus, color: "blue" },
        { name: "School Fees", path: "/dashboard/fees", icon: CreditCard, color: "indigo" },
        { name: "Reports", path: "/dashboard/reports", icon: FileText, color: "indigo" },
      ],
      teacher: [
        { name: "Announcements", path: "/dashboard/teacher/announcements", icon: Megaphone, color: "emerald" },
        { name: "Reports", path: "/dashboard/reports", icon: FileText, color: "indigo" },
        { name: "Attendance", path: "/dashboard/attendance-management", icon: CheckSquare, color: "blue" },
        { name: "Assignments", path: "/dashboard/assignments", icon: FileEdit, color: "amber" },
        { name: "My Subjects", path: "/dashboard/teacher/courses", icon: BookOpen, color: "indigo" },
        { name: "Resources", path: "/dashboard/resources", icon: BookOpen, color: "violet" },
      ],
      admin: [
        { name: "Decision Cockpit", path: "/dashboard/admin/decision-hub", icon: Target, color: "rose" },
        { name: "Announcements", path: "/dashboard/admin/announcements", icon: Megaphone, color: "rose" },
        { name: "Reports", path: "/dashboard/reports", icon: FileText, color: "indigo" },
        { name: "Registration", path: "/dashboard/admin/registration", icon: UserPlus, color: "indigo" },
        { name: "Academics", path: "/dashboard/admin/academics", icon: BookOpen, color: "blue" },
        { name: "Students", path: "/dashboard/admin/students", icon: UserRound, color: "emerald" },
        { name: "Operations", path: "/dashboard/admin/operations", icon: School, color: "amber" },
        { name: "System", path: "/dashboard/admin/system", icon: Settings, color: "violet" },
        { name: "Calendar", path: "/dashboard/calendar", icon: Calendar, color: "blue" },
      ],
      parent: [
        { name: "Announcements", path: "/dashboard/announcements", icon: Megaphone, color: "indigo" },
        { name: "Reports", path: "/dashboard/reports", icon: FileText, color: "indigo" },
        { name: "Transportation", path: "/dashboard/transportation", icon: Bus, color: "blue" },
        { name: "Notifications", path: "/dashboard/parent/notifications", icon: Bell, color: "amber" },
        { name: "Link Student", path: "/dashboard/management", icon: UserPlus, color: "emerald" },
        { name: "Child's Profile", path: "/dashboard/profile", icon: UserIcon, color: "rose" },
      ],
    };

    return [...common, ...(role ? roleItems[role] || [] : [])];
  };

  const navItems = getNavItems();

  const isItemActive = (item: any) => {
    if (item.isSection) {
      return item.items.some((subItem: any) => location.pathname === subItem.path);
    }
    return location.pathname === item.path;
  };

  const getActiveNavItem = () => {
    for (const item of navItems) {
      if (item.isSection) {
        const activeSubItem = item.items.find((subItem: any) => location.pathname === subItem.path);
        if (activeSubItem) return activeSubItem;
      }
      if (location.pathname === item.path) return item;
    }
    // Match registration subroutes to Registration
    if (
      location.pathname.startsWith("/dashboard/admin/register-") ||
      location.pathname === "/dashboard/admin/create-teacher"
    ) {
      const reg = navItems.find((i: any) => i.path === "/dashboard/admin/registration");
      if (reg) return reg;
    }
    // Match academics subroutes to Academics
    const academicRoutes = [
      "/dashboard/admin/class-sections",
      "/dashboard/admin/stream-selection",
      "/dashboard/admin/subjects",
      "/dashboard/admin/teacher-assignment",
      "/dashboard/admin/timetable",
      "/dashboard/admin/exam-approval",
      "/dashboard/admin/grade-approval",
      "/dashboard/admin/graduation",
      "/dashboard/admin/promotion",
      "/dashboard/admin/report-cards",
    ];
    if (academicRoutes.includes(location.pathname)) {
      const acad = navItems.find((i: any) => i.path === "/dashboard/admin/academics");
      if (acad) return acad;
    }

    const studentRoutes = [
      "/dashboard/admin/conduct",
      "/dashboard/admin/activities",
      "/dashboard/admin/health",
    ];
    if (studentRoutes.includes(location.pathname)) {
      const stu = navItems.find((i: any) => i.path === "/dashboard/admin/students");
      if (stu) return stu;
    }

    const operationRoutes = [
      "/dashboard/admin/library",
      "/dashboard/admin/transportation",
      "/dashboard/fees",
    ];
    if (operationRoutes.includes(location.pathname)) {
      const op = navItems.find((i: any) => i.path === "/dashboard/admin/operations");
      if (op) return op;
    }

    const systemRoutes = [
      "/dashboard/analytics",
      "/dashboard/users",
      "/dashboard/admin/audit",
      "/dashboard/management",
      "/dashboard/admin/upload",
      "/dashboard/admin/links",
      "/dashboard/admin/add",
    ];
    if (systemRoutes.includes(location.pathname)) {
      const sys = navItems.find((i: any) => i.path === "/dashboard/admin/system");
      if (sys) return sys;
    }

    return navItems[0];
  };

  const activeItem = getActiveNavItem();

  // Search list construction
  const searchableItems = useMemo(() => {
    const list: { name: string; path: string; icon: any; category: string }[] = [];
    navItems.forEach((item: any) => {
      if (item.isSection && item.items) {
        item.items.forEach((sub: any) => {
          list.push({
            name: sub.name,
            path: sub.path,
            icon: sub.icon || item.icon,
            category: item.title || "Navigation",
          });
        });
      } else if (item.path) {
        list.push({
          name: item.name,
          path: item.path,
          icon: item.icon,
          category: "Quick Navigation",
        });
      }
    });

    list.push(
      { name: "My Profile", path: "/dashboard/profile", icon: UserIcon, category: "Account" },
      { name: "Notifications", path: "/dashboard/notifications", icon: Bell, category: "System" },
      { name: "School Transportation", path: "/dashboard/transportation", icon: Bus, category: "Services" }
    );

    const seen = new Set<string>();
    return list.filter((item) => {
      if (seen.has(item.path)) return false;
      seen.add(item.path);
      return true;
    });
  }, [navItems]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return searchableItems;
    const q = searchQuery.toLowerCase();
    return searchableItems.filter(
      (item) => item.name.toLowerCase().includes(q) || item.path.toLowerCase().includes(q)
    );
  }, [searchableItems, searchQuery]);

  const handleSelectSearchResult = (path: string) => {
    navigate(path);
    setSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg-page)] flex font-sans text-slate-900 overflow-x-hidden">
      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Main Sidebar */}
      <aside
        className={cn(
          "sidebar fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col py-6 px-4 flex-shrink-0 transition-transform duration-300 ease-in-out shadow-lg lg:shadow-none",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex items-center justify-between mb-6 px-2 flex-shrink-0">
          <div
            className="flex items-center gap-2.5 group cursor-pointer"
            onClick={() => {
              navigate("/");
              setSidebarOpen(false);
            }}
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-xl flex flex-col items-center justify-center gap-0.5 shadow-md shadow-indigo-600/25">
              <div className="w-4 h-[2px] bg-white rounded-full transition-all group-hover:w-5"></div>
              <div className="w-4 h-[2px] bg-white rounded-full transition-all group-hover:w-3"></div>
            </div>
            <span className="font-black tracking-tight text-xl text-slate-900">EDUPORTAL</span>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="space-y-1 pr-1 overflow-y-auto flex-1">
          {navItems.map((item) => {
            const itemColor = getColorClasses(item.color);
            const academicRoutes = [
              "/dashboard/admin/class-sections",
              "/dashboard/admin/stream-selection",
              "/dashboard/admin/subjects",
              "/dashboard/admin/teacher-assignment",
              "/dashboard/admin/timetable",
              "/dashboard/admin/exam-approval",
              "/dashboard/admin/grade-approval",
              "/dashboard/admin/graduation",
              "/dashboard/admin/promotion",
              "/dashboard/admin/report-cards",
            ];

            const studentRoutes = [
              "/dashboard/admin/conduct",
              "/dashboard/admin/activities",
              "/dashboard/admin/health",
            ];

            const operationRoutes = [
              "/dashboard/admin/library",
              "/dashboard/admin/transportation",
              "/dashboard/fees",
            ];

            const systemRoutes = [
              "/dashboard/analytics",
              "/dashboard/users",
              "/dashboard/admin/audit",
              "/dashboard/management",
              "/dashboard/admin/upload",
              "/dashboard/admin/links",
              "/dashboard/admin/add",
            ];

            const isCurrentActive =
              location.pathname === item.path ||
              (item.path !== "/dashboard" && location.pathname.startsWith(item.path + "/")) ||
              (item.path === "/dashboard/admin/registration" && (
                location.pathname.startsWith("/dashboard/admin/register-") ||
                location.pathname === "/dashboard/admin/create-teacher"
              )) ||
              (item.path === "/dashboard/admin/academics" && academicRoutes.includes(location.pathname)) ||
              (item.path === "/dashboard/admin/students" && studentRoutes.includes(location.pathname)) ||
              (item.path === "/dashboard/admin/operations" && operationRoutes.includes(location.pathname)) ||
              (item.path === "/dashboard/admin/system" && systemRoutes.includes(location.pathname));

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/dashboard"}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => {
                  const active = isActive || isCurrentActive;
                  return cn(
                    "nav-item flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-[14px] font-medium tracking-tight transition-all duration-150 select-none cursor-pointer",
                    active
                      ? "active !bg-indigo-600 !text-white font-semibold shadow-md shadow-indigo-600/25"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  );
                }}
              >
                {({ isActive }) => {
                  const active = isActive || isCurrentActive;
                  return (
                    <>
                      <item.icon
                        size={18}
                        strokeWidth={active ? 2.5 : 2}
                        className={cn(
                          "shrink-0 transition-colors",
                          active ? "!text-white !stroke-white" : itemColor.text
                        )}
                      />
                      <span
                        className={cn(
                          "truncate transition-colors",
                          active ? "!text-white font-semibold" : "text-slate-700"
                        )}
                      >
                        {item.name}
                      </span>
                    </>
                  );
                }}
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Bottom Account Card */}
        <div className="flex flex-col gap-2 pt-4 mt-auto border-t border-slate-100 flex-shrink-0">
          <button
            onClick={() => setAccountOpen(!accountOpen)}
            className="w-full px-3.5 py-3 bg-slate-50 hover:bg-slate-100/80 rounded-2xl border border-slate-200/60 transition-all text-left cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-white flex items-center justify-center font-black text-xs shadow-xs">
                {profile?.displayName?.[0] || user?.email?.[0]?.toUpperCase() || "U"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold leading-tight truncate text-slate-900">
                  {profile?.displayName || "User"}
                </p>
                <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-0.5">
                  {role} • Active
                </p>
              </div>
              <ChevronDown
                size={14}
                className={cn("text-slate-400 transition-transform", accountOpen && "rotate-180")}
              />
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col bg-slate-50/50 min-w-0 overflow-x-hidden">
        {/* Sleek Upgraded Header */}
        <header className="h-18 sm:h-20 bg-[rgba(255,255,255,0.75)] backdrop-blur-[20px] border-b border-[rgba(148,163,184,0.15)] px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-xs">
          {/* Left: Hamburger & Greeting */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              title="Open Navigation"
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Menu size={22} />
            </button>

            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center shrink-0">
              {React.createElement(greeting.icon, { size: 20 })}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 truncate">
                  {greeting.text}, <span className="text-indigo-600">{firstName}</span>
                </h1>
                <span className="hidden sm:inline-flex px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 font-bold text-[9px] uppercase tracking-wider border border-emerald-100">
                  {roleLabel}
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-400 mt-0.5 flex items-center gap-1.5 truncate">
                <span className="hover:text-slate-600 cursor-pointer" onClick={() => navigate("/")}>
                  EduPortal
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500 font-semibold">Admas International School</span>
                <span className="hidden md:inline text-slate-300">•</span>
                <span className="hidden md:inline text-indigo-600 font-semibold">Term 1 (2026/27)</span>
              </p>
            </div>
          </div>

          {/* Right: Quick Search, Date Badge, Notification, and User Profile */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Quick Search Bar trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden md:flex items-center gap-2.5 bg-slate-100/70 hover:bg-slate-100/90 border border-slate-200/70 rounded-2xl px-3.5 py-2 text-xs text-slate-500 hover:text-slate-700 transition-all w-52 lg:w-64 cursor-pointer shadow-xs group"
            >
              <Search size={14} className="text-slate-400 group-hover:text-indigo-600 transition-colors shrink-0" />
              <span className="flex-1 text-left font-medium truncate text-[11px]">Quick jump or search...</span>
              <kbd className="hidden lg:inline-flex items-center gap-0.5 text-[9px] font-mono font-bold bg-white px-1.5 py-0.5 rounded-md border border-slate-200 text-slate-400 shadow-2xs">
                <Command size={9} /> K
              </kbd>
            </button>

            {/* Mobile Search Button */}
            <button
              onClick={() => setSearchOpen(true)}
              title="Search"
              className="md:hidden p-2 rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Search size={19} />
            </button>

            {/* Date Pill (Desktop) */}
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-slate-100/60 border border-slate-200/60 text-[11px] font-bold text-slate-600">
              <Calendar size={13} className="text-indigo-600" />
              <span>{new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
            </div>

            {/* Notification Bell & Dropdown */}
            <div className="relative">
              <button
                title="Notifications"
                onClick={() => {
                  setNotificationsOpen((prev) => !prev);
                  setAccountOpen(false);
                }}
                className="relative p-2.5 text-slate-600 hover:text-indigo-600 bg-white border border-slate-200/80 hover:border-indigo-200 rounded-2xl transition-all shadow-xs cursor-pointer hover:scale-105 active:scale-95"
              >
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-rose-500 text-white rounded-full text-[10px] font-black flex items-center justify-center border-2 border-white shadow-xs">
                    {unreadCount}
                  </span>
                )}
                <Bell size={18} />
              </button>

              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200/80 z-50 overflow-hidden flex flex-col max-h-[85vh]"
                  >
                    {/* Header */}
                    <div className="p-3.5 border-b border-slate-100 bg-slate-50/80 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black uppercase text-slate-800 tracking-wider">
                          Notification Center
                        </span>
                        {unreadCount > 0 && (
                          <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-black">
                            {unreadCount} new
                          </span>
                        )}
                      </div>
                      {unreadCount > 0 && (
                        <button
                          onClick={markAllNotificationsRead}
                          className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer transition"
                        >
                          <CheckCheck size={13} />
                          <span>Mark all read</span>
                        </button>
                      )}
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex items-center gap-1 p-2 border-b border-slate-100 bg-white text-[11px] font-bold overflow-x-auto">
                      {(["all", "academic", "finance", "transport"] as const).map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveNotificationTab(tab)}
                          className={cn(
                            "px-2.5 py-1 rounded-lg capitalize transition cursor-pointer whitespace-nowrap",
                            activeNotificationTab === tab
                              ? "bg-indigo-600 text-white shadow-xs"
                              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                          )}
                        >
                          {tab === "all" ? "All" : tab}
                        </button>
                      ))}
                    </div>

                    {/* Notification List */}
                    <div className="overflow-y-auto divide-y divide-slate-100 max-h-[340px]">
                      {filteredNotifications.length === 0 ? (
                        <div className="p-8 text-center text-slate-400 text-xs">
                          No notifications in this category
                        </div>
                      ) : (
                        filteredNotifications.map((item) => (
                          <div
                            key={item.id}
                            onClick={() => handleNotificationClick(item)}
                            className={cn(
                              "p-3.5 flex items-start gap-3 transition cursor-pointer hover:bg-indigo-50/40",
                              item.unread ? "bg-blue-50/30" : "bg-white"
                            )}
                          >
                            <div
                              className={cn(
                                "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5",
                                item.category === "academic"
                                  ? "bg-blue-100 text-blue-600"
                                  : item.category === "finance"
                                  ? "bg-emerald-100 text-emerald-600"
                                  : item.category === "transport"
                                  ? "bg-amber-100 text-amber-600"
                                  : "bg-slate-100 text-slate-600"
                              )}
                            >
                              {item.category === "academic" && <Award size={15} />}
                              {item.category === "finance" && <CreditCard size={15} />}
                              {item.category === "transport" && <Bus size={15} />}
                              {item.category === "system" && <Sparkles size={15} />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2 mb-0.5">
                                <p className="text-xs font-bold text-slate-900 truncate">
                                  {item.title}
                                </p>
                                <span className="text-[10px] text-slate-400 shrink-0 font-medium">
                                  {item.time}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-600 leading-snug line-clamp-2">
                                {item.description}
                              </p>
                            </div>
                            {item.unread && (
                              <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 mt-2" />
                            )}
                          </div>
                        ))
                      )}
                    </div>

                    {/* Footer */}
                    <div className="p-2 border-t border-slate-100 bg-slate-50 text-center">
                      <button
                        onClick={() => {
                          setNotificationsOpen(false);
                          navigate("/dashboard/notifications");
                        }}
                        className="text-xs font-bold text-slate-700 hover:text-indigo-600 py-1 px-3 transition cursor-pointer"
                      >
                        Open Full Notifications Hub →
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Top-Right User Profile Card & Dropdown */}
            <div className="relative">
              <button
                onClick={() => setAccountOpen(!accountOpen)}
                className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 bg-white hover:bg-slate-50 border border-slate-200/80 rounded-2xl shadow-xs transition-all cursor-pointer active:scale-95"
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-white font-black text-xs flex items-center justify-center shadow-xs">
                  {profile?.displayName?.[0] || user?.email?.[0]?.toUpperCase() || "U"}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-bold text-slate-800 leading-tight truncate max-w-[95px]">
                    {profile?.displayName?.split(" ")[0] || "Account"}
                  </p>
                  <span className="text-[9px] font-black uppercase text-indigo-600 tracking-wider">
                    {role || "User"}
                  </span>
                </div>
                <ChevronDown
                  size={13}
                  className={cn("text-slate-400 transition-transform hidden sm:block", accountOpen && "rotate-180")}
                />
              </button>

              <AnimatePresence>
                {accountOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-1.5 z-50 overflow-hidden"
                  >
                    <div className="px-3.5 py-2.5 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {profile?.displayName || "Logged In"}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate mt-0.5">{user?.email}</p>
                    </div>
                    <div className="p-1 space-y-0.5">
                      <button
                        onClick={() => {
                          setAccountOpen(false);
                          navigate("/dashboard/profile");
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        <UserIcon size={14} />
                        My Profile
                      </button>
                      <button
                        onClick={() => {
                          setAccountOpen(false);
                          navigate("/dashboard/management");
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        <Settings size={14} />
                        Settings
                      </button>
                      <div className="my-1 border-t border-slate-100" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-rose-600 hover:bg-rose-50 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        <LogOut size={14} />
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page Content Body */}
        <div className="flex-1">
          <div className="max-w-7xl mx-auto p-4 sm:p-6 md:p-8 min-h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Global Command Palette / Quick Search Modal (Cmd+K) */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-100 overflow-hidden"
            >
              <div className="p-4 border-b border-slate-100 flex items-center gap-3">
                <Search size={18} className="text-indigo-600 shrink-0" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Type a page, tool, or subject to jump..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-slate-800 placeholder-slate-400 outline-none"
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                {searchResults.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-400 font-medium">
                    No results found for "{searchQuery}".
                  </div>
                ) : (
                  searchResults.map((item) => (
                    <button
                      key={item.path}
                      onClick={() => handleSelectSearchResult(item.path)}
                      className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-indigo-50 hover:text-indigo-600 transition-all text-left text-xs font-bold text-slate-700 cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-slate-100 group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center transition-colors">
                          <item.icon size={15} />
                        </div>
                        <div>
                          <p className="leading-tight">{item.name}</p>
                          <span className="text-[10px] font-normal text-slate-400 group-hover:text-indigo-400">
                            {item.category}
                          </span>
                        </div>
                      </div>
                      <ChevronRight size={14} className="text-slate-300 group-hover:text-indigo-500" />
                    </button>
                  ))
                )}
              </div>

              <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <span>Navigate quickly with search</span>
                <kbd className="px-2 py-0.5 bg-white border border-slate-200 rounded-md font-mono text-[10px]">
                  ESC to close
                </kbd>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
