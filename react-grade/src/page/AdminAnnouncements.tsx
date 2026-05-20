import React, { useEffect, useState } from "react";
import { CheckCircle2, Edit2, Megaphone, Plus, Trash2, X } from "lucide-react";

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
  | "all";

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

const AUDIENCE_LABELS: Record<AnnouncementAudience, string> = {
  parents: "Parents",
  teachers: "Teachers",
  students: "Students",
  admins: "Other Admins",
  all: "Everyone"
};

const TYPE_COLORS: Record<AnnouncementType, string> = {
  parent_meeting: "bg-blue-50 text-blue-600",
  teacher_meeting: "bg-purple-50 text-purple-600",
  student_meeting: "bg-green-50 text-green-600",
  all_meeting: "bg-amber-50 text-amber-600",
  registration: "bg-indigo-50 text-indigo-600",
  other: "bg-slate-50 text-slate-600"
};

export default function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<Partial<Announcement>>({
    title: "",
    content: "",
    type: "other",
    audience: "all"
  });

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const response = await fetch("/api/announcements");
      const data = await response.json();
      setAnnouncements(data);
    } catch (error) {
      console.error("Failed to fetch announcements:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const announcementData: Announcement = {
        ...formData,
        senderId: "admin-1",
        senderType: "admin"
      } as Announcement;

      if (editingId) {
        await fetch(`/api/announcements/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(announcementData)
        });
      } else {
        await fetch("/api/announcements", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(announcementData)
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
      audience: "all"
    });
    setEditingId(null);
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Announcements
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Internal Communication</p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
        >
          <Plus size={18} />
          Create Broadcast
        </button>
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
              <p className="text-slate-500">No announcements yet. Create your first broadcast!</p>
            </div>
          ) : (
            announcements.map((announcement) => (
              <div
                key={announcement.id}
                className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm flex items-start justify-between group"
              >
                <div className="flex gap-6 flex-1">
                  <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shrink-0">
                    <Megaphone size={24} />
                  </div>
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span
                        className={`${TYPE_COLORS[announcement.type]} px-2 py-0.5 rounded-lg text-[9px] font-bold uppercase tracking-widest`}
                      >
                        {TYPE_LABELS[announcement.type]}
                      </span>
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-lg text-[9px] font-bold uppercase tracking-widest">
                        {AUDIENCE_LABELS[announcement.audience]}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400">
                        {formatDate(announcement.createdAt)}
                      </span>
                    </div>
                    <h4 className="text-xl font-black text-slate-900 tracking-tight">
                      {announcement.title}
                    </h4>
                    <p className="text-sm text-slate-500 max-w-2xl leading-relaxed">
                      {announcement.content}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => handleEdit(announcement)}
                    aria-label="Edit announcement"
                    title="Edit announcement"
                    className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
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
                  <p className="text-sm text-slate-500 mt-1">
                    Send important updates to your school community
                  </p>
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
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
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
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none"
                    placeholder="Write your announcement here..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Announcement Type
                    </label>
                    <div className="space-y-2">
                      {Object.entries(TYPE_LABELS).map(([type, label]) => (
                        <label
                          key={type}
                          className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 cursor-pointer transition-all"
                        >
                          <input
                            type="radio"
                            name="type"
                            value={type}
                            checked={formData.type === type}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                type: e.target.value as AnnouncementType
                              })
                            }
                            className="text-indigo-600 focus:ring-indigo-500"
                          />
                          <span className="text-sm font-medium text-slate-700">{label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Target Audience
                    </label>
                    <div className="space-y-2">
                      {Object.entries(AUDIENCE_LABELS).map(([audience, label]) => (
                        <label
                          key={audience}
                          className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 cursor-pointer transition-all"
                        >
                          <input
                            type="radio"
                            name="audience"
                            value={audience}
                            checked={formData.audience === audience}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                audience: e.target.value as AnnouncementAudience
                              })
                            }
                            className="text-indigo-600 focus:ring-indigo-500"
                          />
                          <span className="text-sm font-medium text-slate-700">{label}</span>
                        </label>
                      ))}
                    </div>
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
                    className="flex-1 px-6 py-3 rounded-2xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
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
