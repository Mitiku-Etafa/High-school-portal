import React, { useState, useEffect } from "react";
import { Megaphone, CheckCircle2, Calendar, Clock, RefreshCw } from "lucide-react";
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
  other: "Other"
};

const TYPE_COLORS: Record<AnnouncementType, string> = {
  parent_meeting: "bg-blue-50 text-blue-600 border-blue-200",
  teacher_meeting: "bg-purple-50 text-purple-600 border-purple-200",
  student_meeting: "bg-green-50 text-green-600 border-green-200",
  all_meeting: "bg-amber-50 text-amber-600 border-amber-200",
  registration: "bg-indigo-50 text-indigo-600 border-indigo-200",
  other: "bg-slate-50 text-slate-600 border-slate-200"
};

const SENDER_LABELS: Record<string, string> = {
  admin: "Administration",
  teacher: "Teacher"
};

const getFallbackData = (userType: string, userId: string): Announcement[] => {
  const now = new Date();
  const all: Announcement[] = [
    {
      id: 1,
      senderId: "admin-1",
      senderType: "admin",
      title: "Welcome to the 2026/27 Academic Year!",
      content: "We are excited to welcome all students, teachers, and parents to another great academic year. Please review the academic calendar and ensure all registration materials are submitted by the end of the first week.",
      type: "registration",
      audience: "all",
      targetUserIds: [],
      isRead: [],
      createdAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 2,
      senderId: "admin-1",
      senderType: "admin",
      title: "Parent-Teacher Conference - Save the Date",
      content: "Our first Parent-Teacher conference will be held on Friday, October 2nd from 2:00 PM to 6:00 PM. This is a great opportunity to discuss your child's progress with their teachers. Light refreshments will be served in the main hall.",
      type: "parent_meeting",
      audience: "parents",
      targetUserIds: [],
      isRead: [],
      createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 3,
      senderId: "teacher-1",
      senderType: "teacher",
      title: "Midterm Examinations Schedule Posted",
      content: "The midterm examination schedule for Grades 9-12 has been posted. Please review the timetable carefully and ensure you are in the correct examination room 15 minutes before each exam. Remember to bring your student ID card.",
      type: "student_meeting",
      audience: "students",
      targetUserIds: [],
      isRead: [],
      createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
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
      title: "Important: Grade 12 Chemistry Lab Tomorrow",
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
      const userType = role === "admin" ? "admin" : role === "teacher" ? "teacher" : role === "parent" ? "parent" : "student";
      const { data } = await axios.get(`/api/announcements/user/${user.id}/${userType}`);
      setAnnouncements(Array.isArray(data) ? data : []);
    } catch (error: any) {
      console.warn("API unavailable for announcements view, using fallback:", error?.message || error);
      const userType = role === "admin" ? "admin" : role === "teacher" ? "teacher" : role === "parent" ? "parent" : "student";
      setAnnouncements(getFallbackData(userType, user?.id || ""));
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (announcement: Announcement) => {
    if (!user?.id || !announcement.id) return;
    
    setMarkingReadId(announcement.id);
    try {
      await axios.post(`/api/announcements/${announcement.id}/read/${user.id}`);
      setAnnouncements(prev => prev.map(a => 
        a.id === announcement.id 
          ? { ...a, isRead: [...(a.isRead || []), user.id] }
          : a
      ));
    } catch (error: any) {
      console.error("Failed to mark as read:", error);
      setAnnouncements(prev => prev.map(a => 
        a.id === announcement.id 
          ? { ...a, isRead: [...(a.isRead || []), user.id] }
          : a
      ));
    } finally {
      setMarkingReadId(null);
    }
  };

  const isRead = (announcement: Announcement) => {
    return user?.id && announcement.isRead?.includes(user.id);
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { 
      month: "long", 
      day: "numeric", 
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Announcements
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">
            School Updates & Important Notices
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-slate-400 font-medium">
            {announcements.length} announcement{announcements.length !== 1 ? "s" : ""}
          </div>
          <button
            onClick={fetchAnnouncements}
            disabled={loading}
            title="Refresh announcements"
            aria-label="Refresh announcements"
            className="p-2.5 text-slate-500 hover:text-indigo-600 bg-white border border-slate-200 hover:border-indigo-200 rounded-xl transition-all disabled:opacity-50"
          >
            <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 px-6 py-4 rounded-2xl text-sm font-medium">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600 border-t-4 border-indigo-200"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {announcements.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-100">
              <Megaphone size={64} className="mx-auto text-slate-300 mb-6" />
              <h3 className="text-xl font-bold text-slate-700 mb-2">No Announcements Yet</h3>
              <p className="text-slate-500">There are no announcements at the moment. Check back later!</p>
            </div>
          ) : (
            announcements.map((announcement) => (
              <div 
                key={announcement.id} 
                className={`bg-white p-8 rounded-[32px] border-2 shadow-sm flex items-start justify-between transition-all hover:shadow-md ${
                  isRead(announcement) 
                    ? "border-slate-100 opacity-80" 
                    : "border-indigo-100"
                }`}
              >
                <div className="flex gap-6 flex-1">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                    announcement.senderType === "admin" ? "bg-indigo-50 text-indigo-600" : "bg-emerald-50 text-emerald-600"
                  }`}>
                    <Megaphone size={24} />
                  </div>
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className={`${TYPE_COLORS[announcement.type]} px-3 py-1 rounded-xl text-[10px] font-bold uppercase tracking-widest border`}>
                        {TYPE_LABELS[announcement.type]}
                      </span>
                      <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-xl text-[10px] font-bold uppercase tracking-widest">
                        {SENDER_LABELS[announcement.senderType]}
                      </span>
                      {!isRead(announcement) && (
                        <span className="bg-rose-100 text-rose-600 px-3 py-1 rounded-xl text-[10px] font-bold uppercase tracking-widest animate-pulse">
                          New
                        </span>
                      )}
                    </div>
                    <h4 className="text-xl font-black text-slate-900 tracking-tight">{announcement.title}</h4>
                    <p className="text-slate-600 leading-relaxed max-w-3xl whitespace-pre-line">{announcement.content}</p>
                    <div className="flex items-center gap-4 pt-2 flex-wrap">
                      <span className="flex items-center gap-2 text-[12px] text-slate-400 font-medium">
                        <Calendar size={14} />
                        {formatDate(announcement.createdAt)}
                      </span>
                      <span className="flex items-center gap-2 text-[12px] text-slate-400 font-medium">
                        <Clock size={14} />
                        Posted by {SENDER_LABELS[announcement.senderType]}
                      </span>
                    </div>
                  </div>
                </div>
                {!isRead(announcement) && (
                  <button
                    aria-label="Mark as read"
                    title="Mark as read"
                    onClick={() => markAsRead(announcement)}
                    disabled={markingReadId === announcement.id}
                    className="ml-4 p-3 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-2xl transition-all disabled:opacity-50 flex-shrink-0"
                  >
                    {markingReadId === announcement.id ? (
                      <RefreshCw size={20} className="animate-spin" />
                    ) : (
                      <CheckCircle2 size={20} />
                    )}
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
