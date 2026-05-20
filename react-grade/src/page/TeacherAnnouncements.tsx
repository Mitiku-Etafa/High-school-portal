import React, { useState, useEffect } from "react";
import { Megaphone, Plus, Trash2, Edit2, X, Users, User, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

type AnnouncementAudience = "students" | "specific_student";

interface Student {
  userId: string;
  email: string;
  displayName?: string;
  studentId: string;
}

interface Announcement {
  id?: number;
  senderId: string;
  senderType: "admin" | "teacher";
  title: string;
  content: string;
  type: "other";
  audience: AnnouncementAudience;
  targetUserIds?: string[];
  isRead?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export default function TeacherAnnouncements() {
  const { user } = useAuth();
  const teacherId = user?.id || "teacher-1";
  
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<Partial<Announcement>>({
    title: "",
    content: "",
    type: "other",
    audience: "students",
    targetUserIds: []
  });

  useEffect(() => {
    if (user?.id) {
      fetchAnnouncements();
      fetchStudents();
    }
  }, [user]);

  const fetchAnnouncements = async () => {
    try {
      const response = await fetch(`/api/announcements/sender/${teacherId}`);
      const data = await response.json();
      setAnnouncements(data.filter((a: Announcement) => a.senderType === "teacher"));
    } catch (error) {
      console.error("Failed to fetch announcements:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await fetch("/api/students");
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error("Failed to fetch students:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const announcementData: Announcement = {
        ...formData,
        senderId: teacherId,
        senderType: "teacher",
      } as Announcement;

      if (editingId) {
        await fetch(`/api/announcements/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(announcementData),
        });
      } else {
        await fetch("/api/announcements", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(announcementData),
        });
      }

      setIsModalOpen(false);
      resetForm();
      fetchAnnouncements();
    } catch (error) {
      console.error("Failed to save announcement:", error);
    }
  };

  const handleEdit = (announcement: Announcement) => {
    setFormData(announcement);
    setEditingId(announcement.id!);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this announcement?")) {
      try {
        await fetch(`/api/announcements/${id}`, { method: "DELETE" });
        fetchAnnouncements();
      } catch (error) {
        console.error("Failed to delete announcement:", error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      content: "",
      type: "other",
      audience: "students",
      targetUserIds: []
    });
    setEditingId(null);
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const getStudentNames = (userIds?: string[]) => {
    if (!userIds || userIds.length === 0) return "";
    return userIds.map(id => {
      const student = students.find(s => s.userId === id);
      return student?.displayName || student?.studentId || id;
    }).join(", ");
  };

  const toggleStudent = (studentId: string) => {
    const current = formData.targetUserIds || [];
    const updated = current.includes(studentId)
      ? current.filter(id => id !== studentId)
      : [...current, studentId];
    setFormData({ ...formData, targetUserIds: updated });
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Announcements</span>
          </h1>
          <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 mb-2">Teacher Communication</p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
          className="bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all"
        >
          <Plus size={18} />
          New Announcement
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {announcements.length === 0 ? (
            <div className="text-center py-20">
              <Megaphone size={48} className="mx-auto text-slate-300 mb-4" />
              <p className="text-slate-500">No announcements yet. Send your first announcement to students!</p>
            </div>
          ) : (
            announcements.map((announcement) => (
              <div key={announcement.id} className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm flex items-start justify-between group">
                <div className="flex gap-6 flex-1">
                  <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 shrink-0">
                    <Megaphone size={24} />
                  </div>
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-lg text-[9px] font-bold uppercase tracking-widest">
                        {announcement.audience === "students" ? "All Students" : "Specific Student"}
                      </span>
                      {announcement.audience === "specific_student" && (
                        <span className="bg-amber-50 text-amber-600 px-2 py-0.5 rounded-lg text-[9px] font-bold uppercase tracking-widest">
                          {getStudentNames(announcement.targetUserIds)}
                        </span>
                      )}
                      <span className="text-[10px] font-bold text-slate-400">{formatDate(announcement.createdAt)}</span>
                    </div>
                    <h4 className="text-xl font-black text-slate-900 tracking-tight">{announcement.title}</h4>
                    <p className="text-sm text-slate-500 max-w-2xl leading-relaxed">{announcement.content}</p>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => handleEdit(announcement)}
                    aria-label="Edit announcement"
                    title="Edit announcement"
                    className="p-2.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(announcement.id!)}
                    aria-label="Delete announcement"
                    title="Delete announcement"
                    className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                    {editingId ? "Edit Announcement" : "New Announcement"}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">Send announcements to your students</p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close announcement modal"
                  title="Close announcement modal"
                  className="p-2 hover:bg-slate-100 rounded-xl transition-all"
                >
                  <X size={20} className="text-slate-500" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Title</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                    placeholder="Enter announcement title..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Content</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all resize-none"
                    placeholder="Write your announcement here..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-3">Send To</label>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 cursor-pointer transition-all">
                      <input
                        type="radio"
                        name="audience"
                        value="students"
                        checked={formData.audience === "students"}
                        onChange={(e) => setFormData({ ...formData, audience: e.target.value as AnnouncementAudience })}
                        className="text-emerald-600 focus:ring-emerald-500"
                      />
                      <div className="flex items-center gap-3">
                        <Users size={20} className="text-emerald-600" />
                        <span className="text-sm font-medium text-slate-700">All Students</span>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 cursor-pointer transition-all">
                      <input
                        type="radio"
                        name="audience"
                        value="specific_student"
                        checked={formData.audience === "specific_student"}
                        onChange={(e) => setFormData({ ...formData, audience: e.target.value as AnnouncementAudience })}
                        className="text-emerald-600 focus:ring-emerald-500"
                      />
                      <div className="flex items-center gap-3">
                        <User size={20} className="text-emerald-600" />
                        <span className="text-sm font-medium text-slate-700">Specific Student(s)</span>
                      </div>
                    </label>

                    {formData.audience === "specific_student" && (
                      <div className="pl-10 space-y-2 max-h-60 overflow-y-auto">
                        {students.map((student) => (
                          <label key={student.userId} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 cursor-pointer transition-all">
                            <input
                              type="checkbox"
                              checked={(formData.targetUserIds || []).includes(student.userId)}
                              onChange={() => toggleStudent(student.userId)}
                              className="text-emerald-600 focus:ring-emerald-500"
                            />
                            <div>
                              <span className="text-sm font-medium text-slate-700">{student.displayName || student.studentId}</span>
                              <span className="text-xs text-slate-400 ml-2">{student.email}</span>
                            </div>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-6 py-3 rounded-2xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 size={18} />
                    {editingId ? "Update Announcement" : "Send Announcement"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
