import React, { useState } from "react";
import {
  BookOpen,
  Layers,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  X,
  Save
} from "lucide-react";
import { cn } from "../lib/utils";

interface Subject {
  id: string;
  name: string;
  code: string;
  gradeLevel: 9 | 10 | 11 | 12;
  stream: "General" | "Natural Science" | "Social Science" | "TVET";
  isCore: boolean;
  description: string;
  creditHours: number;
}

const initialSubjects: Subject[] = [
  // Grade 9-10 Core Subjects
  { id: "1", name: "Mathematics", code: "MATH101", gradeLevel: 9, stream: "General", isCore: true, description: "Basic mathematics for high school", creditHours: 4 },
  { id: "2", name: "English", code: "ENG101", gradeLevel: 9, stream: "General", isCore: true, description: "English language and literature", creditHours: 3 },
  { id: "3", name: "Physics", code: "PHY101", gradeLevel: 9, stream: "General", isCore: true, description: "Introduction to physics", creditHours: 3 },
  { id: "4", name: "Chemistry", code: "CHEM101", gradeLevel: 9, stream: "General", isCore: true, description: "Introduction to chemistry", creditHours: 3 },
  { id: "5", name: "Biology", code: "BIO101", gradeLevel: 9, stream: "General", isCore: true, description: "Introduction to biology", creditHours: 3 },
  { id: "6", name: "Civics", code: "CIV101", gradeLevel: 9, stream: "General", isCore: true, description: "Civics and ethical education", creditHours: 2 },
  { id: "7", name: "History", code: "HIST101", gradeLevel: 9, stream: "General", isCore: true, description: "Ethiopian and world history", creditHours: 2 },
  { id: "8", name: "Geography", code: "GEO101", gradeLevel: 9, stream: "General", isCore: true, description: "Introduction to geography", creditHours: 2 },
  
  // Grade 11-12 Natural Science
  { id: "9", name: "Advanced Mathematics", code: "MATH201", gradeLevel: 11, stream: "Natural Science", isCore: true, description: "Advanced mathematics for natural science", creditHours: 5 },
  { id: "10", name: "Advanced Physics", code: "PHY201", gradeLevel: 11, stream: "Natural Science", isCore: true, description: "Advanced physics", creditHours: 4 },
  { id: "11", name: "Advanced Chemistry", code: "CHEM201", gradeLevel: 11, stream: "Natural Science", isCore: true, description: "Advanced chemistry", creditHours: 4 },
  { id: "12", name: "Advanced Biology", code: "BIO201", gradeLevel: 11, stream: "Natural Science", isCore: true, description: "Advanced biology", creditHours: 4 },
  
  // Grade 11-12 Social Science
  { id: "13", name: "Advanced History", code: "HIST201", gradeLevel: 11, stream: "Social Science", isCore: true, description: "Advanced Ethiopian and world history", creditHours: 4 },
  { id: "14", name: "Advanced Geography", code: "GEO201", gradeLevel: 11, stream: "Social Science", isCore: true, description: "Advanced geography", creditHours: 4 },
  { id: "15", name: "Economics", code: "ECON201", gradeLevel: 11, stream: "Social Science", isCore: true, description: "Introduction to economics", creditHours: 4 },
  { id: "16", name: "Business Studies", code: "BUS201", gradeLevel: 11, stream: "Social Science", isCore: false, description: "Business and entrepreneurship", creditHours: 3 }
];

const streams = ["General", "Natural Science", "Social Science", "TVET"];

export default function StreamSubjectManagement() {
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGrade, setFilterGrade] = useState<number | "all">("all");
  const [filterStream, setFilterStream] = useState<string>("all");

  const filteredSubjects = subjects.filter(subject => {
    const matchesSearch = subject.name.toLowerCase().includes(searchQuery.toLowerCase()) || subject.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = filterGrade === "all" || subject.gradeLevel === filterGrade;
    const matchesStream = filterStream === "all" || subject.stream === filterStream;
    return matchesSearch && matchesGrade && matchesStream;
  });

  const getStreamColor = (stream: string) => {
    switch(stream) {
      case "Natural Science": return "text-emerald-600 bg-emerald-50";
      case "Social Science": return "text-amber-600 bg-amber-50";
      case "TVET": return "text-violet-600 bg-violet-50";
      default: return "text-slate-600 bg-slate-50";
    }
  };

  const getStreamBadge = (stream: string) => {
    switch(stream) {
      case "Natural Science":
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-emerald-100 text-emerald-700 flex items-center gap-1"><CheckCircle2 size={12} /> Natural Science</span>;
      case "Social Science":
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-amber-100 text-amber-700 flex items-center gap-1"><CheckCircle2 size={12} /> Social Science</span>;
      case "TVET":
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-violet-100 text-violet-700 flex items-center gap-1"><CheckCircle2 size={12} /> TVET</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-slate-100 text-slate-700 flex items-center gap-1"><CheckCircle2 size={12} /> General</span>;
    }
  };

  const generalCount = subjects.filter(s => s.stream === "General").length;
  const naturalScienceCount = subjects.filter(s => s.stream === "Natural Science").length;
  const socialScienceCount = subjects.filter(s => s.stream === "Social Science").length;
  const tvetCount = subjects.filter(s => s.stream === "TVET").length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <BookOpen className="text-indigo-600" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Stream-Specific Subjects</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-2">Manage subjects by stream and grade level</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 hover:bg-indigo-700 transition-all"
        >
          <Plus size={18} />
          Add Subject
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-[28px] border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
              <BookOpen size={24} className="text-slate-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-700">{generalCount}</p>
              <p className="text-xs font-bold text-slate-600">General</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-white p-6 rounded-[28px] border border-emerald-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <Layers size={24} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-emerald-700">{naturalScienceCount}</p>
              <p className="text-xs font-bold text-emerald-600">Natural Science</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-white p-6 rounded-[28px] border border-amber-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center">
              <BookOpen size={24} className="text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-amber-700">{socialScienceCount}</p>
              <p className="text-xs font-bold text-amber-600">Social Science</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-violet-50 to-white p-6 rounded-[28px] border border-violet-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-violet-100 rounded-2xl flex items-center justify-center">
              <Layers size={24} className="text-violet-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-violet-700">{tvetCount}</p>
              <p className="text-xs font-bold text-violet-600">TVET</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-6 rounded-[28px] border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search subject name or code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
            />
          </div>
          
          <div className="flex gap-3 flex-wrap">
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl">
              <Filter size={14} className="text-slate-500" />
              <select
                aria-label="Filter by grade"
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value === "all" ? "all" : parseInt(e.target.value))}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Grades</option>
                {[9, 10, 11, 12].map(g => <option key={g} value={g}>Grade {g}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl">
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
          </div>
        </div>
      </div>

      {/* Subjects List */}
      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Subject</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Grade</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Stream</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Core</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Credits</th>
                <th className="text-right px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSubjects.map((subject) => (
                <tr key={subject.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", getStreamColor(subject.stream))}>
                        <BookOpen size={18} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{subject.name}</p>
                        <p className="text-xs text-slate-500">{subject.code}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 font-black text-lg">
                      {subject.gradeLevel}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    {getStreamBadge(subject.stream)}
                  </td>
                  <td className="px-8 py-5 text-center">
                    {subject.isCore ? (
                      <CheckCircle2 size={20} className="text-emerald-500 mx-auto" />
                    ) : (
                      <XCircle size={20} className="text-slate-300 mx-auto" />
                    )}
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-slate-100 text-slate-700 font-black text-lg">
                      {subject.creditHours}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        aria-label="Edit subject"
                        onClick={() => setEditingSubject(subject)}
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600 hover:text-indigo-600"
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        aria-label="Delete subject"
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors text-slate-600 hover:text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredSubjects.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-8 py-16 text-center text-slate-400">
                    No subjects found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
