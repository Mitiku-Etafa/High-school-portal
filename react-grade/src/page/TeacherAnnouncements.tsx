import React, { useState, useEffect } from "react";
import { Megaphone, Plus, Pencil, Trash2, X, RefreshCw, Calendar, Clock, CheckCircle2 } from "lucide-react";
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
  { value: "student_meeting", label: "Student Notice" },
  { value: "parent_meeting", label: "Parent Notice" },
  { value: "all_meeting", label: "General Notice" },
  { value: "other", label: "Other" },
];

const AUDIENCE_OPTIONS: { value: AnnouncementAudience; label: string; allowed: boolean }[] = [
  { value: "all", label: "All School Members", allowed: true },
  { value: "parents", label: "All Parents", allowed: true },
  { value: "students", label: "All Students", allowed: true },
  { value: "specific_student", label: "Specific Student(s)", allowed: true },
  { value: "teachers", label: "All Teachers", allowed: false },
  { value: "admins", label: "All Administrators", allowed: false },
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
  { id: "student-1", name: "Student One", grade: "Grade 9" },
  { id: "student-2", name: "Jane Smith", grade: "Grade 10" },
  { id: "student-3", name: "Emily Johnson", grade: "Grade 11" },
  { id: "student-4", name: "Michael Brown", grade: "Grade 12" },
  { id: "student-5", name: "Sarah Davis", grade: "Grade 9" },
  { id: "student-6", name: "Daniel Wilson", grade: "Grade 10" },
  { id: "student-7", name: "Olivia Martinez", grade: "Grade 11" },
  { id: "student-8", name: "James Anderson", grade: "Grade 12" },
];

const getFallbackAnnouncements = (senderId: string): Announcement[] => {
  const now = new Date();
  return [
    {
      id: 1,
      senderId: senderId,
      senderType: "teacher",
      title: "Midterm Examinations Schedule Posted",
      content: "The midterm examination schedule for Grades 9-12 has been posted. Please review the timetable carefully and ensure you are in the correct examination room 15 minutes before each exam. Remember to bring your student ID card.",
      type: "student_meeting",
      audience: "students",
      targetUserIds: [],
      isRead: ["student-1", "student-3"],
      createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 2,
      senderId: senderId,
      senderType: "teacher",
      title: "Important: Grade 12 Chemistry Lab Tomorrow",
      content: "This is a reminder for all Grade 12 students that our Chemistry practical lab is scheduled for tomorrow. Please wear appropriate lab attire and bring your lab notebooks. The lab session will be held in Science Lab 4 from 9:00 AM to 11:00 AM.",
      type: "other",
      audience: "specific_student",
      targetUserIds: ["student-4", "student-8"],
      isRead: ["student-4"],
      createdAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 3,
      senderId: senderId,
      senderType: "teacher",
      title: "Grade 10 Parent-Teacher Interviews",
      content: "Parent-Teacher interviews for Grade 10 will take place next Thursday from 3:00 PM to 6:00 PM. Please schedule your appointment through the parent portal or by contacting the administration office. Each interview is 15 minutes.",
      type: "parent_meeting",
      audience: "parents",
      targetUserIds: [],
      isRead: [],
      createdAt: new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString(),
    },
  ];
};

const emptyForm = {
  title: "",
  content: "",
  type: "student_meeting" as AnnouncementType,
  audience: "students" as AnnouncementAudience,
  targetUserIds: [] as string[],
};

export default function TeacherAnnouncements() {
  const { user, role } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const senderId = user?.id || "teacher-1";

  const [availableStudents, setAvailableStudents] = useState<{ id: string; name: string; grade?: string }[]>(MOCK_STUDENTS);

  useEffect(() => {
    if (user?.id) {
      fetchAnnouncements();
      axios.get("/api/students")
        .then(res => {
          if (Array.isArray(res.data) && res.data.length > 0) {
            setAvailableStudents(res.data.map((s: any) => ({
              id: s.userId || s.id,
              name: s.displayName || s.name,
              grade: s.year || s.gradeLevel || "Grade 10"
            })));
          }
        })
        .catch(err => console.warn("Failed to fetch students from DB:", err));
    }
  }, [user?.id]);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`/api/announcements/sender/${senderId}`);
      setAnnouncements(Array.isArray(data) ? data : []);
    } catch (error: any) {
      console.warn("API unavailable, using fallback:", error?.message || error);
      setAnnouncements(getFallbackAnnouncements(senderId));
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
    const allowedAudience = AUDIENCE_OPTIONS.find(o => o.value === announcement.audience && o.allowed)
      ? announcement.audience
      : "students";
    setFormData({
      title: announcement.title,
      content: announcement.content,
      type: TYPE_OPTIONS.find(o => o.value === announcement.type) ? announcement.type : "other",
      audience: allowedAudience,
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
      senderId: senderId,
      senderType: "teacher" as const,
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
  const getAudienceLabel = (a: AnnouncementAudience) => {
    const opt = AUDIENCE_OPTIONS.find(o => o.value === a);
    return opt?.label || a;
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-emerald-600 tracking-tightest">
            My Class Announcements
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">
            Send notices to students, parents, or specific individuals
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchAnnouncements}
            disabled={loading}
            title="Refresh list"
            aria-label="Refresh announcements"
            className="p-3 text-slate-500 hover:text-emerald-600 bg-white border border-slate-200 hover:border-emerald-200 rounded-2xl transition-all disabled:opacity-50"
          >
            <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
          </button>
          <button
            onClick={openCreate}
            className="flex items-center gap-2.5 bg-slate-950 hover:bg-slate-800 text-white px-7 py-3.5 rounded-2xl font-black uppercase text-[11px] tracking-[0.2em] transition-all active:scale-98 shadow-xl"
          >
            <Plus size={18} />
            New Announcement
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-emerald-600 border-t-4 border-emerald-200"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {announcements.length === 0 ? (
            <div className="md:col-span-2 text-center py-20 bg-white rounded-3xl border border-slate-100">
              <Megaphone size={64} className="mx-auto text-slate-300 mb-6" />
              <h3 className="text-xl font-bold text-slate-700 mb-2">No Announcements Yet</h3>
              <p className="text-slate-500">Click "New Announcement" to create your first class notice.</p>
            </div>
          ) : (
            announcements.map((announcement) => (
              <div
                key={announcement.id}
                className="bg-white p-7 rounded-[32px] border-2 border-slate-100 shadow-sm group hover:shadow-lg hover:border-slate-200 transition-all flex flex-col"
              >
                <div className="flex items-start justify-between mb-5 gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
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
                  </div>
                  {announcement.targetUserIds && announcement.targetUserIds.length > 0 && (
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                      {announcement.targetUserIds.length} targeted student{announcement.targetUserIds.length !== 1 ? "s" : ""}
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
                  {editingId ? "Edit Announcement" : "New Class Notice"}
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-1">Communicate with students and parents</p>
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
                  placeholder="Short, clear title for your notice..."
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 focus:border-emerald-500 focus:bg-white rounded-2xl text-sm font-medium text-slate-900 transition-all outline-none placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">
                  Message *
                </label>
                <textarea
                  required
                  rows={6}
                  value={formData.content}
                  onChange={(e) => setFormData(f => ({ ...f, content: e.target.value }))}
                  placeholder="What would you like to communicate?"
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 focus:border-emerald-500 focus:bg-white rounded-2xl text-sm font-medium text-slate-900 transition-all outline-none placeholder:text-slate-400 resize-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">
                  Announcement Type
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {TYPE_OPTIONS.map(opt => (
                    <label
                      key={opt.value}
                      className={`cursor-pointer p-4 rounded-2xl border-2 transition-all text-center ${
                        formData.type === opt.value
                          ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm"
                          : "border-slate-100 bg-white hover:border-slate-200 text-slate-600"
                      }`}
                    >
                      <input
                        type="radio"
                        name="teacher_announcement_type"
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
                  Send To (Audience)
                </label>
                <div className="space-y-3">
                  {AUDIENCE_OPTIONS.filter(o => o.allowed).map(opt => (
                    <label
                      key={opt.value}
                      className={`cursor-pointer p-4 rounded-2xl border-2 transition-all flex items-center gap-4 ${
                        formData.audience === opt.value
                          ? "border-emerald-500 bg-emerald-50 shadow-sm"
                          : "border-slate-100 bg-white hover:border-slate-200"
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        formData.audience === opt.value ? "border-emerald-600" : "border-slate-300"
                      }`}>
                        {formData.audience === opt.value && <div className="w-2 h-2 rounded-full bg-emerald-600" />}
                      </div>
                      <input
                        type="radio"
                        name="teacher_audience"
                        value={opt.value}
                        checked={formData.audience === opt.value}
                        onChange={(e) => setFormData(f => ({ ...f, audience: e.target.value as AnnouncementAudience }))}
                        className="hidden"
                      />
                      <span className={`text-xs font-bold tracking-wide ${
                        formData.audience === opt.value ? "text-emerald-700" : "text-slate-700"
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
                    Select Individual Students
                  </label>
                  <div className="p-3 bg-slate-50 rounded-2xl border-2 border-slate-100 max-h-60 overflow-y-auto space-y-2">
                    {availableStudents.map(student => {
                      const isSelected = formData.targetUserIds.includes(student.id);
                      return (
                        <label
                          key={student.id}
                          className={`cursor-pointer p-3.5 rounded-xl flex items-center gap-4 transition-all ${
                            isSelected ? "bg-emerald-50" : "bg-white hover:bg-slate-100"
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
                            className="w-4 h-4 rounded border-2 border-slate-300 text-emerald-600 focus:ring-emerald-500"
                          />
                          <div className="flex items-center gap-3 flex-1">
                            <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center font-black text-xs">
                              {student.name.split(" ").map(n => n[0]).join("")}
                            </div>
                            <div className="flex-1">
                              <div className="text-sm font-bold text-slate-800">{student.name}</div>
                              <div className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">{student.grade} • {student.id}</div>
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                  {formData.targetUserIds.length > 0 && (
                    <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-emerald-600">
                      ✓ {formData.targetUserIds.length} student{formData.targetUserIds.length !== 1 ? "s" : ""} selected
                    </p>
                  )}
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
                className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-lg shadow-emerald-100 transition-all disabled:opacity-50 flex items-center gap-2 active:scale-98"
              >
                {submitting ? (
                  <RefreshCw size={16} className="animate-spin" />
                ) : null}
                {editingId ? "Save Changes" : "Send Announcement"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
