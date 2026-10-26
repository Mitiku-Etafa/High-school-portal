import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Users,
  BookOpen,
  School,
  UserCheck,
  CheckCircle2,
  XCircle,
  Save,
  X,
  Filter,
  Layers,
  ArrowLeft
} from "lucide-react";
import { cn } from "../lib/utils";

interface ClassSection {
  id: string;
  gradeLevel: 9 | 10 | 11 | 12;
  sectionName: string;
  stream?: "Natural Science" | "Social Science" | "TVET" | null;
  homeroomTeacher?: string;
  totalStudents: number;
  status: "active" | "inactive";
}

const initialSections: ClassSection[] = [
  { id: "1", gradeLevel: 9, sectionName: "9A", homeroomTeacher: "Mr. Abebe", totalStudents: 45, status: "active" },
  { id: "2", gradeLevel: 9, sectionName: "9B", homeroomTeacher: "Ms. Helen", totalStudents: 42, status: "active" },
  { id: "3", gradeLevel: 10, sectionName: "10A", homeroomTeacher: "Mr. Solomon", totalStudents: 40, status: "active" },
  { id: "4", gradeLevel: 10, sectionName: "10B", homeroomTeacher: "Ms. Tigist", totalStudents: 38, status: "active" },
  { id: "5", gradeLevel: 11, sectionName: "11A", stream: "Natural Science", homeroomTeacher: "Dr. Daniel", totalStudents: 35, status: "active" },
  { id: "6", gradeLevel: 11, sectionName: "11B", stream: "Social Science", homeroomTeacher: "Ms. Rahel", totalStudents: 32, status: "active" },
  { id: "7", gradeLevel: 12, sectionName: "12A", stream: "Natural Science", homeroomTeacher: "Mr. Kaleb", totalStudents: 30, status: "active" },
  { id: "8", gradeLevel: 12, sectionName: "12B", stream: "Social Science", homeroomTeacher: "Ms. Betelhem", totalStudents: 28, status: "active" },
];

const gradeLevels = [9, 10, 11, 12] as const;
const streams = ["Natural Science", "Social Science", "TVET"] as const;

export default function ClassSectionManagement() {
  const [sections, setSections] = useState<ClassSection[]>(initialSections);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<ClassSection | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGrade, setFilterGrade] = useState<number | "all">("all");
  const [filterStream, setFilterStream] = useState<string | "all">("all");
  const [filterStatus, setFilterStatus] = useState<"active" | "inactive" | "all">("all");

  const [formData, setFormData] = useState<Partial<ClassSection>>({
    gradeLevel: 9,
    sectionName: "",
    stream: null,
    homeroomTeacher: "",
    status: "active"
  });

  const filteredSections = sections.filter(section => {
    const matchesSearch = 
      section.sectionName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (section.homeroomTeacher && section.homeroomTeacher.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesGrade = filterGrade === "all" || section.gradeLevel === filterGrade;
    const matchesStream = filterStream === "all" || section.stream === filterStream;
    const matchesStatus = filterStatus === "all" || section.status === filterStatus;
    
    return matchesSearch && matchesGrade && matchesStream && matchesStatus;
  });

  const handleOpenModal = (section?: ClassSection) => {
    if (section) {
      setEditingSection(section);
      setFormData(section);
    } else {
      setEditingSection(null);
      setFormData({
        gradeLevel: 9,
        sectionName: "",
        stream: null,
        homeroomTeacher: "",
        status: "active"
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSection) {
      setSections(sections.map(s => s.id === editingSection.id ? { ...s, ...formData } as ClassSection : s));
    } else {
      const newSection: ClassSection = {
        id: Date.now().toString(),
        ...formData,
        totalStudents: 0
      } as ClassSection;
      setSections([newSection, ...sections]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this section?")) {
      setSections(sections.filter(s => s.id !== id));
    }
  };

  const getStreamColor = (stream?: string) => {
    switch(stream) {
      case "Natural Science": return "bg-emerald-100 text-emerald-700";
      case "Social Science": return "bg-amber-100 text-amber-700";
      case "TVET": return "bg-blue-100 text-blue-700";
      default: return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className="space-y-6">
      {/* Back to Hub Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
        <Link to="/dashboard/admin/academics" className="hover:text-blue-600 transition-colors inline-flex items-center gap-1.5">
          <ArrowLeft size={14} />
          <span>Back to Academics Hub</span>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <School className="text-blue-600" />
            <span>Class & Section Management</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Manage grade levels, sections, and class assignments</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-md shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all"
        >
          <Plus size={18} /> Add New Section
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-6 rounded-[28px] border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search sections, teachers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
            />
          </div>
          
          <div className="flex gap-3 flex-wrap">
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl">
              <Filter size={14} className="text-slate-500" />
              <select
                aria-label="Filter by grade level"
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value === "all" ? "all" : parseInt(e.target.value))}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Grades</option>
                {gradeLevels.map(g => <option key={g} value={g}>Grade {g}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl">
              <Layers size={14} className="text-slate-500" />
              <select
                aria-label="Filter by stream"
                value={filterStream}
                onChange={(e) => setFilterStream(e.target.value)}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Streams</option>
                {streams.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl">
              <select
                aria-label="Filter by status"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {gradeLevels.map(grade => {
          const count = sections.filter(s => s.gradeLevel === grade && s.status === "active").length;
          return (
            <div key={grade} className="bg-gradient-to-br from-white to-slate-50 p-5 rounded-[24px] border border-slate-200 shadow-sm">
              <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Grade {grade}</p>
              <p className="text-3xl font-black text-slate-900">{count} Sections</p>
              <p className="text-xs text-slate-500 mt-1">{sections.filter(s => s.gradeLevel === grade).reduce((sum, s) => sum + s.totalStudents, 0)} Students</p>
            </div>
          );
        })}
      </div>

      {/* Sections List */}
      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Section</th>
                <th className="text-left px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Stream</th>
                <th className="text-left px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Homeroom Teacher</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Students</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Status</th>
                <th className="text-right px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSections.map((section) => (
                <tr key={section.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                        <School size={18} className="text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{section.sectionName}</p>
                        <p className="text-xs text-slate-500">Grade {section.gradeLevel}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    {section.stream ? (
                      <span className={cn("px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide", getStreamColor(section.stream))}>
                        {section.stream}
                      </span>
                    ) : (
                      <span className="text-slate-400 text-xs italic">-</span>
                    )}
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <UserCheck size={16} className="text-emerald-500" />
                      <span className="font-medium text-slate-700">{section.homeroomTeacher || "-"}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <div className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1 rounded-lg">
                      <Users size={14} className="text-indigo-600" />
                      <span className="font-bold text-indigo-700">{section.totalStudents}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-black uppercase",
                      section.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
                    )}>
                      {section.status === "active" ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                      {section.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        aria-label="Edit section"
                        onClick={() => handleOpenModal(section)}
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600 hover:text-indigo-600"
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        aria-label="Delete section"
                        onClick={() => handleDelete(section.id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors text-slate-600 hover:text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredSections.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-8 py-16 text-center text-slate-400">
                    No sections found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                  {editingSection ? "Edit Section" : "Add New Section"}
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  {editingSection ? "Update class section details" : "Create a new class section"}
                </p>
              </div>
              <button aria-label="Close modal" onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-all">
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Grade Level</label>
                  <select
                    aria-label="Select grade level"
                    value={formData.gradeLevel}
                    onChange={(e) => setFormData({ ...formData, gradeLevel: parseInt(e.target.value) as any })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  >
                    {gradeLevels.map(g => <option key={g} value={g}>Grade {g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Section Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 9A, 10B, 11A"
                    value={formData.sectionName}
                    onChange={(e) => setFormData({ ...formData, sectionName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  />
                </div>
              </div>

              {(formData.gradeLevel === 11 || formData.gradeLevel === 12) && (
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Stream (Grade 11-12 Only)</label>
                  <select
                    aria-label="Select stream"
                    value={formData.stream || ""}
                    onChange={(e) => setFormData({ ...formData, stream: (e.target.value as "Natural Science" | "Social Science" | "TVET") || null })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  >
                    <option value="">Select Stream (Optional)</option>
                    {streams.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Homeroom Teacher</label>
                <input
                  type="text"
                  placeholder="e.g. Mr. Abebe, Ms. Helen"
                  value={formData.homeroomTeacher || ""}
                  onChange={(e) => setFormData({ ...formData, homeroomTeacher: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Status</label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, status: "active" })}
                    className={cn(
                      "flex-1 py-3 rounded-xl font-bold text-sm transition-all border",
                      formData.status === "active"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
                    )}
                  >
                    Active
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, status: "inactive" })}
                    className={cn(
                      "flex-1 py-3 rounded-xl font-bold text-sm transition-all border",
                      formData.status === "inactive"
                        ? "bg-slate-100 border-slate-300 text-slate-700"
                        : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
                    )}
                  >
                    Inactive
                  </button>
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-50">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all text-xs uppercase tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-black hover:bg-indigo-700 active:scale-95 transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                >
                  <Save size={16} />
                  {editingSection ? "Update Section" : "Create Section"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
