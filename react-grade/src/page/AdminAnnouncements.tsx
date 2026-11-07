import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Megaphone, Plus, Pencil, Trash2, X, RefreshCw, Calendar, Clock, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";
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

const TYPE_OPTIONS: { value: AnnouncementType; label: string }[] = [
  { value: "parent_meeting", label: "Parent Meeting" },
  { value: "teacher_meeting", label: "Teacher Meeting" },
  { value: "student_meeting", label: "Student Meeting" },
  { value: "all_meeting", label: "All-Staff Meeting" },
  { value: "registration", label: "Registration Info" },
  { value: "other", label: "Other" },
];

const AUDIENCE_OPTIONS: { value: AnnouncementAudience; label: string }[] = [
  { value: "all", label: "All Users (Everyone)" },
  { value: "parents", label: "All Parents" },
  { value: "teachers", label: "All Teachers" },
  { value: "students", label: "All Students" },
  { value: "admins", label: "All Administrators" },
  { value: "specific_student", label: "Specific Student(s)" },
];

const TYPE_COLORS: Record<AnnouncementType, string> = {
  parent_meeting: "bg-blue-50 text-blue-600 border-blue-200",
  teacher_meeting: "bg-purple-50 text-purple-600 border-purple-200",
  student_meeting: "bg-green-50 text-green-600 border-green-200",
  all_meeting: "bg-amber-50 text-amber-600 border-amber-200",
  registration: "bg-indigo-50 text-indigo-600 border-indigo-200",
  other: "bg-slate-50 text-slate-600 border-slate-200"
};

const AUDIENCE_COLORS: Record<AnnouncementAudience, string> = {
  all: "bg-slate-950 text-white border-slate-950",
  parents: "bg-rose-50 text-rose-600 border-rose-200",
  teachers: "bg-emerald-50 text-emerald-600 border-emerald-200",
  students: "bg-violet-50 text-violet-600 border-violet-200",
  admins: "bg-amber-50 text-amber-600 border-amber-200",
  specific_student: "bg-sky-50 text-sky-600 border-sky-200",
};

const MOCK_STUDENTS = [
  { id: "student-1", name: "Student One" },
  { id: "student-2", name: "Jane Smith" },
  { id: "student-3", name: "Emily Johnson" },
  { id: "student-4", name: "Michael Brown" },
  { id: "student-5", name: "Sarah Davis" },
  { id: "student-6", name: "Daniel Wilson" },
];

const getFallbackAnnouncements = (): Announcement[] => {
  const now = new Date();
  return [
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
      id: 4,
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
  ];
};

const emptyForm = {
  title: "",
  content: "",
  type: "other" as AnnouncementType,
  audience: "all" as AnnouncementAudience,
  targetUserIds: [] as string[],
};

export default function AdminAnnouncements() {
  const { user, role } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const isAdmin = role === "admin";

  const [availableStudents, setAvailableStudents] = useState<{ id: string; name: string }[]>(MOCK_STUDENTS);

  useEffect(() => {
    fetchAnnouncements();
    axios.get("/api/students")
      .then(res => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setAvailableStudents(res.data.map((s: any) => ({
            id: s.userId || s.id,
            name: `${s.displayName || s.name} (${s.studentId || s.userId})`
          })));
        }
      })
      .catch(err => console.warn("Failed to fetch student roster from DB:", err));
  }, []);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/announcements");
      setAnnouncements(Array.isArray(data) ? data : []);
    } catch (error: any) {
      console.warn("API unavailable, using fallback:", error?.message || error);
      setAnnouncements(getFallbackAnnouncements());
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setShowModal(true);
  };

  const openEdit = (announcement: Announcement) => {
    setFormData({
      title: announcement.title,
      content: announcement.content,
      type: announcement.type,
      audience: announcement.audience,
      targetUserIds: [...(announcement.targetUserIds || [])],
    });
    setEditingId(announcement.id ?? null);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) return;

    setSubmitting(true);
    const payload = {
      ...formData,
      senderId: user?.id || "admin-1",
      senderType: (user?.role === "teacher" ? "teacher" : "admin") as "admin" | "teacher",
    };

    try {
      if (editingId) {
        await axios.put(`/api/announcements/${editingId}`, payload);
        setAnnouncements(prev => prev.map(a => 
          a.id === editingId ? { ...a, ...payload, updatedAt: new Date().toISOString() } : a
        ));
      } else {
        const { data } = await axios.post("/api/announcements", payload);
        const newAnn = data || { ...payload, id: Date.now(), createdAt: new Date().toISOString(), isRead: [] };
        setAnnouncements(prev => [newAnn, ...prev]);
      }
      closeModal();
    } catch (error: any) {
      console.error("Save failed:", error);
      if (editingId) {
        setAnnouncements(prev => prev.map(a => 
          a.id === editingId ? { ...a, ...payload, updatedAt: new Date().toISOString() } : a
        ));
      } else {
        const newAnn: Announcement = { 
          ...payload, 
          id: Date.now(), 
          createdAt: new Date().toISOString(), 
          isRead: [] 
        };
        setAnnouncements(prev => [newAnn, ...prev]);
      }
      closeModal();
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this announcement?")) return;
    
    setDeletingId(id);
    try {
      await axios.delete(`/api/announcements/${id}`);
      setAnnouncements(prev => prev.filter(a => a.id !== id));
    } catch (error: any) {
      console.error("Delete failed:", error);
      setAnnouncements(prev => prev.filter(a => a.id !== id));
    } finally {
      setDeletingId(null);
    }
  };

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

  const getTypeLabel = (t: AnnouncementType) => TYPE_OPTIONS.find(o => o.value === t)?.label || t;
  const getAudienceLabel = (a: AnnouncementAudience) => AUDIENCE_OPTIONS.find(o => o.value === a)?.label || a;

  return (
    <div className="space-y-8">
      {/* Top Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
        <Link to="/dashboard" className="hover:text-blue-600 transition-colors">
          Dashboard
        </Link>
        <ChevronRight size={14} className="text-slate-400" />
        <span className="text-purple-600 font-bold">{isAdmin ? "Broadcast & Announcements" : "My Announcements"}</span>
      </div>

      {/* Clean Page Header & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200/80 text-xs font-bold uppercase tracking-wider mb-2">
            <Megaphone size={13} />
            <span>Institutional Communications</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
            Campus Broadcast & Notice Center
          </h1>
          <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
            Publish verified institutional circulars, parent notices, exam schedules, and emergency alerts
            across student, faculty, and guardian communication channels.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={fetchAnnouncements}
            disabled={loading}
            title="Refresh list"
            aria-label="Refresh announcements"
            className="p-2.5 text-slate-500 hover:text-blue-600 bg-white border border-slate-200 hover:border-blue-200 rounded-xl transition-all disabled:opacity-50 shadow-xs cursor-pointer"
          >
            <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
          </button>
          <button
            onClick={openCreate}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all active:scale-98 shadow-md shadow-blue-500/20 cursor-pointer"
          >
            <Plus size={16} />
            Create Broadcast
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600 border-t-4 border-blue-200"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {announcements.length === 0 ? (
            <div className="md:col-span-2 text-center py-20 bg-white rounded-3xl border border-slate-100">
              <Megaphone size={64} className="mx-auto text-slate-300 mb-6" />
              <h3 className="text-xl font-bold text-slate-700 mb-2">No Announcements Yet</h3>
              <p className="text-slate-500">Click "Create Broadcast" to create your first announcement.</p>
            </div>
          ) : (
            announcements.map((announcement) => (
              <div
                key={announcement.id}
                className="bg-white p-7 rounded-[32px] border-2 border-slate-100 shadow-sm group hover:shadow-lg hover:border-slate-200 transition-all flex flex-col"
              >
                <div className="flex items-start justify-between mb-5 gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                    announcement.senderType === "admin" ? "bg-indigo-50 text-indigo-600" : "bg-emerald-50 text-emerald-600"
                  }`}>
                    <Megaphone size={22} />
                  </div>
                  
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => openEdit(announcement)}
                      title="Edit announcement"
                      aria-label="Edit announcement"
                      className="p-2.5 bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => announcement.id && handleDelete(announcement.id)}
                      disabled={deletingId === announcement.id}
                      title="Delete announcement"
                      aria-label="Delete announcement"
                      className="p-2.5 bg-slate-50 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all disabled:opacity-50"
                    >
                      {deletingId === announcement.id ? (
                        <RefreshCw size={16} className="animate-spin" />
                      ) : (
                        <Trash2 size={16} />
                      )}
                    </button>
                  </div>
                </div>

                <h4 className="text-xl font-black text-slate-900 tracking-tight mb-3 line-clamp-2">{announcement.title}</h4>
                <p className="text-slate-600 leading-relaxed mb-5 line-clamp-4 text-sm">{announcement.content}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  <span className={`${TYPE_COLORS[announcement.type]} px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest border`}>
                    {getTypeLabel(announcement.type)}
                  </span>
                  <span className={`${AUDIENCE_COLORS[announcement.audience]} px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest border`}>
                    {getAudienceLabel(announcement.audience)}
                  </span>
                  {announcement.isRead && announcement.isRead.length > 0 && (
                    <span className="bg-emerald-50 text-emerald-600 border-emerald-200 px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest border flex items-center gap-1.5">
                      <CheckCircle2 size={12} />
                      {announcement.isRead.length} Read
                    </span>
                  )}
                </div>

                <div className="mt-auto pt-5 border-t border-slate-50 flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-4 flex-wrap">
                    <span className="flex items-center gap-2 text-[11px] text-slate-400 font-semibold">
                      <Calendar size={14} />
                      {formatDate(announcement.createdAt)}
                    </span>
                    <span className="flex items-center gap-2 text-[11px] text-slate-400 font-semibold">
                      <Clock size={14} />
                      {announcement.senderType === "admin" ? "Admin" : "Teacher"}
                    </span>
                  </div>
                  {announcement.targetUserIds && announcement.targetUserIds.length > 0 && (
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                      {announcement.targetUserIds.length} targeted
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="px-10 py-7 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                  {editingId ? "Edit Announcement" : "Create New Broadcast"}
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-1">Reach your intended audience instantly</p>
              </div>
              <button
                onClick={closeModal}
                aria-label="Close modal"
                className="p-2.5 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-slate-700 transition-all"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-10 space-y-7 overflow-y-auto flex-1">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData(f => ({ ...f, title: e.target.value }))}
                  placeholder="Short, clear announcement title..."
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 focus:border-indigo-500 focus:bg-white rounded-2xl text-sm font-medium text-slate-900 transition-all outline-none placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">
                  Message Content *
                </label>
                <textarea
                  required
                  rows={6}
                  value={formData.content}
                  onChange={(e) => setFormData(f => ({ ...f, content: e.target.value }))}
                  placeholder="Detailed announcement information..."
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 focus:border-indigo-500 focus:bg-white rounded-2xl text-sm font-medium text-slate-900 transition-all outline-none placeholder:text-slate-400 resize-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">
                  Announcement Type
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {TYPE_OPTIONS.map(opt => (
                    <label
                      key={opt.value}
                      className={`cursor-pointer p-4 rounded-2xl border-2 transition-all text-center ${
                        formData.type === opt.value
                          ? "border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm"
                          : "border-slate-100 bg-white hover:border-slate-200 text-slate-600"
                      }`}
                    >
                      <input
                        type="radio"
                        name="announcement_type"
                        value={opt.value}
                        checked={formData.type === opt.value}
                        onChange={(e) => setFormData(f => ({ ...f, type: e.target.value as AnnouncementType }))}
                        className="hidden"
                      />
                      <div className="text-[11px] font-black uppercase tracking-wider">{opt.label}</div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">
                  Target Audience
                </label>
                <div className="space-y-3">
                  {AUDIENCE_OPTIONS.map(opt => (
                    <label
                      key={opt.value}
                      className={`cursor-pointer p-4 rounded-2xl border-2 transition-all flex items-center gap-4 ${
                        formData.audience === opt.value
                          ? "border-indigo-500 bg-indigo-50 shadow-sm"
                          : "border-slate-100 bg-white hover:border-slate-200"
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        formData.audience === opt.value ? "border-indigo-600" : "border-slate-300"
                      }`}>
                        {formData.audience === opt.value && <div className="w-2 h-2 rounded-full bg-indigo-600" />}
                      </div>
                      <input
                        type="radio"
                        name="audience"
                        value={opt.value}
                        checked={formData.audience === opt.value}
                        onChange={(e) => setFormData(f => ({ ...f, audience: e.target.value as AnnouncementAudience }))}
                        className="hidden"
                      />
                      <span className={`text-xs font-bold tracking-wide ${
                        formData.audience === opt.value ? "text-indigo-700" : "text-slate-700"
                      }`}>
                        {opt.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {formData.audience === "specific_student" && (
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">
                    Select Students
                  </label>
                  <div className="p-3 bg-slate-50 rounded-2xl border-2 border-slate-100 max-h-60 overflow-y-auto space-y-2">
                    {availableStudents.map(student => {
                      const isSelected = formData.targetUserIds.includes(student.id);
                      return (
                        <label
                          key={student.id}
                          className={`cursor-pointer p-3.5 rounded-xl flex items-center gap-4 transition-all ${
                            isSelected ? "bg-indigo-50" : "bg-white hover:bg-slate-100"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFormData(f => ({ ...f, targetUserIds: [...f.targetUserIds, student.id] }));
                              } else {
                                setFormData(f => ({ ...f, targetUserIds: f.targetUserIds.filter(id => id !== student.id) }));
                              }
                            }}
                            className="w-4 h-4 rounded border-2 border-slate-300 text-indigo-600 focus:ring-indigo-500"
                          />
                          <div className="flex items-center gap-3 flex-1">
                            <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center font-black text-xs">
                              {student.name.split(" ").map(n => n[0]).join("")}
                            </div>
                            <div>
                              <div className="text-sm font-bold text-slate-800">{student.name}</div>
                              <div className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">{student.id}</div>
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}
            </form>

            <div className="px-10 py-6 border-t border-slate-100 flex gap-4 justify-end bg-slate-50/50">
              <button
                type="button"
                onClick={closeModal}
                className="px-7 py-3.5 text-slate-600 hover:text-slate-900 hover:bg-white rounded-2xl font-bold uppercase text-[10px] tracking-[0.15em] transition-all border border-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold uppercase text-[10px] tracking-[0.2em] shadow-md shadow-blue-500/20 transition-all disabled:opacity-50 flex items-center gap-2 active:scale-98"
              >
                {submitting ? (
                  <RefreshCw size={16} className="animate-spin" />
                ) : null}
                {editingId ? "Save Changes" : "Publish Broadcast"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
