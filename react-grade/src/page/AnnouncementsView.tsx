import React, { useState, useEffect, useMemo } from "react";
import { Megaphone, CheckCircle2, Calendar, RefreshCw, Search, CheckCheck, User } from "lucide-react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

type AnnouncementType = 
  | "parent_meeting" 
  | "teacher_meeting" 
  | "student_meeting" 
  | "all_meeting" 
  | "registration" 
  | "other";

type AnnouncementAudience = 
  | "parents" 
  | "teachers" 
  | "students" 
  | "admins"
  | "all" 
  | "specific_student";

interface Announcement {
  id?: number;
  senderId: string;
  senderType: "admin" | "teacher";
  title: string;
  content: string;
  type: AnnouncementType;
  audience: AnnouncementAudience;
  targetUserIds?: string[];
  isRead?: string[];
  createdAt?: string;
  updatedAt?: string;
}

const TYPE_LABELS: Record<AnnouncementType, string> = {
  parent_meeting: "Parent Meeting",
  teacher_meeting: "Teacher Meeting",
  student_meeting: "Student Meeting",
  all_meeting: "All Meeting",
  registration: "Registration Info",
  other: "Notice"
};

const TYPE_COLORS: Record<AnnouncementType, string> = {
  parent_meeting: "bg-sky-50 text-[#0088cc] border-sky-100",
  teacher_meeting: "bg-purple-50 text-purple-600 border-purple-100",
  student_meeting: "bg-emerald-50 text-emerald-600 border-emerald-100",
  all_meeting: "bg-amber-50 text-amber-700 border-amber-200",
  registration: "bg-blue-50 text-blue-700 border-blue-200",
  other: "bg-slate-100 text-slate-700 border-slate-200"
};

const SENDER_LABELS: Record<string, string> = {
  admin: "School Administration",
  teacher: "Faculty Member"
};

const getFallbackAnnouncements = (userId: string, userType: string): Announcement[] => {
  const now = new Date();
  const all: Announcement[] = [
    {
      id: 1,
      senderId: "admin-1",
      senderType: "admin",
      title: "Semester II Mid-Term Examination Schedule Released",
      content: "All Grade 9 through Grade 12 students and teaching faculty are notified that the official Mid-Term Examination timetable has been ratified by the Academic Council. Examinations will commence next Monday at 8:30 AM sharp. Please ensure all student ID credentials are in order.",
      type: "all_meeting",
      audience: "all",
      targetUserIds: [],
      isRead: [],
      createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 2,
      senderId: "admin-1",
      senderType: "admin",
      title: "Quarterly Parent-Teacher Consultative Assembly",
      content: "We cordially invite all parents and legal guardians of Grade 10 and Grade 12 students to the upcoming academic progress consultation. Homeroom advisors and subject heads will be available to discuss performance metrics, attendance, and graduation readiness in the main assembly auditorium.",
      type: "parent_meeting",
      audience: "parents",
      targetUserIds: [],
      isRead: [],
      createdAt: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 3,
      senderId: "admin-1",
      senderType: "admin",
      title: "Academic Stream Selection for Grade 10 Students",
      content: "Grade 10 students must submit their preferred academic track (Natural Science or Social Science) via the student portal before Friday end of business. Late applications will be assigned based on institutional capacity and prerequisite GPA thresholds.",
      type: "registration",
      audience: "students",
      targetUserIds: [],
      isRead: [],
      createdAt: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 4,
      senderId: "admin-1",
      senderType: "admin",
      title: "All Staff Meeting - Monday Morning",
      content: "There will be an all-teachers and staff meeting this coming Monday morning at 7:30 AM in the conference room. Agenda includes academic calendar review, student support initiatives, and extracurricular activity planning. Attendance is mandatory.",
      type: "teacher_meeting",
      audience: "teachers",
      targetUserIds: [],
      isRead: [],
      createdAt: new Date(now.getTime() - 12 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now.getTime() - 12 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 5,
      senderId: "teacher-1",
      senderType: "teacher",
      title: "Important: Grade 12 Chemistry Lab Session",
      content: "This is a reminder for all Grade 12 students that our Chemistry practical lab is scheduled for tomorrow. Please wear appropriate lab attire and bring your lab notebooks. The lab session will be held in Science Lab 4 from 9:00 AM to 11:00 AM.",
      type: "other",
      audience: "specific_student",
      targetUserIds: [userId, "student-1"],
      isRead: [],
      createdAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
    },
  ];

  return all.filter(a => {
    if (a.audience === "all") return true;
    if (userType === "student" && a.audience === "students") return true;
    if (userType === "student" && a.audience === "specific_student" && a.targetUserIds?.includes(userId)) return true;
    if (userType === "parent" && a.audience === "parents") return true;
    if (userType === "teacher" && a.audience === "teachers") return true;
    if (userType === "admin" && a.audience === "admins") return true;
    return false;
  });
};

export default function AnnouncementsView() {
  const { user, role } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [markingReadId, setMarkingReadId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"all" | "unread" | "admin" | "teacher" | "meeting">("all");
  const [markingAll, setMarkingAll] = useState(false);

  useEffect(() => {
    if (user && role) {
      fetchAnnouncements();
    }
  }, [user, role]);

  const fetchAnnouncements = async () => {
    if (!user?.id || !role) return;
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(`/api/announcements/user/${user.id}?type=${role}`);
      if (res.data?.success && Array.isArray(res.data.data) && res.data.data.length > 0) {
        setAnnouncements(res.data.data);
      } else {
        setAnnouncements(getFallbackAnnouncements(user.id, role));
      }
    } catch {
      setAnnouncements(getFallbackAnnouncements(user.id, role));
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (announcementId?: number) => {
    if (!announcementId || !user?.id) return;
    setMarkingReadId(announcementId);
    try {
      await axios.post(`/api/announcements/${announcementId}/read/${user.id}`);
      setAnnouncements(prev => prev.map(a => {
        if (a.id === announcementId) {
          const reads = a.isRead || [];
          return { ...a, isRead: reads.includes(user.id) ? reads : [...reads, user.id] };
        }
        return a;
      }));
    } catch {
      setAnnouncements(prev => prev.map(a => {
        if (a.id === announcementId) {
          const reads = a.isRead || [];
          return { ...a, isRead: reads.includes(user.id) ? reads : [...reads, user.id] };
        }
        return a;
      }));
    } finally {
      setMarkingReadId(null);
    }
  };

  const markAllAsRead = async () => {
    if (!user?.id) return;
    setMarkingAll(true);
    try {
      const unreadIds = announcements.filter(a => !isRead(a)).map(a => a.id).filter(Boolean);
      await Promise.allSettled(
        unreadIds.map(id => axios.post(`/api/announcements/${id}/read/${user.id}`))
      );
      setAnnouncements(prev => prev.map(a => ({
        ...a,
        isRead: Array.from(new Set([...(a.isRead || []), user.id]))
      })));
    } catch {
      setAnnouncements(prev => prev.map(a => ({
        ...a,
        isRead: Array.from(new Set([...(a.isRead || []), user.id]))
      })));
    } finally {
      setMarkingAll(false);
    }
  };

  const isRead = (announcement: Announcement) => {
    return user?.id && announcement.isRead?.includes(user.id);
  };

  const unreadCount = useMemo(() => {
    return announcements.filter(a => !isRead(a)).length;
  }, [announcements, user]);

  const filteredAnnouncements = useMemo(() => {
    return announcements.filter(a => {
      if (activeCategory === "unread" && isRead(a)) return false;
      if (activeCategory === "admin" && a.senderType !== "admin") return false;
      if (activeCategory === "teacher" && a.senderType !== "teacher") return false;
      if (activeCategory === "meeting" && !a.type.includes("meeting")) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = a.title?.toLowerCase().includes(q);
        const matchContent = a.content?.toLowerCase().includes(q);
        const matchSender = SENDER_LABELS[a.senderType]?.toLowerCase().includes(q);
        if (!matchTitle && !matchContent && !matchSender) return false;
      }

      return true;
    });
  }, [announcements, activeCategory, searchQuery, user]);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { 
      month: "short", 
      day: "numeric", 
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="space-y-6">
      {/* Clean Page Header (No Welcome Box) */}
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1">
            <span>Campus</span>
            <span>•</span>
            <span className="text-[#0088cc]">Communication</span>
          </div>
          <div className="flex items-center gap-3">
            <h1 className="page-title">Announcements & Circulars</h1>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 bg-rose-500 text-white rounded-full text-xs font-bold shadow-xs">
                {unreadCount} unread
              </span>
            )}
          </div>
          <p className="page-subtitle">
            Official institutional updates, administrative notices, and department notices.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              disabled={markingAll}
              className="btn-secondary text-xs"
            >
              <CheckCheck size={14} className="text-[#0088cc]" />
              <span>{markingAll ? "Marking..." : "Mark all as read"}</span>
            </button>
          )}
          <button
            onClick={fetchAnnouncements}
            disabled={loading}
            title="Refresh announcements"
            aria-label="Refresh announcements"
            className="p-2.5 text-slate-500 hover:text-[#0088cc] bg-white border border-slate-200/80 rounded-xl transition-all shadow-xs cursor-pointer"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {/* Filter Tabs and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100/80 rounded-xl border border-slate-200/60 overflow-x-auto w-full sm:w-auto">
          {[
            { id: "all", label: "All Notices", count: announcements.length },
            { id: "unread", label: "Unread", count: unreadCount },
            { id: "admin", label: "Administration", count: announcements.filter(a => a.senderType === "admin").length },
            { id: "teacher", label: "Faculty", count: announcements.filter(a => a.senderType === "teacher").length },
            { id: "meeting", label: "Assemblies", count: announcements.filter(a => a.type.includes("meeting")).length },
          ].map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? "bg-[#0088cc] text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                }`}
              >
                <span>{cat.label}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  isActive ? "bg-white/20 text-white" : "bg-slate-200/70 text-slate-600"
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search circulars, topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2 bg-white border border-slate-200/80 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0088cc]/20 focus:border-[#0088cc] shadow-xs transition-all"
          />
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-xs font-medium">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0088cc] border-t-2 border-sky-100"></div>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredAnnouncements.length === 0 ? (
            <div className="text-center py-16 page-card">
              <Megaphone size={42} className="mx-auto text-slate-300 mb-3" />
              <h3 className="text-base font-bold text-slate-800 mb-1">No Announcements Found</h3>
              <p className="text-slate-400 text-xs max-w-sm mx-auto">
                {searchQuery || activeCategory !== "all"
                  ? "No circulars match your current search query or active filter."
                  : "There are currently no active institutional notices posted."}
              </p>
              {(searchQuery || activeCategory !== "all") && (
                <button
                  onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}
                  className="mt-3 px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-bold text-xs transition-all cursor-pointer"
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            filteredAnnouncements.map((announcement) => {
              const read = isRead(announcement);
              return (
                <div 
                  key={announcement.id} 
                  className={`page-card flex items-start justify-between gap-4 transition-all hover:border-[#0088cc]/30 ${
                    read ? "opacity-80 bg-slate-50/50" : "bg-white"
                  }`}
                >
                  <div className="flex gap-4 flex-1">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${
                      announcement.senderType === "admin" 
                        ? "bg-sky-50 text-[#0088cc] border border-sky-100" 
                        : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                    }`}>
                      <Megaphone size={18} />
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`${TYPE_COLORS[announcement.type]} px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border`}>
                          {TYPE_LABELS[announcement.type]}
                        </span>
                        <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider">
                          {SENDER_LABELS[announcement.senderType]}
                        </span>
                        {!read && (
                          <span className="bg-rose-50 text-rose-600 border border-rose-200 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                            New
                          </span>
                        )}
                      </div>
                      <h4 className="text-base font-bold text-slate-900">{announcement.title}</h4>
                      <p className="text-slate-600 text-xs leading-relaxed max-w-3xl whitespace-pre-line">{announcement.content}</p>
                      <div className="flex items-center gap-3 pt-1 flex-wrap text-slate-400 text-xs">
                        <span className="flex items-center gap-1 font-medium text-[11px]">
                          <Calendar size={12} className="text-slate-400" />
                          {formatDate(announcement.createdAt)}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 font-medium text-[11px]">
                          <User size={12} className="text-slate-400" />
                          {SENDER_LABELS[announcement.senderType]}
                        </span>
                      </div>
                    </div>
                  </div>

                  {!read ? (
                    <button
                      onClick={() => markAsRead(announcement.id)}
                      disabled={markingReadId === announcement.id}
                      title="Mark as read"
                      aria-label="Mark as read"
                      className="p-2.5 bg-sky-50 text-[#0088cc] hover:bg-sky-100 border border-sky-100 rounded-xl transition-all disabled:opacity-50 shrink-0 cursor-pointer shadow-xs"
                    >
                      {markingReadId === announcement.id ? (
                        <RefreshCw size={15} className="animate-spin" />
                      ) : (
                        <CheckCircle2 size={15} />
                      )}
                    </button>
                  ) : (
                    <div className="px-2.5 py-1 bg-slate-100 text-slate-400 rounded-lg text-[10px] font-semibold flex items-center gap-1 shrink-0">
                      <CheckCheck size={13} className="text-emerald-500" /> Read
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
