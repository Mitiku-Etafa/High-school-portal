import React, { useState } from "react";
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
  Bus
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

export default function Layout() {
  const { user, role, profile, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [academicsOpen, setAcademicsOpen] = useState(false);
  const [studentsOpen, setStudentsOpen] = useState(false);
  const [operationsOpen, setOperationsOpen] = useState(false);
  const [systemOpen, setSystemOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getNavItems = () => {
    const common = [
      { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard, color: "indigo" },
    ];

    const roleItems: any = {
      student: [
        { name: "Announcements", path: "/dashboard/announcements", icon: Megaphone, color: "indigo" },
        { name: "Reports", path: "/dashboard/reports", icon: FileText, color: "indigo" },
        { name: "My Classes", path: "/dashboard/student/courses", icon: BookOpen, color: "indigo" },
        { name: "Class Schedule", path: "/dashboard/schedule", icon: Calendar, color: "indigo" },
        { name: "Study Resources", path: "/dashboard/library", icon: LibraryIcon, color: "indigo" },
        { name: "Student ID", path: "/dashboard/id-card", icon: CreditCard, color: "indigo" },
        { name: "School Fees", path: "/dashboard/fees", icon: CreditCard, color: "indigo" },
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
        { name: "Announcements", path: "/dashboard/admin/announcements", icon: Megaphone, color: "rose" },
        { name: "Reports", path: "/dashboard/reports", icon: FileText, color: "indigo" },
        { 
          name: "Registration", 
          isSection: true,
          icon: UserPlus,
          color: "indigo",
          items: [
            { name: "Register Student", path: "/dashboard/admin/register-student", icon: UserRound, color: "indigo" },
            { name: "Register Parent", path: "/dashboard/admin/register-parent", icon: Parentheses, color: "emerald" },
            { name: "Create Teacher", path: "/dashboard/admin/create-teacher", icon: UserPlus, color: "amber" },
          ]
        },
        {
          name: "Academics",
          isSection: true,
          icon: BookOpen,
          color: "blue",
          items: [
            { name: "Class & Sections", path: "/dashboard/admin/class-sections", icon: School, color: "indigo" },
            { name: "Stream Selection", path: "/dashboard/admin/stream-selection", icon: Layers, color: "violet" },
            { name: "Subjects", path: "/dashboard/admin/subjects", icon: BookOpen, color: "emerald" },
            { name: "Teacher Assignment", path: "/dashboard/admin/teacher-assignment", icon: UserPlus, color: "amber" },
            { name: "Timetable", path: "/dashboard/admin/timetable", icon: Calendar, color: "blue" },
            { name: "Exam Approval", path: "/dashboard/admin/exam-approval", icon: ClipboardCheck, color: "rose" },
            { name: "Result Approval", path: "/dashboard/admin/grade-approval", icon: CheckCircle, color: "emerald" },
            { name: "Graduation", path: "/dashboard/admin/graduation", icon: GraduationCap, color: "indigo" },
          ],
        },
        {
          name: "Students",
          isSection: true,
          icon: UserRound,
          color: "emerald",
          items: [
            { name: "Conduct", path: "/dashboard/admin/conduct", icon: AlertTriangle, color: "amber" },
            { name: "Activities", path: "/dashboard/admin/activities", icon: Users, color: "rose" },
            { name: "Health Records", path: "/dashboard/admin/health", icon: Heart, color: "rose" },
          ],
        },
        {
          name: "Operations",
          isSection: true,
          icon: School,
          color: "amber",
          items: [
            { name: "Library", path: "/dashboard/admin/library", icon: BookOpen, color: "indigo" },
            { name: "Transportation", path: "/dashboard/admin/transportation", icon: Bus, color: "blue" },
            { name: "School Fees", path: "/dashboard/fees", icon: CreditCard, color: "emerald" },
          ],
        },
        {
          name: "System",
          isSection: true,
          icon: Settings,
          color: "violet",
          items: [
            { name: "Analytics", path: "/dashboard/analytics", icon: BarChart2, color: "indigo" },
            { name: "Access & IDs", path: "/dashboard/users", icon: UserCheck, color: "emerald" },
            { name: "Audit Logs", path: "/dashboard/admin/audit", icon: History, color: "amber" },
            { name: "Management", path: "/dashboard/management", icon: Settings, color: "blue" },
            { name: "Mass Ingest", path: "/dashboard/admin/upload", icon: ShieldAlert, color: "rose" },
            { name: "Relational Links", path: "/dashboard/admin/links", icon: MessageSquare, color: "violet" },
            { name: "Provisioning", path: "/dashboard/admin/add", icon: UserPlus, color: "emerald" },
          ],
        },
        { name: "Calendar", path: "/dashboard/calendar", icon: Calendar, color: "blue" },
      ],
      parent: [
        { name: "Announcements", path: "/dashboard/announcements", icon: Megaphone, color: "indigo" },
        { name: "Reports", path: "/dashboard/reports", icon: FileText, color: "indigo" },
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
    return navItems[0];
  };

  const activeItem = getActiveNavItem();
  const activeColor = getColorClasses(activeItem?.color || "indigo");

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] flex font-sans text-slate-900 overflow-x-hidden">
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col py-8 px-6 flex-shrink-0">
        <div className="flex items-center gap-2 mb-8 group cursor-pointer flex-shrink-0" onClick={() => navigate("/dashboard")}>
          <div className="w-8 h-8 bg-indigo-600 rounded flex flex-col items-center justify-center gap-0.5 shadow-sm">
            <div className="w-4 h-[2px] bg-white rounded-full transition-all group-hover:w-5"></div>
            <div className="w-4 h-[2px] bg-white rounded-full transition-all group-hover:w-3"></div>
          </div>
          <span className="font-bold tracking-tight text-xl">EDUPORTAL</span>
        </div>

        <nav className="space-y-1 pr-2 overflow-y-auto flex-1">
              {navItems.map((item, index) => {
                if (item.isSection) {
                  const isOpen = 
                    item.name === "Registration" ? registrationOpen :
                    item.name === "Academics" ? academicsOpen :
                    item.name === "Students" ? studentsOpen :
                    item.name === "Operations" ? operationsOpen :
                    item.name === "System" ? systemOpen : false;

                  const toggleOpen = () => {
                    if (item.name === "Registration") setRegistrationOpen(!registrationOpen);
                    else if (item.name === "Academics") setAcademicsOpen(!academicsOpen);
                    else if (item.name === "Students") setStudentsOpen(!studentsOpen);
                    else if (item.name === "Operations") setOperationsOpen(!operationsOpen);
                    else if (item.name === "System") setSystemOpen(!systemOpen);
                  };

                  const itemColor = getColorClasses(item.color);

                  return (
                    <div key={index} className="space-y-1">
                      <button
                        onClick={toggleOpen}
                        className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm text-slate-700 hover:bg-slate-50"
                      >
                        <div className="flex items-center gap-3">
                          <item.icon size={18} className={itemColor.text} />
                          <span className="text-slate-700">{item.name}</span>
                        </div>
                        {isOpen ? (
                          <ChevronDown size={16} className="text-slate-400" />
                        ) : (
                          <ChevronRight size={16} className="text-slate-400" />
                        )}
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="pl-4 space-y-1">
                              {item.items.map((subItem: any, subIndex: number) => {
                                const subColor = getColorClasses(subItem.color);
                                return (
                                  <NavLink
                                    key={subIndex}
                                    to={subItem.path}
                                    end
                                    className={({ isActive }) => cn(
                                      "flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 font-medium text-sm",
                                      isActive 
                                        ? `${subColor.bg} text-white shadow-md` 
                                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                                    )}
                                  >
                                    <subItem.icon 
                                      size={16} 
                                      strokeWidth={location.pathname === subItem.path ? 2.5 : 2}
                                      className={location.pathname === subItem.path ? "text-white" : subColor.text}
                                    />
                                    {subItem.name}
                                  </NavLink>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }
                const itemColor = getColorClasses(item.color);
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end
                    className={({ isActive }) => cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm",
                      isActive 
                        ? `${itemColor.bg} text-white shadow-md` 
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    <item.icon 
                      size={18} 
                      strokeWidth={location.pathname === item.path ? 2.5 : 2}
                      className={location.pathname === item.path ? "text-white" : itemColor.text}
                    />
                    {item.name}
                  </NavLink>
                );
              })}
        </nav>

        <div className="flex flex-col gap-2 pt-6 mt-auto border-t border-slate-100 flex-shrink-0">
          <button
            onClick={() => setAccountOpen(!accountOpen)}
            className="w-full px-4 py-4 bg-slate-50 rounded-xl border border-slate-100 group transition-all hover:bg-slate-100"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-300 flex items-center justify-center text-slate-600 font-bold text-xs ring-2 ring-white">
                {profile?.displayName?.[0] || user?.email?.[0]?.toUpperCase()}
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-xs font-bold leading-none truncate text-slate-900">
                  {profile?.displayName || "User"}
                </p>
                <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-tighter">
                  {role} • {user?.email?.split("@")[0]}
                </p>
              </div>
              <ChevronDown size={16} className={cn("text-slate-400 transition-transform", accountOpen && "rotate-180")} />
            </div>
          </button>

          <AnimatePresence>
            {accountOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="space-y-1 px-2">
                  <button
                    onClick={() => navigate("/dashboard/profile")}
                    className="w-full flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-slate-50 rounded-lg text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    <UserIcon size={16} />
                    My Profile
                  </button>
                  <button
                    onClick={() => navigate("/dashboard/management")}
                    className="w-full flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-slate-50 rounded-lg text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    <Settings size={16} />
                    Settings
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg text-xs font-bold uppercase tracking-wider transition-all"
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </aside>

      <main className="flex-1 flex flex-col bg-slate-50/50 overflow-x-hidden">
        <header className="h-24 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-10 flex items-center justify-between sticky top-0 z-50 shadow-sm">
          <div className="flex items-center gap-4">
            <div className={cn(
              "p-2.5 rounded-2xl shadow-lg transition-transform hover:scale-110",
              activeColor.bg, "text-white"
            )}>
              {React.createElement(activeItem?.icon || LayoutDashboard, {
                size: 24,
              })}
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-slate-900 flex items-center gap-3 italic">
                {activeItem?.name || "Dashboard"}
              </h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-0.5">
                Academic Term <span className={activeColor.text}>2026/27</span> • Session Live
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group hidden lg:block">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Quick search system..." 
                className="bg-slate-100/50 border border-slate-200 rounded-2xl px-11 py-2.5 text-sm w-72 focus:ring-4 focus:ring-indigo-500/10 focus:bg-white focus:border-indigo-400 transition-all outline-none"
              />
            </div>

            <div className="flex items-center gap-3">
              <button 
              title="Notifications"
                onClick={() => navigate("/dashboard/notifications")}
                className="relative p-3 text-slate-500 hover:text-indigo-600 bg-white border border-slate-200 hover:border-indigo-200 rounded-2xl transition-all shadow-sm hover:shadow-indigo-100"
              >
                <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white animate-pulse"></span>
                <Bell size={20} />
              </button>
            </div>
          </div>
        </header>
        
        <div className="flex-1">
          <div className="max-w-7xl mx-auto p-10 min-h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "circOut" }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
