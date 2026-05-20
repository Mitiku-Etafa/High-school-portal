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

export default function Layout() {
  const { user, role, profile, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getNavItems = () => {
    const common = [
      { name: "Dashboard", path: "/", icon: LayoutDashboard, color: "text-indigo-600" },
    ];

    const roleItems: any = {
      student: [
        { name: "Announcements", path: "/announcements", icon: Megaphone, color: "text-indigo-600" },
        { name: "My Results", path: "/grades", icon: Award, color: "text-emerald-600" },
        { name: "Attendance", path: "/attendance", icon: CheckSquare, color: "text-blue-600" },
        { name: "My Classes", path: "/student/courses", icon: BookOpen, color: "text-purple-600" },
        { name: "Class Schedule", path: "/schedule", icon: Calendar, color: "text-orange-600" },
        { name: "Exams", path: "/exams", icon: FileText, color: "text-rose-600" },
        { name: "Study Resources", path: "/library", icon: LibraryIcon, color: "text-cyan-600" },
        { name: "Student ID", path: "/id-card", icon: CreditCard, color: "text-amber-600" },
        { name: "School Fees", path: "/fees", icon: CreditCard, color: "text-green-600" },
      ],
      teacher: [
        { name: "Announcements", path: "/teacher/announcements", icon: Megaphone, color: "text-emerald-600" },
        { name: "Result Entry & Reports", path: "/teacher/grade-reports", icon: FileText, color: "text-emerald-600" },
        { name: "Attendance", path: "/attendance-management", icon: CheckSquare, color: "text-blue-600" },
        { name: "Assignments", path: "/assignments", icon: FileEdit, color: "text-violet-600" },
        { name: "My Subjects", path: "/teacher/courses", icon: BookOpen, color: "text-indigo-600" },
        { name: "Resources", path: "/resources", icon: BookOpen, color: "text-teal-600" },
      ],
      admin: [
        { name: "Announcements", path: "/admin/announcements", icon: Megaphone, color: "text-cyan-600" },
        { name: "Result Approval", path: "/admin/grade-approval", icon: CheckCircle, color: "text-cyan-600" },
        { 
          name: "Registration", 
          isSection: true,
          icon: UserPlus,
          color: "text-blue-600",
          items: [
            { name: "Register Student", path: "/admin/register-student", icon: UserRound, color: "text-blue-600" },
            { name: "Register Parent", path: "/admin/register-parent", icon: Parentheses, color: "text-pink-600" },
            { name: "Create Teacher", path: "/admin/create-teacher", icon: UserPlus, color: "text-purple-600" },
          ]
        },
        { name: "Class & Sections", path: "/admin/class-sections", icon: School, color: "text-indigo-600" },
        { name: "Stream Selection", path: "/admin/stream-selection", icon: Layers, color: "text-violet-600" },
        { name: "Subjects", path: "/admin/subjects", icon: BookOpen, color: "text-emerald-600" },
        { name: "Teacher Assignment", path: "/admin/teacher-assignment", icon: UserPlus, color: "text-indigo-600" },
        { name: "Timetable", path: "/admin/timetable", icon: Calendar, color: "text-violet-600" },
        { name: "Report Cards", path: "/admin/report-cards", icon: FileText, color: "text-blue-600" },
        { name: "Graduation", path: "/admin/graduation", icon: GraduationCap, color: "text-emerald-600" },
        { name: "Conduct", path: "/admin/conduct", icon: AlertTriangle, color: "text-amber-600" },
        { name: "Activities", path: "/admin/activities", icon: Users, color: "text-indigo-600" },
        { name: "Library", path: "/admin/library", icon: BookOpen, color: "text-amber-600" },
        { name: "Health Records", path: "/admin/health", icon: Heart, color: "text-rose-600" },
        { name: "Transportation", path: "/admin/transportation", icon: Bus, color: "text-indigo-600" },
        { name: "System Analytics", path: "/analytics", icon: BarChart2, color: "text-emerald-600" },
        { name: "Exam Approval", path: "/admin/exam-approval", icon: ClipboardCheck, color: "text-purple-600" },
        { name: "Access & IDs", path: "/users", icon: UserCheck, color: "text-orange-600" },
        { name: "Audit Logs", path: "/admin/audit", icon: History, color: "text-rose-600" },
        { name: "Provisioning", path: "/admin/add", icon: UserPlus, color: "text-amber-600" },
        { name: "Relational Links", path: "/admin/links", icon: MessageSquare, color: "text-green-600" },
        { name: "Management", path: "/management", icon: Settings, color: "text-slate-600" },
        { name: "Mass Ingest", path: "/admin/upload", icon: ShieldAlert, color: "text-red-600" },
        { name: "Reports Hub", path: "/reports-hub", icon: FileSearch, color: "text-indigo-600" },
        { name: "Calendar", path: "/calendar", icon: Calendar, color: "text-violet-600" },
      ],
      parent: [
        { name: "Announcements", path: "/announcements", icon: Megaphone, color: "text-indigo-600" },
        { name: "Child's Grades", path: "/parent/grades", icon: Award, color: "text-emerald-600" },
        { name: "Attendance", path: "/attendance", icon: CheckSquare, color: "text-blue-600" },
        { name: "Notifications", path: "/parent/notifications", icon: Bell, color: "text-purple-600" },
        { name: "School Fees", path: "/fees", icon: CreditCard, color: "text-orange-600" },
        { name: "Link Student", path: "/management", icon: UserPlus, color: "text-rose-600" },
        { name: "Child's Profile", path: "/profile", icon: UserIcon, color: "text-cyan-600" },
      ],
    };

    return [...common, ...(role ? roleItems[role] || [] : [])];
  };

  const navItems = getNavItems();

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC] flex font-sans text-slate-900">
      {/* Aside Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col py-8 px-6 flex-shrink-0">
        {/* Top Section (Logo + Nav) */}
        <div className="flex items-center gap-2 mb-8 group cursor-pointer flex-shrink-0" onClick={() => navigate("/")}>
          <div className="w-8 h-8 bg-indigo-600 rounded flex flex-col items-center justify-center gap-0.5 shadow-sm">
            <div className="w-4 h-[2px] bg-white rounded-full transition-all group-hover:w-5"></div>
            <div className="w-4 h-[2px] bg-white rounded-full transition-all group-hover:w-3"></div>
          </div>
          <span className="font-bold tracking-tight text-xl">EDUPORTAL</span>
        </div>

        <nav className="space-y-1 pr-2">
              {navItems.map((item, index) => {
                if (item.isSection) {
                  return (
                    <div key={index} className="space-y-1">
                      <button
                        onClick={() => setRegistrationOpen(!registrationOpen)}
                        className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm text-slate-700 hover:bg-slate-50"
                      >
                        <div className="flex items-center gap-3">
                          <item.icon size={18} className={item.color} />
                          <span className={item.color}>{item.name}</span>
                        </div>
                        {registrationOpen ? (
                          <ChevronDown size={16} className="text-slate-400" />
                        ) : (
                          <ChevronRight size={16} className="text-slate-400" />
                        )}
                      </button>
                      <AnimatePresence>
                        {registrationOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="pl-4 space-y-1">
                              {item.items.map((subItem: any, subIndex: number) => (
                                <NavLink
                                  key={subIndex}
                                  to={subItem.path}
                                  className={({ isActive }) => cn(
                                    "flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 font-medium text-sm",
                                    isActive 
                                      ? `bg-slate-100 ${subItem.color}` 
                                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                                  )}
                                >
                                  <subItem.icon 
                                    size={16} 
                                    strokeWidth={location.pathname === subItem.path ? 2.5 : 2}
                                    className={subItem.color}
                                  />
                                  {subItem.name}
                                </NavLink>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) => cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm",
                      isActive 
                        ? `bg-slate-100 ${item.color}` 
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    <item.icon 
                      size={18} 
                      strokeWidth={location.pathname === item.path ? 2.5 : 2}
                      className={item.color}
                    />
                    {item.name}
                  </NavLink>
                );
              })}
        </nav>

        {/* Bottom Section (Profile + Account Menu) */}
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

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col bg-slate-50/50">
        <header className="h-24 bg-white border-b border-slate-200 px-10 flex items-center justify-between sticky top-0 z-50">
          <div className="flex items-center gap-4">
            <div className={cn(
              "p-2.5 rounded-2xl bg-gradient-to-br shadow-lg transition-transform hover:scale-110",
              navItems.find(i => i.path === location.pathname)?.color.replace('text', 'from').replace('-600', '-500/20') || "from-indigo-500/20",
              "to-white border border-white/50"
            )}>
              {React.createElement(navItems.find(i => i.path === location.pathname)?.icon || LayoutDashboard, {
                size: 24,
                className: navItems.find(i => i.path === location.pathname)?.color || "text-indigo-600"
              })}
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-slate-900 flex items-center gap-3 italic">
                {navItems.find(i => i.path === location.pathname)?.name || "Dashboard"}
              </h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-0.5">
                Academic Term <span className="text-indigo-500">2026/27</span> • Session Live
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {/* Search with colorful focus ring */}
            <div className="relative group hidden lg:block">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Quick search system..." 
                className="bg-slate-100/50 border border-slate-200 rounded-2xl px-11 py-2.5 text-sm w-72 focus:ring-4 focus:ring-indigo-500/10 focus:bg-white focus:border-indigo-400 transition-all outline-none"
              />
            </div>

            <div className="flex items-center gap-3">
              {/* Colorful Notification Button */}
              <button 
              title="notification"
                onClick={() => navigate("/notifications")}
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
