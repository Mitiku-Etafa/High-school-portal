import React, { useState, useEffect } from "react";
import { Megaphone, CheckCircle2, Calendar, Clock } from "lucide-react";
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

export default function AnnouncementsView() {
  const { user, role } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && role) {
      fetchAnnouncements();
    }
  }, [user, role]);

  const fetchAnnouncements = async () => {
    try {
      const userType = role === "admin" ? "admin" : role === "teacher" ? "teacher" : role === "parent" ? "parent" : "student";
      const response = await fetch(`/api/announcements/user/${user?.id}/${userType}`);
      if (!response.ok) {
        setAnnouncements([]);
        return;
      }
      const data = await response.json();
      setAnnouncements(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch announcements:", error);
      setAnnouncements([]);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (announcement: Announcement) => {
    if (!user?.id || !announcement.id) return;
    
    try {
      await fetch(`/api/announcements/${announcement.id}/read/${user.id}`, {
        method: "POST"
      });
      fetchAnnouncements();
    } catch (error) {
      console.error("Failed to mark as read:", error);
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
      <div className="border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Announcements
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">School Updates</p>
        </div>
      </div>
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {announcements.length === 0 ? (
            <div className="text-center py-20">
              <Megaphone size={48} className="mx-auto text-slate-300 mb-4" />
              <p className="text-slate-500">No announcements at the moment.</p>
            </div>
          ) : (
            announcements.map((announcement) => (
              <div 
                key={announcement.id} 
                className={`bg-white p-8 rounded-[32px] border-2 shadow-sm flex items-start justify-between transition-all ${
                  isRead(announcement) 
                    ? "border-slate-100 opacity-75" 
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
                        <span className="bg-red-100 text-red-600 px-3 py-1 rounded-xl text-[10px] font-bold uppercase tracking-widest">
                          New
                        </span>
                      )}
                    </div>
                    <h4 className="text-xl font-black text-slate-900 tracking-tight">{announcement.title}</h4>
                    <p className="text-slate-600 leading-relaxed max-w-3xl">{announcement.content}</p>
                    <div className="flex items-center gap-4 pt-2">
                      <span className="flex items-center gap-2 text-[12px] text-slate-400 font-medium">
                        <Calendar size={14} />
                        {formatDate(announcement.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
                {!isRead(announcement) && (
                  <button
                   aria-label="View document"
                   title="View document"
                    onClick={() => markAsRead(announcement)}
                    className="ml-4 p-3 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-2xl transition-all"
                  >
                    <CheckCircle2 size={20} />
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
