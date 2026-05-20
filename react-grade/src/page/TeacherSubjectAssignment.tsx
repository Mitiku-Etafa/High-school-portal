import React, { useState } from "react";
import {
  User,
  UserPlus,
  BookOpen,
  Search,
  Filter,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  Plus,
  Users,
  Calendar,
  X,
  Save
} from "lucide-react";
import { cn } from "../lib/utils";

interface TeacherAssignment {
  id: string;
  teacherName: string;
  subject: string;
  gradeLevel: 9 | 10 | 11 | 12;
  section: string;
  stream: "General" | "Natural Science" | "Social Science" | "TVET";
  isCoordinator: boolean;
  weeklyLoad: number;
  maxLoad: number;
  academicYear: string;
}

const initialAssignments: TeacherAssignment[] = [
  { id: "1", teacherName: "Mr. Tesfaye", subject: "Mathematics", gradeLevel: 10, section: "10A", stream: "General", isCoordinator: true, weeklyLoad: 18, maxLoad: 20, academicYear: "2024-2025" },
  { id: "2", teacherName: "Ms. Almaz", subject: "English", gradeLevel: 10, section: "10A", stream: "General", isCoordinator: false, weeklyLoad: 16, maxLoad: 20, academicYear: "2024-2025" },
  { id: "3", teacherName: "Mr. Daniel", subject: "Physics", gradeLevel: 11, section: "11B", stream: "Natural Science", isCoordinator: true, weeklyLoad: 15, maxLoad: 20, academicYear: "2024-2025" },
  { id: "4", teacherName: "Ms. Birtukan", subject: "History", gradeLevel: 11, section: "11A", stream: "Social Science", isCoordinator: true, weeklyLoad: 14, maxLoad: 20, academicYear: "2024-2025" },
  { id: "5", teacherName: "Mr. Solomon", subject: "Chemistry", gradeLevel: 12, section: "12A", stream: "Natural Science", isCoordinator: false, weeklyLoad: 16, maxLoad: 20, academicYear: "2024-2025" }
];

const teachers = ["Mr. Tesfaye", "Ms. Almaz", "Mr. Daniel", "Ms. Birtukan", "Mr. Solomon", "Mrs. Tigist"];
const academicYears = ["2024-2025", "2023-2024", "2022-2023"];

export default function TeacherSubjectAssignment() {
  const [assignments, setAssignments] = useState<TeacherAssignment[]>(initialAssignments);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGrade, setFilterGrade] = useState<number | "all">("all");
  const [filterStream, setFilterStream] = useState<string>("all");
  const [filterTeacher, setFilterTeacher] = useState<string>("all");

  const filteredAssignments = assignments.filter(assignment => {
    const matchesSearch = assignment.teacherName.toLowerCase().includes(searchQuery.toLowerCase()) || assignment.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = filterGrade === "all" || assignment.gradeLevel === filterGrade;
    const matchesStream = filterStream === "all" || assignment.stream === filterStream;
    const matchesTeacher = filterTeacher === "all" || assignment.teacherName === filterTeacher;
    return matchesSearch && matchesGrade && matchesStream && matchesTeacher;
  });

  const getLoadColor = (current: number, max: number) => {
    const percentage = (current / max) * 100;
    if (percentage >= 90) return "text-red-600 bg-red-50";
    if (percentage >= 70) return "text-amber-600 bg-amber-50";
    return "text-emerald-600 bg-emerald-50";
  };

  const getStreamBadge = (stream: string) => {
    switch(stream) {
      case "Natural Science":
        return <span className="px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-emerald-100 text-emerald-700 flex items-center gap-1 w-fit mx-auto"><CheckCircle2 size={12} /> Natural Sci</span>;
      case "Social Science":
        return <span className="px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-amber-100 text-amber-700 flex items-center gap-1 w-fit mx-auto"><CheckCircle2 size={12} /> Social Sci</span>;
      case "TVET":
        return <span className="px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-violet-100 text-violet-700 flex items-center gap-1 w-fit mx-auto"><CheckCircle2 size={12} /> TVET</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-slate-100 text-slate-700 flex items-center gap-1 w-fit mx-auto"><CheckCircle2 size={12} /> General</span>;
    }
  };

  const totalTeachers = new Set(assignments.map(a => a.teacherName)).size;
  const totalSubjects = new Set(assignments.map(a => a.subject)).size;
  const totalCoordinators = assignments.filter(a => a.isCoordinator).length;
  const highLoadCount = assignments.filter(a => (a.weeklyLoad / a.maxLoad) * 100 >= 90).length;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <UserPlus className="text-indigo-600 shrink-0" size={28} />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Teacher Assignments</span>
          </h1>
          <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">Assign teachers to subjects and sections</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="w-full sm:w-auto bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm tracking-tight flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-sm"
        >
          <Plus size={16} />
          New Assignment
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-indigo-50 to-white p-4 sm:p-5 rounded-2xl border border-indigo-100 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center shrink-0">
              <User size={20} className="text-indigo-600" />
            </div>
            <div className="min-w-0">
              <p className="text-xl sm:text-2xl font-black text-indigo-700 leading-none">{totalTeachers}</p>
              <p className="text-xs font-bold text-indigo-600 mt-1 truncate">Teachers</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-white p-4 sm:p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0">
              <BookOpen size={20} className="text-emerald-600" />
            </div>
            <div className="min-w-0">
              <p className="text-xl sm:text-2xl font-black text-emerald-700 leading-none">{totalSubjects}</p>
              <p className="text-xs font-bold text-emerald-600 mt-1 truncate">Subjects</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-violet-50 to-white p-4 sm:p-5 rounded-2xl border border-violet-100 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center shrink-0">
              <Users size={20} className="text-violet-600" />
            </div>
            <div className="min-w-0">
              <p className="text-xl sm:text-2xl font-black text-violet-700 leading-none">{totalCoordinators}</p>
              <p className="text-xs font-bold text-violet-600 mt-1 truncate">Coordinators</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-white p-4 sm:p-5 rounded-2xl border border-amber-100 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
              <Calendar size={20} className="text-amber-600" />
            </div>
            <div className="min-w-0">
              <p className="text-xl sm:text-2xl font-black text-amber-700 leading-none">{highLoadCount}</p>
              <p className="text-xs font-bold text-amber-600 mt-1 truncate">High Load</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search teacher or subject..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
            />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
              <Filter size={14} className="text-slate-500 shrink-0" />
              <select
                aria-label="Filter by grade"
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value === "all" ? "all" : parseInt(e.target.value))}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer w-full"
              >
                <option value="all">All Grades</option>
                {[9, 10, 11, 12].map(g => <option key={g} value={g}>Grade {g}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
              <select
                aria-label="Filter by stream"
                value={filterStream}
                onChange={(e) => setFilterStream(e.target.value)}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer w-full"
              >
                <option value="all">All Streams</option>
                <option value="General">General</option>
                <option value="Natural Science">Natural Sci</option>
                <option value="Social Science">Social Sci</option>
                <option value="TVET">TVET</option>
              </select>
            </div>

            <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
              <select
                aria-label="Filter by teacher"
                value={filterTeacher}
                onChange={(e) => setFilterTeacher(e.target.value)}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer w-full"
              >
                <option value="all">All Teachers</option>
                {teachers.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Assignments Layout */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="w-full overflow-x-auto select-none sm:select-auto">
          <table className="w-full table-auto min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left px-4 py-3.5 text-[10px] font-black uppercase tracking-widest text-slate-500 whitespace-nowrap">Teacher</th>
                <th className="text-center px-4 py-3.5 text-[10px] font-black uppercase tracking-widest text-slate-500 whitespace-nowrap">Subject</th>
                <th className="text-center px-4 py-3.5 text-[10px] font-black uppercase tracking-widest text-slate-500 whitespace-nowrap">Class</th>
                <th className="text-center px-4 py-3.5 text-[10px] font-black uppercase tracking-widest text-slate-500 whitespace-nowrap">Stream</th>
                <th className="text-center px-4 py-3.5 text-[10px] font-black uppercase tracking-widest text-slate-500 whitespace-nowrap">Coord.</th>
                <th className="text-center px-4 py-3.5 text-[10px] font-black uppercase tracking-widest text-slate-500 whitespace-nowrap">Weekly Load</th>
                <th className="text-right px-4 py-3.5 text-[10px] font-black uppercase tracking-widest text-slate-500 whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredAssignments.map((assignment) => (
                <tr key={assignment.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 bg-indigo-50 rounded-lg flex items-center justify-center shrink-0">
                        <User size={13} className="text-indigo-600" />
                      </div>
                      <span className="font-bold text-slate-900 text-sm">{assignment.teacherName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center gap-1.5">
                      <BookOpen size={13} className="text-slate-400" />
                      <span className="font-semibold text-slate-700 text-sm">{assignment.subject}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                    <span className="inline-flex items-center justify-center px-2 py-1 rounded-md bg-slate-100 text-slate-700 font-bold text-xs">
                      G{assignment.gradeLevel} • {assignment.section}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                    {getStreamBadge(assignment.stream)}
                  </td>
                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                    {assignment.isCoordinator ? (
                      <CheckCircle2 size={16} className="text-emerald-500 mx-auto" />
                    ) : (
                      <XCircle size={16} className="text-slate-300 mx-auto" />
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                    <div className="inline-flex flex-col items-center gap-1.5 inline-block vertical-middle">
                      <div className={cn("inline-flex items-center justify-center px-2 py-0.5 rounded-md font-black text-xs", getLoadColor(assignment.weeklyLoad, assignment.maxLoad))}>
                        {assignment.weeklyLoad}/{assignment.maxLoad}
                      </div>
                      <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full transition-all", 
                            (assignment.weeklyLoad / assignment.maxLoad) * 100 >= 90 ? "bg-red-500" :
                            (assignment.weeklyLoad / assignment.maxLoad) * 100 >= 70 ? "bg-amber-500" : "bg-emerald-500"
                          )}
                          style={{ width: `${Math.min((assignment.weeklyLoad / assignment.maxLoad) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1">
                      <button 
                        aria-label="Edit assignment"
                        className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors text-slate-500 hover:text-indigo-600"
                      >
                        <Edit size={14} />
                      </button>
                      <button 
                        aria-label="Delete assignment"
                        className="p-1.5 hover:bg-red-50 rounded-lg transition-colors text-slate-500 hover:text-red-600"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredAssignments.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-slate-400 text-sm font-medium">
                    No assignments found matching your filters.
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