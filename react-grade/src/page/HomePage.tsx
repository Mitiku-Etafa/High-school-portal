import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  CheckCircle,
  Award,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Star,
  Quote,
  BarChart3,
  ShieldCheck,
  Clock,
  Monitor,
  Check,
  Lock,
  Database,
  Megaphone,
  CheckCircle2,
  Send,
  Building,
  User,
  HelpCircle,
  ArrowRight,
  ExternalLink,
  LayoutDashboard,
} from "lucide-react";

const BRAND_NAME = "School Portal";
const BRAND_TAGLINE = "Ethiopian High School Management";

const HomePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState<"points" | "attendance" | "schedule">("points");
  


  // Accordion FAQ State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // School Stats
  const stats = [
    { number: "1,250+", label: "Students Enrolled", icon: Users },
    { number: "85+", label: "Qualified Teachers", icon: GraduationCap },
    { number: "12+", label: "Core Subjects", icon: BookOpen },
    { number: "98.5%", label: "Pass Rate", icon: Award },
  ];

  const trustPoints = [
    "MOE-Aligned Point System",
    "Secure Student Records",
    "Parent & Teacher Access",
  ];

  // Enhanced Features with Dashboard Links
  const features = [
    {
      icon: GraduationCap,
      title: "Student Management",
      desc: "Track student progress, attendance, points, and comprehensive academic performance in one dashboard.",
      gradient: "from-blue-500 to-indigo-600",
      dashboardLink: "/dashboard",
    },
    {
      icon: BookOpen,
      title: "Academic Management",
      desc: "Manage courses, exams, assignments, and automated point records effortlessly with real-time analytics.",
      gradient: "from-indigo-500 to-purple-600",
      dashboardLink: "/dashboard/grades",
    },
    {
      icon: Users,
      title: "Parent & Guardian Portal",
      desc: "Empower parents to monitor their child's academic trajectory, attendance alerts, and teacher notices instantly.",
      gradient: "from-sky-500 to-blue-600",
      dashboardLink: "/login",
    },
    {
      icon: Calendar,
      title: "Smart Timetable & Events",
      desc: "Organize class schedules, exam calendars, conflict-free room allocations, and school events automatically.",
      gradient: "from-emerald-500 to-teal-600",
      dashboardLink: "/dashboard/schedule",
    },
    {
      icon: Award,
      title: "Automated Report Generation",
      desc: "Generate official report cards, semester summaries, and Ministry-ready exports with a single click.",
      gradient: "from-amber-500 to-orange-600",
      dashboardLink: "/dashboard/reports",
    },
    {
      icon: CheckCircle,
      title: "Digital Attendance Tracking",
      desc: "Digitize daily roll-call, QR code check-ins, and automated leave request workflows for all class levels.",
      gradient: "from-violet-500 to-purple-600",
      dashboardLink: "/dashboard/attendance",
    },
  ];

  // Hero Slides
  const slides = [
    {
      title: "Modern High School Management for Ethiopia",
      subtitle: "Manage students, points, attendance, and reports in one secure platform built for Grades 9–12.",
      bgImage: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1920&auto=format&fit=crop",
    },
    {
      title: "Point-Based Results, Made Simple",
      subtitle: "Track semester points, publish report cards, and give parents real-time access to academic progress.",
      bgImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1920&auto=format&fit=crop",
    },
    {
      title: "Connected School Community",
      subtitle: "Bring administrators, teachers, students, and parents together with clear communication and live updates.",
      bgImage: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1920&auto=format&fit=crop",
    },
  ];

  // Testimonials
  const testimonials = [
    {
      quote: "We process over 1,200 student result reports in minutes instead of weeks. The point system matches exactly what the Ministry expects.",
      name: "Ato Dawit Mekonnen",
      title: "School Director",
      school: "Bole Community School, Addis Ababa",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=250&auto=format&fit=crop",
      rating: 5,
    },
    {
      quote: "Parents now check attendance and results on their phones. Our office calls dropped significantly within the first term.",
      name: "W/ro Selam Tesfaye",
      title: "Registrar",
      school: "Bahir Dar Preparatory School",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=250&auto=format&fit=crop",
      rating: 5,
    },
    {
      quote: "Entering points for five classes used to take hours. Now I finish in one session and focus on teaching.",
      name: "Ato Getachew Haile",
      title: "Physics Teacher",
      school: "Hawassa Secondary School",
      avatar: "https://images.unsplash.com/photo-1580894732413-801199341490?q=80&w=250&auto=format&fit=crop",
      rating: 5,
    },
  ];

  // Compliance & Security Standards
  const securityBadges = [
    {
      title: "MOE-Aligned Records",
      desc: "Structured to support Ethiopian high school reporting, point records, and semester summaries.",
      icon: ShieldCheck,
      badge: "Education Standard",
    },
    {
      title: "Role-Based Access",
      desc: "Separate secure access for admins, teachers, students, and parents with permission controls.",
      icon: Lock,
      badge: "Access Control",
    },
    {
      title: "256-Bit SSL Encryption",
      desc: "Student and school data is encrypted in transit and protected on secure cloud infrastructure.",
      icon: Database,
      badge: "Bank Level",
    },
    {
      title: "Daily Backups",
      desc: "Automated backups and reliable uptime so records stay safe and always available.",
      icon: Clock,
      badge: "High Availability",
    },
  ];

  // News & Events Data
  const newsEvents = {
    events: [
      {
        date: "MES 12",
        time: "2:00 PM",
        title: "Parent–Teacher Conference",
        location: "Main Hall & Online Portal",
        category: "Academic",
      },
      {
        date: "MES 25",
        time: "8:00 AM",
        title: "First Semester Examination Week",
        location: "All Classrooms",
        category: "Examination",
      },
      {
        date: "TIK 5",
        time: "10:00 AM",
        title: "Science & Innovation Fair",
        location: "Science Block",
        category: "Exhibition",
      },
    ],
    news: [
      {
        date: "Hamle 28, 2018",
        title: "New Point Analytics Dashboard Released",
        summary: "Teachers can review subject performance trends and identify students who need support early.",
        tag: "System Update",
      },
      {
        date: "Hamle 20, 2018",
        title: "2018/2019 Academic Calendar Published",
        summary: "Semester dates, examination weeks, and holiday schedules are now available in the portal.",
        tag: "Announcement",
      },
    ],
  };

  // FAQs
  const faqs = [
    {
      q: "How long does onboarding and setup take for our school?",
      a: "Most schools go live in under 5 business days! Our dedicated onboarding team handles complete data migration, role setup (Admins, Teachers, Students, Parents), and conducts live video training sessions for your staff.",
    },
    {
      q: "Can we import existing student records from Excel, CSV, or older systems?",
      a: "Yes! We support 1-click bulk import from Excel, CSV, and legacy SIS systems. Our smart mapping tool automatically formats rosters, parent contacts, historical points, and attendance history without data loss.",
    },
    {
      q: "Is there a dedicated mobile app or mobile portal for parents?",
      a: "Absolutely. The portal works on phones, tablets, and computers. Parents receive updates for attendance, points, and teacher messages.",
    },
    {
      q: "How is our school's data secured and backed up?",
      a: "Your data is protected with encryption, secure login, and daily backups. Only authorized staff and linked parents can access student records.",
    },
    {
      q: "Can parents with multiple children manage all of them under one login?",
      a: "Yes! The Parent Portal features a unified multi-child switcher, allowing parents to seamlessly flip between siblings' report cards, schedules, and attendance without relogging.",
    },
  ];

  // Auto slide for Hero
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobileMenu = () => setIsMenuOpen(false);



  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 antialiased selection:bg-emerald-500 selection:text-white">
      {/* Header */}
      <header className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/95 backdrop-blur-lg border-slate-800 shadow-lg shadow-slate-950/20"
          : "bg-slate-900/90 backdrop-blur-md border-slate-800/80"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[4.5rem]">
            <Link to="/home" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div className="leading-tight">
                <span className="text-xl font-extrabold text-white tracking-tight block">{BRAND_NAME}</span>
                <span className="text-[10px] font-semibold text-emerald-300/90 uppercase tracking-widest hidden sm:block">{BRAND_TAGLINE}</span>
              </div>
            </Link>

            {/* Desktop Nav: Navigation links grouped on the right, with Login at the far right corner */}
            <div className="hidden lg:flex items-center gap-8">
              <nav className="flex items-center gap-7">
                {[
                  { href: "#home", label: "Home" },
                  { href: "#preview", label: "Preview" },
                  { href: "#features", label: "Features" },
                  { href: "#news", label: "Events" },
                  { href: "#security", label: "Security" },
                  { href: "#faq", label: "FAQ" },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-slate-300 hover:text-white font-medium text-sm transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-emerald-400 after:transition-all hover:after:w-full"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {user ? (
                <Link
                  to="/dashboard"
                  className="px-5 py-2.5 text-white font-bold text-sm rounded-xl bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-900/30 transition-all hover:-translate-y-0.5 flex items-center gap-2"
                >
                  <LayoutDashboard size={16} />
                  <span>Dashboard</span>
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="px-5 py-2.5 text-white font-bold text-sm rounded-xl bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-900/30 transition-all hover:-translate-y-0.5 flex items-center gap-2"
                >
                  Login
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-slate-200 hover:text-white"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-slate-800 bg-slate-950/98">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-1">
              {[
                { href: "#home", label: "Home" },
                { href: "#preview", label: "Preview" },
                { href: "#features", label: "Features" },
                { href: "#news", label: "Events" },
                { href: "#security", label: "Security" },
                { href: "#faq", label: "FAQ" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="block py-3 px-2 text-slate-200 hover:text-white hover:bg-white/5 rounded-lg font-medium"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
                {user ? (
                  <Link
                    to="/dashboard"
                    onClick={closeMobileMenu}
                    className="px-6 py-2.5 text-center bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-sm flex items-center justify-center gap-2"
                  >
                    <LayoutDashboard size={16} />
                    Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    onClick={closeMobileMenu}
                    className="px-6 py-2.5 text-center bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-sm"
                  >
                    Login
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[88vh] overflow-hidden bg-slate-950 flex items-center justify-center">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
            style={{ backgroundImage: `url('${slide.bgImage}')` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-900/85 to-emerald-950/40" />
          </div>
        ))}

        <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
          <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-teal-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-30 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24 sm:py-28 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-emerald-100 text-sm font-medium mb-8 backdrop-blur-md">
            <ShieldCheck size={16} className="text-emerald-400" />
            <span>{BRAND_TAGLINE}</span>
          </div>

          <div key={currentSlide} className="animate-heroTextIn">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-6 leading-[1.12]">
              {slides[currentSlide].title}
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto mb-10 font-normal leading-relaxed">
              {slides[currentSlide].subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10">
            {user ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center gap-3 rounded-xl px-8 py-4 text-base font-bold text-white shadow-xl transition-all duration-300 hover:-translate-y-0.5 bg-blue-600 hover:bg-blue-500"
              >
                <LayoutDashboard size={20} />
                <span>Go to Dashboard</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-3 rounded-xl px-8 py-4 text-base font-bold text-white shadow-xl transition-all duration-300 hover:-translate-y-0.5 bg-emerald-600 hover:bg-emerald-500"
              >
                <Monitor size={20} />
                <span>Login to Portal</span>
                <ArrowRight size={18} />
              </Link>
            )}
            <a
              href="#preview"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-8 py-4 text-base font-bold text-white hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
            >
              <span>Explore Features</span>
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
            {trustPoints.map((point) => (
              <span key={point} className="inline-flex items-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                {point}
              </span>
            ))}
          </div>

          <div className="flex gap-2.5 mt-12">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "w-10 bg-emerald-400" : "w-2 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Product Preview */}
      <section id="preview" className="py-20 sm:py-24 bg-slate-900 text-white relative overflow-hidden scroll-mt-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-slate-900 to-slate-950 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-500/20">
              Live Software Preview
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              See the Portal in Action
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
              Explore how students, teachers, and administrators use the dashboard every day.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to={user ? "/dashboard" : "/login"}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg shadow-emerald-900/30 transition-all hover:-translate-y-0.5"
              >
                <LayoutDashboard size={16} />
                {user ? "Open My Dashboard" : "Login to Use Dashboard"}
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap justify-center p-1.5 rounded-2xl bg-slate-800/80 border border-slate-700/80 gap-1.5 max-w-xl mx-auto">
              <button
                onClick={() => setActiveTab("points")}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === "points"
                    ? "bg-emerald-600 text-white shadow-lg"
                    : "text-slate-400 hover:text-white hover:bg-slate-700/50"
                }`}
              >
                <BarChart3 size={18} />
                <span>Points & Analytics</span>
              </button>
              <button
                onClick={() => setActiveTab("attendance")}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === "attendance"
                    ? "bg-emerald-600 text-white shadow-lg"
                    : "text-slate-400 hover:text-white hover:bg-slate-700/50"
                }`}
              >
                <CheckCircle size={18} />
                <span>Attendance Tracker</span>
              </button>
              <button
                onClick={() => setActiveTab("schedule")}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === "schedule"
                    ? "bg-emerald-600 text-white shadow-lg"
                    : "text-slate-400 hover:text-white hover:bg-slate-700/50"
                }`}
              >
                <Calendar size={18} />
                <span>Smart Timetable</span>
              </button>
            </div>
          </div>

          <div className="relative rounded-2xl border border-slate-700/60 bg-slate-950/90 shadow-2xl overflow-hidden ring-1 ring-white/5">
            <div className="h-11 sm:h-12 bg-slate-900 border-b border-slate-800 px-3 sm:px-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="hidden sm:flex bg-slate-950 px-4 py-1 rounded-full text-xs font-mono text-slate-400 border border-slate-800 items-center gap-2 min-w-0">
                <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
                <span className="truncate">portal.school.et/dashboard/{activeTab}</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-[10px] sm:text-xs text-slate-400 font-medium">Live</span>
              </div>
            </div>

            <div className="p-6 md:p-8 min-h-[420px] bg-slate-950">
              {activeTab === "points" && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
                      <p className="text-xs text-slate-400 font-semibold">Average Point</p>
                      <p className="text-3xl font-black text-white mt-1">82.4 <span className="text-xs text-emerald-400 font-bold">+3.2 vs last semester</span></p>
                    </div>
                    <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
                      <p className="text-xs text-slate-400 font-semibold">Class Rank</p>
                      <p className="text-3xl font-black text-white mt-1">#4 <span className="text-xs text-blue-400 font-bold">Top 5% of Grade 12</span></p>
                    </div>
                    <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
                      <p className="text-xs text-slate-400 font-semibold">Subjects Completed</p>
                      <p className="text-3xl font-black text-white mt-1">10 / 12 <span className="text-xs text-indigo-400 font-bold">On track to graduate</span></p>
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <h4 className="text-sm font-bold text-slate-300 mb-4 uppercase tracking-wider flex items-center justify-between">
                      <span>Active Subject Performance</span>
                      <span className="text-xs text-indigo-400 font-normal">Semester 1 - 2026</span>
                    </h4>
                    <div className="space-y-4">
                      {[
                        { name: "Physics", teacher: "Ato A. Bekele", point: 88, progress: 88, color: "bg-blue-500" },
                        { name: "Mathematics", teacher: "W/ro M. Tadesse", point: 92, progress: 92, color: "bg-indigo-500" },
                        { name: "English", teacher: "Ato C. Hailu", point: 85, progress: 85, color: "bg-emerald-500" },
                        { name: "Chemistry", teacher: "Ato D. Mengistu", point: 90, progress: 90, color: "bg-purple-500" },
                      ].map((course) => (
                        <div key={course.name} className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-slate-950/60 rounded-lg border border-slate-800 gap-3">
                          <div>
                            <p className="font-bold text-white text-sm">{course.name}</p>
                            <p className="text-xs text-slate-400">{course.teacher}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="w-32 bg-slate-800 h-2.5 rounded-full overflow-hidden">
                              <div className={`h-full ${course.color}`} style={{ width: `${course.progress}%` }} />
                            </div>
                            <span className="font-extrabold text-white text-sm w-16 text-right">{course.point} pts</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "attendance" && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-center">
                    <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                      <p className="text-xs text-slate-400">Total Days Present</p>
                      <p className="text-2xl font-black text-emerald-400 mt-1">94 Days</p>
                    </div>
                    <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                      <p className="text-xs text-slate-400">Excused Absences</p>
                      <p className="text-2xl font-black text-amber-400 mt-1">2 Days</p>
                    </div>
                    <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                      <p className="text-xs text-slate-400">Unexcused</p>
                      <p className="text-2xl font-black text-slate-400 mt-1">0 Days</p>
                    </div>
                    <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                      <p className="text-xs text-slate-400">Attendance Rate</p>
                      <p className="text-2xl font-black text-blue-400 mt-1">97.9%</p>
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <h4 className="text-sm font-bold text-slate-300 mb-4">Recent Attendance Roll Call</h4>
                    <div className="space-y-3">
                      {[
                        { date: "Today - July 30", status: "Present", time: "8:00 AM", method: "QR Scanner Gate 1" },
                        { date: "Yesterday - July 29", status: "Present", time: "7:55 AM", method: "Biometric Kiosk" },
                        { date: "Monday - July 28", status: "Present", time: "8:02 AM", method: "Teacher Rollcall" },
                      ].map((item) => (
                        <div key={item.date} className="flex items-center justify-between p-3 bg-slate-950 rounded-lg border border-slate-800">
                          <span className="text-sm font-medium text-white">{item.date}</span>
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-slate-400">{item.time} ({item.method})</span>
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                              <Check size={12} /> {item.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "schedule" && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                    <h4 className="text-sm font-bold text-slate-300 mb-4 flex items-center justify-between">
                      <span>Today's Class Schedule (Grade 12A)</span>
                      <span className="text-xs text-blue-400 font-medium">Room 302 & Labs</span>
                    </h4>
                    <div className="space-y-3">
                      {[
                        { time: "08:00 AM - 09:30 AM", subject: "Physics", room: "Science Lab 102", status: "Completed" },
                        { time: "09:45 AM - 11:15 AM", subject: "Mathematics", room: "Room 204", status: "In Progress" },
                        { time: "11:30 AM - 12:30 PM", subject: "English", room: "Room 302", status: "Upcoming" },
                        { time: "01:30 PM - 03:00 PM", subject: "Chemistry", room: "Science Lab 4", status: "Upcoming" },
                      ].map((slot) => (
                        <div key={slot.subject} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-950 rounded-lg border border-slate-800 gap-2">
                          <div className="flex items-center gap-3">
                            <Clock size={16} className="text-indigo-400" />
                            <span className="text-sm font-mono text-slate-300">{slot.time}</span>
                          </div>
                          <div className="text-left sm:text-right">
                            <span className="font-bold text-white text-sm block">{slot.subject}</span>
                            <span className="text-xs text-slate-400">{slot.room}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-14 sm:py-16 bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className={`p-4 flex flex-col items-center text-center ${
                    i < stats.length - 1 ? "lg:border-r lg:border-white/15" : ""
                  }`}
                >
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center mb-3">
                    <Icon size={22} className="text-emerald-100" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold tracking-tight">{s.number}</div>
                  <div className="text-sm font-medium text-emerald-100/90 mt-1">{s.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security & Data Compliance Section */}
      <section id="security" className="py-20 sm:py-24 bg-slate-950 text-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950/60 border border-emerald-800/50 px-4 py-1.5 rounded-full">
              Data Protection
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 tracking-tight">
              Secure & Reliable by Design
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
              Schools trust us to protect student records with strong security and dependable uptime.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {securityBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.title}
                  className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between hover:border-emerald-500/40 transition-all duration-300 group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon size={24} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-800 text-emerald-300 border border-slate-700">
                        {badge.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{badge.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{badge.desc}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
                    <CheckCircle2 size={14} />
                    <span>Verified Standard</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* School News & Upcoming Events Section */}
      <section id="news" className="py-20 sm:py-24 bg-slate-900/80 text-white scroll-mt-24 relative overflow-hidden border-t border-slate-800/80">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-teal-950/20 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950/60 border border-emerald-800/50 px-4 py-1.5 rounded-full">
              School Life & Updates
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 tracking-tight">
              Events & Announcements
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
              Stay connected with the academic calendar, campus events, and portal updates.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Upcoming Events Widget */}
            <Link
              to={user ? "/dashboard/calendar" : "/login"}
              className="group bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-emerald-500/40 transition-all hover:shadow-2xl hover:shadow-emerald-950/20 block"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-emerald-900/30">
                    <Calendar size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-white">Upcoming Events</h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-emerald-300 bg-emerald-950/80 border border-emerald-800/60 px-3 py-1 rounded-full">2018 E.C.</span>
                  <ChevronRight size={18} className="text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>

              <div className="space-y-3">
                {newsEvents.events.map((evt) => (
                  <div key={evt.title} className="bg-slate-950/80 border border-slate-800/90 p-4 rounded-xl flex items-center gap-4 hover:border-emerald-500/30 transition-colors">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex flex-col items-center justify-center flex-shrink-0 shadow-md">
                      <span className="text-[10px] font-bold leading-none">{evt.date.split(" ")[0]}</span>
                      <span className="text-base font-bold leading-none mt-0.5">{evt.date.split(" ")[1]}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-emerald-950/70 text-emerald-300 rounded border border-emerald-800/60">
                          {evt.category}
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                          <Clock size={12} /> {evt.time}
                        </span>
                      </div>
                      <h4 className="font-bold text-white text-sm truncate">{evt.title}</h4>
                      <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                        <MapPin size={12} className="text-slate-500" /> {evt.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-slate-800 text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 group-hover:text-emerald-300 inline-flex items-center gap-1.5 transition-colors">
                  <Calendar size={14} /> View Full Academic Calendar
                </span>
              </div>
            </Link>

            {/* Latest Announcements Widget */}
            <Link
              to={user ? "/dashboard/announcements" : "/login"}
              className="group bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-teal-500/40 transition-all hover:shadow-2xl hover:shadow-teal-950/20 block"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-700 text-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-teal-900/30">
                    <Megaphone size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-white">Latest News</h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-teal-300 bg-teal-950/80 border border-teal-800/60 px-3 py-1 rounded-full">Announcements</span>
                  <ChevronRight size={18} className="text-slate-500 group-hover:text-teal-400 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>

              <div className="space-y-3">
                {newsEvents.news.map((item) => (
                  <div key={item.title} className="bg-slate-950/80 border border-slate-800/90 p-5 rounded-xl hover:border-teal-500/30 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 bg-teal-950/70 text-teal-300 rounded border border-teal-800/60">
                        {item.tag}
                      </span>
                      <span className="text-xs text-slate-400">{item.date}</span>
                    </div>
                    <h4 className="font-bold text-white text-base mb-2">{item.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.summary}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-slate-800 text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-400 group-hover:text-teal-300 inline-flex items-center gap-1.5 transition-colors">
                  <Megaphone size={14} /> View All Announcements in Portal
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-24 bg-slate-950 text-white scroll-mt-24 relative overflow-hidden border-t border-slate-800/80">
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950/60 border border-emerald-800/50 px-4 py-1.5 rounded-full">
              Complete Feature Suite
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4 tracking-tight">
              Built for Ethiopian High Schools
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
              Every tool your school needs to run efficiently, transparently, and in line with national standards.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <Link
                  key={f.title}
                  to={f.dashboardLink}
                  className="group rounded-2xl bg-slate-900/90 p-7 shadow-lg shadow-black/20 hover:shadow-2xl hover:shadow-emerald-950/20 border border-slate-800 hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1 flex flex-col cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${f.gradient} text-white shadow-md group-hover:scale-110 transition-transform`}>
                      <Icon size={22} strokeWidth={2} />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center group-hover:bg-emerald-500/20 group-hover:text-emerald-400 transition-all">
                      <ArrowRight size={16} />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors flex items-center gap-2">
                    {f.title}
                    <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-400" />
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-sm mb-4">
                    {f.desc}
                  </p>
                  <div className="mt-auto pt-3 text-xs font-bold text-emerald-400 group-hover:text-emerald-300 uppercase tracking-wider flex items-center gap-1.5 transition-colors">
                    <span>Open in Portal</span>
                    <ChevronRight size={14} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Accordion FAQ Section */}
      <section id="faq" className="py-20 sm:py-24 bg-slate-950 text-white scroll-mt-24 relative overflow-hidden border-t border-slate-800/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-950/60 border border-emerald-800/50 px-4 py-1.5 rounded-full">
              Got Questions?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-base text-slate-400 max-w-xl mx-auto">
              Common questions from school directors, registrars, and teachers.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.q}
                className="bg-slate-900/90 border border-slate-800 hover:border-slate-700/80 rounded-xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-white hover:text-emerald-400 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle size={18} className="text-emerald-400 flex-shrink-0" />
                    <span className="text-base">{faq.q}</span>
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-slate-500 transition-transform duration-300 flex-shrink-0 ${
                      openFaqIndex === index ? "rotate-180 text-emerald-400" : ""
                    }`}
                  />
                </button>
                {openFaqIndex === index && (
                  <div className="px-5 pb-5 pt-1 text-slate-300 leading-relaxed text-sm border-t border-slate-800/80 animate-fadeIn ml-9">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section id="testimonials" className="py-20 sm:py-24 bg-slate-900 text-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-900/30 border border-emerald-700/40 px-4 py-1.5 rounded-full">
              What Schools Say
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 tracking-tight">
              Trusted by School Leaders
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
              Feedback from directors, registrars, and teachers using the portal daily.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-slate-950 border border-slate-800 p-7 rounded-2xl flex flex-col justify-between hover:border-emerald-500/30 transition-all duration-300"
              >
                <div>
                  <div className="flex gap-1 text-amber-400 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <Quote size={28} className="text-emerald-500/30 mb-3" />
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-5 border-t border-slate-800">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-emerald-500/30"
                  />
                  <div>
                    <h4 className="font-semibold text-white text-sm">{t.name}</h4>
                    <p className="text-xs text-emerald-400">{t.title}</p>
                    <p className="text-[11px] text-slate-500">{t.school}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-800 via-teal-800 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,white,transparent_50%)] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-5 leading-tight">
            Ready to Modernize Your School?
          </h2>
          <p className="text-base sm:text-lg text-emerald-100 max-w-2xl mx-auto mb-8">
            Login to your dashboard to access student records, grades, and academic reports.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-8 py-4 text-base font-bold text-white shadow-xl shadow-blue-900/20 transition-all hover:-translate-y-0.5"
              >
                <LayoutDashboard size={20} />
                <span>Go to Dashboard</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-8 py-4 text-base font-bold text-white shadow-xl shadow-indigo-900/30 transition-all hover:-translate-y-0.5"
              >
                <span>Login to Portal</span>
                <ArrowRight size={18} />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-xl font-bold block">{BRAND_NAME}</span>
                  <span className="text-xs text-slate-500">{BRAND_TAGLINE}</span>
                </div>
              </div>
              <p className="text-slate-400 leading-relaxed text-sm">
                A modern platform for managing students, points, attendance, and reports in Ethiopian high schools.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-slate-300">Quick Links</h3>
              <ul className="space-y-3 text-sm">
                <li><Link to="/login" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-emerald-400" /> Login</Link></li>
                <li><Link to={user ? "/dashboard" : "/login"} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-emerald-400" /> {user ? "My Dashboard" : "Dashboard (Login)"}</Link></li>
                <li><a href="#preview" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-emerald-400" /> Portal Preview</a></li>
                <li><a href="#news" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-emerald-400" /> Events & News</a></li>
                <li><a href="#faq" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-emerald-400" /> FAQ</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-slate-300">School Modules</h3>
              <ul className="space-y-3 text-sm">
                <li><Link to={user ? "/dashboard/grades" : "/login"} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-emerald-400" /> Academics & Points</Link></li>
                <li><Link to={user ? "/dashboard/attendance" : "/login"} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-emerald-400" /> Attendance Roll-Call</Link></li>
                <li><Link to={user ? "/dashboard/reports" : "/login"} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-emerald-400" /> Reports & Report Cards</Link></li>
                <li><a href="#security" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-emerald-400" /> Data Security</a></li>
                <li><Link to={user ? "/dashboard/schedule" : "/login"} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-emerald-400" /> Timetables & Schedules</Link></li>
                <li><Link to={user ? "/dashboard/calendar" : "/login"} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-emerald-400" /> Academic Calendar</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-slate-300">Contact Info</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-400">Bole Sub City, Addis Ababa<br />Ethiopia</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span className="text-slate-400">+251 911 234 567</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span className="text-slate-400">info@schoolportal.et</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-900 pt-8">
            <p className="text-center text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>


    </div>
  );
};

export default HomePage;
