import React, { useState, useEffect, useRef } from "react";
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
  Building,
  HelpCircle,
  ArrowRight,
  ExternalLink,
  LayoutDashboard,
  Globe,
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

  // Navigation & Language Selector States
  const [activeNavTab, setActiveNavTab] = useState<string>("home");
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState({ code: "EN", label: "English" });

  const languages = [
    { code: "EN", label: "English" },
    { code: "AM", label: "አማርኛ" },
    { code: "OM", label: "Afaan Oromoo" },
    { code: "TI", label: "ትግርኛ" },
  ];

  const navTabs = [
    { id: "home", href: "#home", label: "Home" },
    { id: "preview", href: "#preview", label: "Preview" },
    { id: "features", href: "#features", label: "Features" },
    { id: "news", href: "#news", label: "Events", badge: "New" },
    { id: "security", href: "#security", label: "Security" },
    { id: "faq", href: "#faq", label: "FAQ" },
  ];

  // Accordion FAQ State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // School Stats (Floating Glass Bento)
  const stats = [
    {
      number: "15,000+",
      label: "Students",
      icon: GraduationCap,
      iconBg: "bg-[#1877F2] text-white shadow-lg shadow-blue-500/30",
      arcFrom: "#38BDF8",
      arcTo: "#2563EB",
      glowColor: "rgba(37, 99, 235, 0.45)",
      bgHover: "hover:border-blue-200/80",
    },
    {
      number: "850+",
      label: "Teachers",
      icon: Users,
      iconBg: "bg-[#7C3AED] text-white shadow-lg shadow-purple-500/30",
      arcFrom: "#C084FC",
      arcTo: "#9333EA",
      glowColor: "rgba(147, 51, 234, 0.45)",
      bgHover: "hover:border-purple-200/80",
    },
    {
      number: "24+",
      label: "Subjects",
      icon: BookOpen,
      iconBg: "bg-[#10B981] text-white shadow-lg shadow-emerald-500/30",
      arcFrom: "#34D399",
      arcTo: "#059669",
      glowColor: "rgba(16, 185, 129, 0.45)",
      bgHover: "hover:border-emerald-200/80",
    },
    {
      number: "99.9%",
      label: "System Availability",
      icon: Star,
      iconBg: "bg-gradient-to-tr from-amber-500 to-orange-500 text-white shadow-lg shadow-orange-500/30",
      arcFrom: "#FBBF24",
      arcTo: "#EA580C",
      glowColor: "rgba(245, 158, 11, 0.45)",
      bgHover: "hover:border-amber-200/80",
    },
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
      gradient: "from-blue-600 to-indigo-600",
      dashboardLink: "/dashboard",
    },
    {
      icon: BookOpen,
      title: "Academic Management",
      desc: "Manage courses, exams, assignments, and automated point records effortlessly with real-time analytics.",
      gradient: "from-blue-500 to-sky-600",
      dashboardLink: "/dashboard/grades",
    },
    {
      icon: Users,
      title: "Parent & Guardian Portal",
      desc: "Empower parents to monitor their child's academic trajectory, attendance alerts, and teacher notices instantly.",
      gradient: "from-indigo-500 to-blue-600",
      dashboardLink: "/login",
    },
    {
      icon: Calendar,
      title: "Smart Timetable & Events",
      desc: "Organize class schedules, exam calendars, conflict-free room allocations, and school events automatically.",
      gradient: "from-blue-600 to-teal-600",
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
      gradient: "from-emerald-500 to-teal-600",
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
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop",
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

  const isClickScrollingRef = useRef(false);
  const clickScrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, tabId: string, href: string) => {
    e.preventDefault();
    setActiveNavTab(tabId);
    isClickScrollingRef.current = true;
    if (clickScrollTimeoutRef.current) clearTimeout(clickScrollTimeoutRef.current);

    if (tabId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const target = document.querySelector(href);
      if (target) {
        const headerOffset = 85;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }

    clickScrollTimeoutRef.current = setTimeout(() => {
      isClickScrollingRef.current = false;
    }, 850);
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);

      if (isClickScrollingRef.current) return;

      if (window.scrollY < 300) {
        setActiveNavTab("home");
        return;
      }

      const sectionOrder = [
        { id: "home", el: document.getElementById("home") },
        { id: "preview", el: document.getElementById("preview") },
        { id: "security", el: document.getElementById("security") },
        { id: "news", el: document.getElementById("news") },
        { id: "features", el: document.getElementById("features") },
        { id: "faq", el: document.getElementById("faq") },
      ];

      const scrollAnchor = 160;
      for (const section of sectionOrder) {
        if (section.el) {
          const rect = section.el.getBoundingClientRect();
          if (rect.top <= scrollAnchor && rect.bottom > scrollAnchor) {
            setActiveNavTab(section.id);
            break;
          }
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (clickScrollTimeoutRef.current) clearTimeout(clickScrollTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("#lang-selector-container")) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  const closeMobileMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 antialiased selection:bg-blue-600 selection:text-white">
      {/* 2. Header Container Specification */}
      <header className="sticky top-0 z-40 h-20 w-full bg-[rgba(255,255,255,0.75)] backdrop-blur-[20px] border-b border-[rgba(148,163,184,0.15)] shadow-xs transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 h-full flex items-center justify-between gap-4 lg:gap-6">
          {/* 3. Logo & Brand Typography */}
          <Link to="/home" className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 bg-[#2563EB] hover:bg-[#1D4ED8] rounded-2xl flex items-center justify-center transition-colors duration-150 shadow-xs">
              <GraduationCap size={22} className="text-[#FFFFFF]" />
            </div>
            <div className="leading-tight">
              <div className="text-[20px] font-black tracking-tight text-[#0F172A]">
                SchoolPortal <span className="text-[#2563EB] font-bold">Ethiopia</span>
              </div>
              <div className="text-[11px] font-semibold tracking-[0.05em] uppercase text-[#64748B] mt-0.5">
                High School Platform
              </div>
            </div>
          </Link>

          {/* 4. Navigation Tab Buttons (Normal, Hover, Active) */}
          <div className="hidden lg:flex items-center gap-1.5">
            {navTabs.map((tab) => {
              const isActive = activeNavTab === tab.id;
              return (
                <a
                  key={tab.id}
                  href={tab.href}
                  onClick={(e) => handleNavClick(e, tab.id, tab.href)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13px] font-bold min-h-[42px] cursor-pointer whitespace-nowrap transition-all duration-150 ${isActive
                    ? "bg-[#2563EB] text-[#FFFFFF] shadow-xs hover:bg-[#1D4ED8]"
                    : "bg-transparent text-[#334155] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                    }`}
                >
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span
                      className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ml-1.5 ${isActive
                        ? "bg-white/25 text-white"
                        : "bg-[#DBEAFE] text-[#2563EB]"
                        }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </div>

          {/* 5. Utility & Action Buttons (Right-Side Zone) */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* A. Language Selector Pill */}
            <div className="relative" id="lang-selector-container">
              <button
                type="button"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className={`min-h-[44px] px-3 py-2 rounded-xl text-[12px] font-bold text-[#0F172A] bg-[#F8FAFC] border transition-all duration-150 flex items-center gap-2 cursor-pointer ${langMenuOpen
                  ? "border-[#2563EB] shadow-[0_0_0_2px_rgba(37,99,235,0.15)] bg-[#F1F5F9]"
                  : "border-[#E2E8F0] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                  }`}
              >
                <Globe size={16} className="text-[#2563EB] shrink-0" />
                <span className="hidden sm:inline">{currentLang.label}</span>
                <span className="sm:hidden">{currentLang.code}</span>
                <ChevronDown
                  size={14}
                  className={`text-[#64748B] shrink-0 transition-transform duration-200 ${langMenuOpen ? "rotate-180 text-[#2563EB]" : ""
                    }`}
                />
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-44 bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl shadow-lg p-1.5 z-50">
                  {languages.map((lang) => {
                    const isSelected = currentLang.code === lang.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => {
                          setCurrentLang(lang);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[12px] font-bold transition-colors cursor-pointer ${isSelected
                          ? "bg-[#2563EB] text-white"
                          : "text-[#0F172A] hover:bg-slate-100"
                          }`}
                      >
                        <span>{lang.label}</span>
                        <span
                          className={`text-[10px] font-semibold uppercase ${isSelected ? "text-white/80" : "text-[#64748B]"
                            }`}
                        >
                          {lang.code}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* B. Action Button */}
            {user ? (
              <Link
                to="/dashboard"
                className="min-h-[44px] px-4.5 py-2.5 rounded-xl text-[13px] font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] shadow-xs transition-all duration-150 flex items-center gap-2 whitespace-nowrap cursor-pointer hover:-translate-y-0.5"
              >
                <LayoutDashboard size={16} />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="min-h-[44px] px-4.5 py-2.5 rounded-xl text-[13px] font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] shadow-xs transition-all duration-150 flex items-center gap-2 whitespace-nowrap cursor-pointer hover:-translate-y-0.5"
              >
                <span>Portal Login</span>
                <ArrowRight size={15} />
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-[#334155] hover:text-[#2563EB] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-[rgba(148,163,184,0.15)] bg-[rgba(255,255,255,0.95)] backdrop-blur-[20px] shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-1">
              {navTabs.map((tab) => {
                const isActive = activeNavTab === tab.id;
                return (
                  <a
                    key={tab.id}
                    href={tab.href}
                    onClick={(e) => {
                      handleNavClick(e, tab.id, tab.href);
                      closeMobileMenu();
                    }}
                    className={`py-2.5 px-3.5 rounded-xl text-[14px] font-bold flex items-center justify-between transition-colors ${isActive
                      ? "bg-[#2563EB] text-white"
                      : "text-[#334155] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
                      }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{tab.label}</span>
                      {tab.badge && (
                        <span
                          className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${isActive
                            ? "bg-white/25 text-white"
                            : "bg-[#DBEAFE] text-[#2563EB]"
                            }`}
                        >
                          {tab.badge}
                        </span>
                      )}
                    </div>
                    <ChevronRight
                      size={15}
                      className={isActive ? "text-white/80" : "text-[#64748B]"}
                    />
                  </a>
                );
              })}
              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                {user ? (
                  <Link
                    to="/dashboard"
                    onClick={closeMobileMenu}
                    className="min-h-[44px] px-5 py-2.5 text-center bg-[#2563EB] hover:bg-[#1D4ED8] text-[#FFFFFF] font-bold rounded-xl text-[13px] flex items-center justify-center gap-2 shadow-xs"
                  >
                    <LayoutDashboard size={16} />
                    <span>Dashboard</span>
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    onClick={closeMobileMenu}
                    className="min-h-[44px] px-5 py-2.5 text-center bg-[#2563EB] hover:bg-[#1D4ED8] text-[#FFFFFF] font-bold rounded-xl text-[13px] flex items-center justify-center gap-2 shadow-xs"
                  >
                    <span>Portal Login</span>
                    <ArrowRight size={15} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section with High-Visibility Campus Photography */}
      <section id="home" className="relative min-h-[85vh] overflow-hidden bg-slate-950 flex items-center justify-center">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out transform ${index === currentSlide ? "opacity-100 scale-100 z-10" : "opacity-0 scale-105 z-0"
              }`}
            style={{ backgroundImage: `url('${slide.bgImage}')` }}
          />
        ))}

        {/* Cinematic Scrim: deep enough for sharp contrast, light enough so the school architecture and students are vividly visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/50 to-slate-950/80 z-20 pointer-events-none" />

        {/* Ambient Glows */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
          <div className="absolute top-10 right-1/4 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-1/4 w-[400px] h-[400px] bg-indigo-600/15 rounded-full blur-3xl" />
        </div>

        <div className="relative z-30 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-12 sm:pt-24 sm:pb-14 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/25 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-8 shadow-sm backdrop-blur-md">
            <ShieldCheck size={16} className="text-blue-400" />
            <span>{BRAND_TAGLINE}</span>
          </div>

          <div key={currentSlide} className="animate-heroTextIn">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mb-6 leading-[1.12] drop-shadow-md">
              {slides[currentSlide].title}
            </h1>
            <p className="text-lg sm:text-xl text-slate-200 max-w-3xl mx-auto mb-10 font-medium leading-relaxed drop-shadow">
              {slides[currentSlide].subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10">
            {user ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl px-8 py-4 text-base font-bold text-[#FFFFFF] shadow-lg shadow-blue-500/30 transition-all duration-300 hover:-translate-y-0.5 bg-[#2563EB] hover:bg-[#1D4ED8]"
              >
                <LayoutDashboard size={18} />
                <span>Go to Dashboard</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl px-8 py-4 text-base font-bold text-[#FFFFFF] shadow-lg shadow-blue-500/30 transition-all duration-300 hover:-translate-y-0.5 bg-[#2563EB] hover:bg-[#1D4ED8]"
              >
                <Monitor size={18} />
                <span>Login to Portal</span>
                <ArrowRight size={17} />
              </Link>
            )}
            <a
              href="#preview"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 backdrop-blur-md px-8 py-4 text-base font-bold text-white hover:bg-white/20 transition-all duration-300 shadow-sm"
            >
              <span>Explore Features</span>
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-200">
            {trustPoints.map((point) => (
              <span key={point} className="inline-flex items-center gap-2 font-medium drop-shadow-sm">
                <CheckCircle2 size={16} className="text-blue-400 shrink-0" />
                {point}
              </span>
            ))}
          </div>

          <div className="flex gap-2.5 mt-8">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide ? "w-10 bg-blue-500" : "w-2 bg-white/40 hover:bg-white/60"
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Floating Glass Bento Stats Section */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-[#EFF5FF] via-[#E8F1FC] to-[#F8FAFC] relative overflow-hidden z-20 border-y border-blue-100/70">
        {/* Ambient atmospheric background elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Subtle curved dynamic ribbon like in the reference image */}
          <div className="absolute -top-24 left-1/3 w-[600px] h-[350px] bg-gradient-to-r from-blue-400/10 via-cyan-300/15 to-transparent rounded-full blur-3xl transform -rotate-12" />
          <div className="absolute -bottom-20 -left-10 w-[450px] h-[300px] bg-blue-300/10 rounded-full blur-3xl" />

          {/* Subtle architectural campus building watermark on the right */}
          <div className="absolute -right-12 -top-12 bottom-0 w-96 opacity-[0.08] pointer-events-none select-none hidden lg:block">
            <svg viewBox="0 0 400 300" className="w-full h-full object-cover" fill="currentColor">
              <rect x="40" y="40" width="320" height="260" rx="4" />
              <rect x="70" y="70" width="40" height="30" fill="white" />
              <rect x="130" y="70" width="40" height="30" fill="white" />
              <rect x="190" y="70" width="40" height="30" fill="white" />
              <rect x="250" y="70" width="40" height="30" fill="white" />
              <rect x="70" y="120" width="40" height="30" fill="white" />
              <rect x="130" y="120" width="40" height="30" fill="white" />
              <rect x="190" y="120" width="40" height="30" fill="white" />
              <rect x="250" y="120" width="40" height="30" fill="white" />
              <rect x="70" y="170" width="40" height="30" fill="white" />
              <rect x="130" y="170" width="40" height="30" fill="white" />
              <rect x="190" y="170" width="40" height="30" fill="white" />
              <rect x="250" y="170" width="40" height="30" fill="white" />
              <rect x="160" y="230" width="60" height="70" fill="white" />
            </svg>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className={`group relative bg-white/85 hover:bg-white backdrop-blur-xl border border-white/90 ${s.bgHover} rounded-[28px] sm:rounded-[32px] p-4 sm:p-5 shadow-[0_10px_30px_-6px_rgba(24,119,242,0.08),0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_-6px_rgba(24,119,242,0.18)] hover:-translate-y-1.5 transition-all duration-300 flex items-center gap-3.5 sm:gap-4 overflow-hidden`}
                >
                  {/* Subtle edge aura glow on the right */}
                  <div
                    className="absolute -right-6 top-1/2 -translate-y-1/2 w-24 h-24 rounded-full blur-2xl opacity-25 group-hover:opacity-60 transition-opacity duration-300 pointer-events-none"
                    style={{ backgroundColor: s.arcTo }}
                  />

                  {/* Left Circle Icon */}
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full ${s.iconBg} flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 z-10`}>
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.2]" />
                  </div>

                  {/* Value and Label */}
                  <div className="flex flex-col min-w-0 pr-6 sm:pr-8 z-10">
                    <span className="text-2xl sm:text-[28px] font-black text-slate-900 tracking-tight leading-none">
                      {s.number}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-500 mt-1.5 truncate">
                      {s.label}
                    </span>
                  </div>

                  {/* Glowing Edge Arc on Right */}
                  <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-20 pointer-events-none flex items-center justify-end overflow-visible pr-0.5">
                    <svg viewBox="0 0 50 84" className="w-12 sm:w-14 h-20 sm:h-22 overflow-visible" fill="none">
                      <path
                        d="M 8 6 A 38 38 0 0 1 8 78"
                        stroke={`url(#bento-arc-${i})`}
                        strokeWidth="5"
                        strokeLinecap="round"
                        className="transition-all duration-500 group-hover:stroke-[6px]"
                        style={{ filter: `drop-shadow(0 0 8px ${s.glowColor})` }}
                      />
                      <defs>
                        <linearGradient id={`bento-arc-${i}`} x1="0%" y1="0%" x2="40%" y2="100%">
                          <stop offset="0%" stopColor={s.arcFrom} />
                          <stop offset="100%" stopColor={s.arcTo} />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* Interactive Product Preview */}
      <section id="preview" className="pt-14 pb-20 sm:pt-16 sm:pb-24 bg-white text-slate-900 relative overflow-hidden scroll-mt-24 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4 border border-blue-200">
              Live Software Preview
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              See the Portal in Action
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-500 max-w-2xl mx-auto">
              Explore how students, teachers, and administrators use the dashboard every day.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to={user ? "/dashboard" : "/login"}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-[#FFFFFF] text-sm font-bold shadow-md shadow-blue-500/25 transition-all hover:-translate-y-0.5"
              >
                <LayoutDashboard size={16} />
                {user ? "Open My Dashboard" : "Login to Use Dashboard"}
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap justify-center p-1.5 rounded-2xl bg-slate-100 border border-slate-200 gap-1.5 max-w-xl mx-auto">
              <button
                onClick={() => setActiveTab("points")}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === "points"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
              >
                <BarChart3 size={18} />
                <span>Points & Analytics</span>
              </button>
              <button
                onClick={() => setActiveTab("attendance")}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === "attendance"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
              >
                <CheckCircle size={18} />
                <span>Attendance Tracker</span>
              </button>
              <button
                onClick={() => setActiveTab("schedule")}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === "schedule"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
              >
                <Calendar size={18} />
                <span>Smart Timetable</span>
              </button>
            </div>
          </div>

          <div className="relative rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden">
            <div className="h-11 sm:h-12 bg-slate-100 border-b border-slate-200 px-3 sm:px-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="w-3 h-3 rounded-full bg-rose-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="hidden sm:flex bg-white px-4 py-1 rounded-full text-xs font-mono text-slate-600 border border-slate-200 items-center gap-2 min-w-0 shadow-xs">
                <ShieldCheck size={14} className="text-blue-600 shrink-0" />
                <span className="truncate">portal.school.et/dashboard/{activeTab}</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] sm:text-xs text-slate-500 font-semibold">Live</span>
              </div>
            </div>

            <div className="p-6 md:p-8 min-h-[400px] bg-slate-50/60">
              {activeTab === "points" && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs">
                      <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Average Point</p>
                      <p className="text-3xl font-black text-slate-900 mt-1">82.4 <span className="text-xs text-emerald-600 font-bold">+3.2 vs last term</span></p>
                    </div>
                    <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs">
                      <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Class Rank</p>
                      <p className="text-3xl font-black text-slate-900 mt-1">#4 <span className="text-xs text-blue-600 font-bold">Top 5% of Grade 12</span></p>
                    </div>
                    <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs">
                      <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Subjects Completed</p>
                      <p className="text-3xl font-black text-slate-900 mt-1">10 / 12 <span className="text-xs text-indigo-600 font-bold">On track</span></p>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
                    <h4 className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-wider flex items-center justify-between">
                      <span className="text-slate-800">Active Subject Performance</span>
                      <span className="text-blue-600 font-semibold">Semester 1 • 2026</span>
                    </h4>
                    <div className="space-y-3">
                      {[
                        { name: "Physics", teacher: "Ato A. Bekele", point: 88, progress: 88, color: "bg-blue-600" },
                        { name: "Mathematics", teacher: "W/ro M. Tadesse", point: 92, progress: 92, color: "bg-indigo-600" },
                        { name: "English", teacher: "Ato C. Hailu", point: 85, progress: 85, color: "bg-emerald-600" },
                        { name: "Chemistry", teacher: "Ato D. Mengistu", point: 90, progress: 90, color: "bg-purple-600" },
                      ].map((course) => (
                        <div key={course.name} className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200/70 gap-3">
                          <div>
                            <p className="font-bold text-slate-900 text-sm">{course.name}</p>
                            <p className="text-xs text-slate-500">{course.teacher}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="w-32 bg-slate-200 h-2.5 rounded-full overflow-hidden">
                              <div className={`h-full ${course.color}`} style={{ width: `${course.progress}%` }} />
                            </div>
                            <span className="font-black text-slate-900 text-sm w-16 text-right">{course.point} pts</span>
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
                    <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
                      <p className="text-xs text-slate-500 font-bold uppercase">Total Days Present</p>
                      <p className="text-2xl font-black text-emerald-600 mt-1">94 Days</p>
                    </div>
                    <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
                      <p className="text-xs text-slate-500 font-bold uppercase">Excused Absences</p>
                      <p className="text-2xl font-black text-amber-600 mt-1">2 Days</p>
                    </div>
                    <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
                      <p className="text-xs text-slate-500 font-bold uppercase">Unexcused</p>
                      <p className="text-2xl font-black text-slate-500 mt-1">0 Days</p>
                    </div>
                    <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
                      <p className="text-xs text-slate-500 font-bold uppercase">Attendance Rate</p>
                      <p className="text-2xl font-black text-blue-600 mt-1">97.9%</p>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
                    <h4 className="text-sm font-bold text-slate-800 mb-4">Recent Attendance Roll Call</h4>
                    <div className="space-y-2.5">
                      {[
                        { date: "Today - July 30", status: "Present", time: "8:00 AM", method: "QR Scanner Gate 1" },
                        { date: "Yesterday - July 29", status: "Present", time: "7:55 AM", method: "Biometric Kiosk" },
                        { date: "Monday - July 28", status: "Present", time: "8:02 AM", method: "Teacher Rollcall" },
                      ].map((item) => (
                        <div key={item.date} className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200/70">
                          <span className="text-sm font-bold text-slate-800">{item.date}</span>
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-slate-500 font-medium">{item.time} ({item.method})</span>
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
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
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
                    <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center justify-between">
                      <span>Today's Class Schedule (Grade 12A)</span>
                      <span className="text-xs text-blue-600 font-bold">Room 302 & Labs</span>
                    </h4>
                    <div className="space-y-3">
                      {[
                        { time: "08:00 AM - 09:30 AM", subject: "Physics", room: "Science Lab 102", status: "Completed" },
                        { time: "09:45 AM - 11:15 AM", subject: "Mathematics", room: "Room 204", status: "In Progress" },
                        { time: "11:30 AM - 12:30 PM", subject: "English", room: "Room 302", status: "Upcoming" },
                        { time: "01:30 PM - 03:00 PM", subject: "Chemistry", room: "Science Lab 4", status: "Upcoming" },
                      ].map((slot) => (
                        <div key={slot.subject} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200/80 gap-2">
                          <div className="flex items-center gap-3">
                            <Clock size={16} className="text-blue-600" />
                            <span className="text-sm font-mono text-slate-600 font-medium">{slot.time}</span>
                          </div>
                          <div className="text-left sm:text-right">
                            <span className="font-bold text-slate-900 text-sm block">{slot.subject}</span>
                            <span className="text-xs text-slate-500">{slot.room}</span>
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
      {/* Security & Data Compliance Section */}
      <section id="security" className="py-20 sm:py-24 bg-[#F8FAFC] text-slate-900 scroll-mt-24 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 border border-blue-200 px-4 py-1.5 rounded-full">
              Data Protection
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-4 tracking-tight">
              Secure & Reliable by Design
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-500 max-w-2xl mx-auto">
              Schools trust us to protect student records with strong security and dependable uptime.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {securityBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.title}
                  className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between hover:border-blue-400 hover:shadow-lg transition-all duration-300 group shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Icon size={24} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-100 text-slate-700 border border-slate-200">
                        {badge.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{badge.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{badge.desc}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-blue-600">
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
      <section id="news" className="py-20 sm:py-24 bg-white text-slate-900 scroll-mt-24 relative overflow-hidden border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 border border-blue-200 px-4 py-1.5 rounded-full">
              School Life & Updates
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-4 tracking-tight">
              Events & Announcements
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-500 max-w-2xl mx-auto">
              Stay connected with the academic calendar, campus events, and portal updates.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Upcoming Events Widget */}
            <Link
              to={user ? "/dashboard/calendar" : "/login"}
              className="group bg-slate-50/70 border border-slate-200 rounded-2xl p-6 sm:p-8 hover:border-blue-400 transition-all hover:shadow-xl hover:bg-white block shadow-xs"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center group-hover:scale-105 transition-transform shadow-md shadow-blue-500/25">
                    <Calendar size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Upcoming Events</h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">2018 E.C.</span>
                  <ChevronRight size={18} className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>

              <div className="space-y-3">
                {newsEvents.events.map((evt) => (
                  <div key={evt.title} className="bg-white border border-slate-200 p-4 rounded-xl flex items-center gap-4 hover:border-blue-300 transition-colors shadow-xs">
                    <div className="w-14 h-14 rounded-xl bg-blue-600 text-white flex flex-col items-center justify-center flex-shrink-0 shadow-sm">
                      <span className="text-[10px] font-bold leading-none">{evt.date.split(" ")[0]}</span>
                      <span className="text-base font-bold leading-none mt-0.5">{evt.date.split(" ")[1]}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-blue-50 text-blue-700 rounded border border-blue-200">
                          {evt.category}
                        </span>
                        <span className="text-xs text-slate-500 flex items-center gap-1 font-mono">
                          <Clock size={12} /> {evt.time}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-sm truncate">{evt.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                        <MapPin size={12} className="text-slate-400" /> {evt.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-slate-200 text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 group-hover:text-blue-700 inline-flex items-center gap-1.5 transition-colors">
                  <Calendar size={14} /> View Full Academic Calendar
                </span>
              </div>
            </Link>

            {/* Latest Announcements Widget */}
            <Link
              to={user ? "/dashboard/announcements" : "/login"}
              className="group bg-slate-50/70 border border-slate-200 rounded-2xl p-6 sm:p-8 hover:border-blue-400 transition-all hover:shadow-xl hover:bg-white block shadow-xs"
            >
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center group-hover:scale-105 transition-transform shadow-md shadow-blue-500/25">
                    <Megaphone size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Latest News</h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">Announcements</span>
                  <ChevronRight size={18} className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>

              <div className="space-y-3">
                {newsEvents.news.map((item) => (
                  <div key={item.title} className="bg-white border border-slate-200 p-5 rounded-xl hover:border-blue-300 transition-colors shadow-xs">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 bg-blue-50 text-blue-700 rounded border border-blue-200">
                        {item.tag}
                      </span>
                      <span className="text-xs text-slate-500">{item.date}</span>
                    </div>
                    <h4 className="font-bold text-slate-900 text-base mb-1.5">{item.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.summary}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-slate-200 text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 group-hover:text-blue-700 inline-flex items-center gap-1.5 transition-colors">
                  <Megaphone size={14} /> View All Announcements in Portal
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-24 bg-[#F8FAFC] text-slate-900 scroll-mt-24 relative overflow-hidden border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 border border-blue-200 px-4 py-1.5 rounded-full">
              Complete Feature Suite
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-4 tracking-tight">
              Built for Ethiopian High Schools
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-500 max-w-2xl mx-auto">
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
                  className="group rounded-2xl bg-white p-7 shadow-xs hover:shadow-xl border border-slate-200/90 hover:border-blue-400 transition-all duration-300 hover:-translate-y-1 flex flex-col cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${f.gradient} text-white shadow-md group-hover:scale-105 transition-transform`}>
                      <Icon size={22} strokeWidth={2} />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <ArrowRight size={16} />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors flex items-center gap-2">
                    {f.title}
                    <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
                  </h3>
                  <p className="text-slate-500 leading-relaxed text-sm mb-4">
                    {f.desc}
                  </p>
                  <div className="mt-auto pt-3 text-xs font-bold text-blue-600 group-hover:text-blue-700 uppercase tracking-wider flex items-center gap-1.5 transition-colors">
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
      <section id="faq" className="py-20 sm:py-24 bg-white text-slate-900 scroll-mt-24 relative overflow-hidden border-b border-slate-200/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 border border-blue-200 px-4 py-1.5 rounded-full">
              Got Questions?
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-4 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-base text-slate-500 max-w-xl mx-auto">
              Common questions from school directors, registrars, and teachers.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.q}
                className="bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-blue-600 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle size={18} className="text-blue-600 flex-shrink-0" />
                    <span className="text-base">{faq.q}</span>
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-slate-400 transition-transform duration-300 flex-shrink-0 ${openFaqIndex === index ? "rotate-180 text-blue-600" : ""
                      }`}
                  />
                </button>
                {openFaqIndex === index && (
                  <div className="px-5 pb-5 pt-1 text-slate-600 leading-relaxed text-sm border-t border-slate-200/80 animate-fadeIn ml-9">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section id="testimonials" className="py-20 sm:py-24 bg-[#F8FAFC] text-slate-900 scroll-mt-24 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 border border-blue-200 px-4 py-1.5 rounded-full">
              What Schools Say
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-4 tracking-tight">
              Trusted by School Leaders
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-500 max-w-2xl mx-auto">
              Feedback from directors, registrars, and teachers using the portal daily.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white border border-slate-200 p-7 rounded-2xl flex flex-col justify-between hover:border-blue-300 hover:shadow-lg transition-all duration-300 shadow-xs"
              >
                <div>
                  <div className="flex gap-1 text-amber-400 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <Quote size={28} className="text-blue-500/20 mb-3" />
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-5 border-t border-slate-100">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-blue-500/20"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                    <p className="text-xs text-blue-600 font-semibold">{t.title}</p>
                    <p className="text-[11px] text-slate-400">{t.school}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-10 sm:p-14 text-white text-center shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4 leading-tight">
                Ready to Modernize Your School?
              </h2>
              <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto mb-8 font-medium">
                Login to your dashboard to access student records, grades, and academic reports.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {user ? (
                  <Link
                    to="/dashboard"
                    style={{ color: '#1e3a8a' }}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-blue-900 !text-blue-900 hover:bg-blue-50 px-8 py-4 text-base font-bold shadow-lg transition-all hover:scale-105 active:scale-95"
                  >
                    <LayoutDashboard size={20} className="text-blue-900 shrink-0" />
                    <span className="text-blue-900 font-bold">Go to Dashboard</span>
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    style={{ color: '#1d4ed8' }}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-blue-700 !text-blue-700 hover:bg-blue-50 hover:text-blue-800 px-8 py-4 text-base font-bold shadow-lg transition-all hover:scale-105 active:scale-95"
                  >
                    <span className="text-blue-700 !text-blue-700 font-bold">Login to Portal</span>
                    <ArrowRight size={18} className="text-blue-700 !text-blue-700 shrink-0" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-500/25">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xl font-bold block">{BRAND_NAME}</span>
                  <span className="text-xs text-slate-400">{BRAND_TAGLINE}</span>
                </div>
              </div>
              <p className="text-slate-400 leading-relaxed text-sm">
                A modern platform for managing students, points, attendance, and reports in Ethiopian high schools.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-slate-200">Quick Links</h3>
              <ul className="space-y-3 text-sm">
                <li><Link to="/login" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-blue-400" /> Login</Link></li>
                <li><Link to={user ? "/dashboard" : "/login"} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-blue-400" /> {user ? "My Dashboard" : "Dashboard (Login)"}</Link></li>
                <li><a href="#preview" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-blue-400" /> Portal Preview</a></li>
                <li><a href="#news" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-blue-400" /> Events & News</a></li>
                <li><a href="#faq" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-blue-400" /> FAQ</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-slate-200">School Modules</h3>
              <ul className="space-y-3 text-sm">
                <li><Link to={user ? "/dashboard/grades" : "/login"} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-blue-400" /> Academics & Points</Link></li>
                <li><Link to={user ? "/dashboard/attendance" : "/login"} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-blue-400" /> Attendance Roll-Call</Link></li>
                <li><Link to={user ? "/dashboard/reports" : "/login"} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-blue-400" /> Reports & Report Cards</Link></li>
                <li><a href="#security" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-blue-400" /> Data Security</a></li>
                <li><Link to={user ? "/dashboard/schedule" : "/login"} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-blue-400" /> Timetables & Schedules</Link></li>
                <li><Link to={user ? "/dashboard/calendar" : "/login"} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2"><ChevronRight className="w-4 h-4 text-blue-400" /> Academic Calendar</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-slate-200">Contact Info</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-400">Bole Sub City, Addis Ababa<br />Ethiopia</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  <span className="text-slate-400">+251 911 234 567</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  <span className="text-slate-400">info@schoolportal.et</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8">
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
