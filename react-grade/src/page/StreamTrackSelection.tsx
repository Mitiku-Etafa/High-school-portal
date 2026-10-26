import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  GraduationCap,
  Layers,
  CheckCircle2,
  XCircle,
  Filter,
  Search,
  User,
  ArrowRight,
  Save,
  Clock,
  School,
  ArrowLeft
} from "lucide-react";
import { cn } from "../lib/utils";

interface Student {
  id: string;
  name: string;
  gradeLevel: 11 | 12;
  currentStream?: "Natural Science" | "Social Science" | "TVET" | null;
  preferredStream?: "Natural Science" | "Social Science" | "TVET";
  status: "pending" | "approved" | "rejected";
  averageScore: number;
  section: string;
}

const initialStudents: Student[] = [
  { id: "1", name: "Abebe Mekonnen", gradeLevel: 11, preferredStream: "Natural Science", averageScore: 88, section: "11A", status: "pending" },
  { id: "2", name: "Helen Tesfaye", gradeLevel: 11, preferredStream: "Social Science", averageScore: 82, section: "11B", status: "pending" },
  { id: "3", name: "Solomon Haile", gradeLevel: 11, preferredStream: "Natural Science", currentStream: "Natural Science", averageScore: 92, section: "11A", status: "approved" },
  { id: "4", name: "Tigist Bekele", gradeLevel: 11, preferredStream: "TVET", averageScore: 75, section: "11B", status: "pending" },
  { id: "5", name: "Daniel Tekle", gradeLevel: 12, currentStream: "Natural Science", averageScore: 85, section: "12A", status: "approved" },
  { id: "6", name: "Rahel Kebede", gradeLevel: 12, currentStream: "Social Science", averageScore: 80, section: "12B", status: "approved" },
  { id: "7", name: "Kaleb Assefa", gradeLevel: 11, preferredStream: "Natural Science", averageScore: 89, section: "11A", status: "pending" },
  { id: "8", name: "Betelhem Wondimu", gradeLevel: 11, preferredStream: "Social Science", averageScore: 78, section: "11B", status: "pending" },
];

const streams = [
  { id: "Natural Science", name: "Natural Science", icon: BookOpen, color: "emerald", description: "Physics, Chemistry, Biology, Mathematics" },
  { id: "Social Science", name: "Social Science", icon: Layers, color: "amber", description: "History, Geography, Economics, Business" },
  { id: "TVET", name: "Technical/Vocational (TVET)", icon: GraduationCap, color: "blue", description: "Practical skills for immediate employment" }
];

const naturalScienceSubjects = ["Mathematics", "Physics", "Chemistry", "Biology", "English", "Civics"];
const socialScienceSubjects = ["Mathematics", "History", "Geography", "Economics", "Business Studies", "English", "Civics"];
const tvetSubjects = ["General Mathematics", "English", "Civics", "Entrepreneurship", "Technical Drawing", "Basic Technology"];

export default function StreamTrackSelection() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGrade, setFilterGrade] = useState<11 | 12 | "all">("all");
  const [filterStatus, setFilterStatus] = useState<"pending" | "approved" | "rejected" | "all">("all");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = filterGrade === "all" || student.gradeLevel === filterGrade;
    const matchesStatus = filterStatus === "all" || student.status === filterStatus;
    return matchesSearch && matchesGrade && matchesStatus;
  });

  const getStreamColor = (stream?: string) => {
    switch(stream) {
      case "Natural Science": return "text-emerald-600 bg-emerald-50 border-emerald-200";
      case "Social Science": return "text-amber-600 bg-amber-50 border-amber-200";
      case "TVET": return "text-blue-600 bg-blue-50 border-blue-200";
      default: return "text-slate-500 bg-slate-50 border-slate-200";
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "approved": return <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wide bg-emerald-100 text-emerald-700 flex items-center gap-1"><CheckCircle2 size={12} /> Approved</span>;
      case "rejected": return <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wide bg-red-100 text-red-700 flex items-center gap-1"><XCircle size={12} /> Rejected</span>;
      default: return <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wide bg-amber-100 text-amber-700 flex items-center gap-1"><Clock size={12} /> Pending</span>;
    }
  };

  const handleApprove = (id: string, stream: string) => {
    setStudents(students.map(s => s.id === id ? { ...s, status: "approved", currentStream: stream as any } : s));
  };

  const handleReject = (id: string) => {
    setStudents(students.map(s => s.id === id ? { ...s, status: "rejected" } : s));
  };

  const getSubjectsByStream = (stream?: string) => {
    switch(stream) {
      case "Natural Science": return naturalScienceSubjects;
      case "Social Science": return socialScienceSubjects;
      case "TVET": return tvetSubjects;
      default: return [];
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
            <Layers className="text-blue-600" />
            <span>Stream & Track Selection</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Manage stream selections for Grade 11 & 12 students</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {streams.map(stream => {
          const Icon = stream.icon;
          const count = students.filter(s => s.currentStream === stream.id || s.preferredStream === stream.id).length;
          return (
            <div key={stream.id} className={`bg-gradient-to-br from-${stream.color}-50 to-white p-6 rounded-[28px] border border-${stream.color}-100 shadow-sm`}>
              <div className={`w-12 h-12 bg-${stream.color}-100 rounded-2xl flex items-center justify-center mb-4`}>
                <Icon size={24} className={`text-${stream.color}-600`} />
              </div>
              <p className={`text-lg font-black text-${stream.color}-700`}>{count} Students</p>
              <p className="text-sm font-bold text-slate-500">{stream.name}</p>
            </div>
          );
        })}
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-6 rounded-[28px] border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search student name..."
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
                onChange={(e) => setFilterGrade(e.target.value === "all" ? "all" : parseInt(e.target.value) as any)}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Grades</option>
                <option value={11}>Grade 11</option>
                <option value={12}>Grade 12</option>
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
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Students List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h2 className="text-xl font-black text-slate-900">Student Selections</h2>
              <p className="text-sm text-slate-500">{filteredStudents.length} students found</p>
            </div>
            <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
              {filteredStudents.map(student => (
                <div 
                  key={student.id}
                  onClick={() => setSelectedStudent(student)}
                  className={cn(
                    "p-5 hover:bg-slate-50 transition-colors cursor-pointer",
                    selectedStudent?.id === student.id && "bg-indigo-50"
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center shrink-0">
                        <User size={24} className="text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{student.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{student.section}</span>
                          {student.averageScore >= 80 ? (
                            <span className="text-xs font-black text-emerald-600">★ {student.averageScore}%</span>
                          ) : (
                            <span className="text-xs font-bold text-slate-500">{student.averageScore}%</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      {student.status !== "approved" && student.preferredStream && (
                        <div className={cn("px-3 py-1 rounded-lg text-xs font-bold border mb-2", getStreamColor(student.preferredStream))}>
                          Wants: {student.preferredStream}
                        </div>
                      )}
                      {student.currentStream && (
                        <div className={cn("px-3 py-1 rounded-lg text-xs font-black border mb-2", getStreamColor(student.currentStream))}>
                          {student.currentStream}
                        </div>
                      )}
                      {getStatusBadge(student.status)}
                    </div>
                  </div>
                </div>
              ))}
              {filteredStudents.length === 0 && (
                <div className="p-12 text-center text-slate-400">
                  No students found matching your filters.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Selected Student Details */}
        <div className="space-y-6">
          {selectedStudent ? (
            <>
              <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm p-8">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <User size={40} className="text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900">{selectedStudent.name}</h3>
                  <p className="text-sm text-slate-500 mt-1">Grade {selectedStudent.gradeLevel} • {selectedStudent.section}</p>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-50 p-4 rounded-2xl">
                    <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Average Score</p>
                    <p className="text-3xl font-black text-indigo-600">{selectedStudent.averageScore}%</p>
                  </div>

                  {selectedStudent.preferredStream && (
                    <div className="bg-slate-50 p-4 rounded-2xl">
                      <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Student's Preference</p>
                      <div className={cn("px-4 py-3 rounded-xl text-center font-bold border", getStreamColor(selectedStudent.preferredStream))}>
                        {selectedStudent.preferredStream}
                      </div>
                    </div>
                  )}

                  {selectedStudent.currentStream && (
                    <div className="bg-slate-50 p-4 rounded-2xl">
                      <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Current Stream</p>
                      <div className={cn("px-4 py-3 rounded-xl text-center font-black border", getStreamColor(selectedStudent.currentStream))}>
                        {selectedStudent.currentStream}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Stream Selection Actions */}
              {selectedStudent.status !== "approved" && (
                <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm p-8">
                  <h4 className="font-black text-slate-900 mb-4">Assign Stream</h4>
                  <div className="space-y-3 mb-6">
                    {streams.map(stream => {
                      const Icon = stream.icon;
                      return (
                        <button
                          key={stream.id}
                          onClick={() => handleApprove(selectedStudent.id, stream.id)}
                          className={cn(
                            "w-full p-4 rounded-2xl text-left border transition-all hover:shadow-lg",
                            stream.id === selectedStudent.preferredStream 
                              ? "border-indigo-300 bg-indigo-50" 
                              : "border-slate-200 hover:border-slate-300"
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", `bg-${stream.color}-100`)}>
                              <Icon size={20} className={`text-${stream.color}-600`} />
                            </div>
                            <div>
                              <p className={cn("font-black", `text-${stream.color}-700`)}>{stream.name}</p>
                              <p className="text-xs text-slate-500">{stream.description}</p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <button
                    onClick={() => handleReject(selectedStudent.id)}
                    className="w-full py-3 rounded-xl border border-red-200 text-red-600 font-bold hover:bg-red-50 transition-all"
                  >
                    Reject Selection
                  </button>
                </div>
              )}

              {/* Stream Subjects */}
              {(selectedStudent.currentStream || selectedStudent.preferredStream) && (
                <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm p-8">
                  <h4 className="font-black text-slate-900 mb-4 flex items-center gap-2">
                    <BookOpen size={18} className="text-indigo-600" />
                    Subjects
                  </h4>
                  <div className="space-y-2">
                    {getSubjectsByStream(selectedStudent.currentStream || selectedStudent.preferredStream).map(subject => (
                      <div key={subject} className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl">
                        <div className="w-2 h-2 rounded-full bg-indigo-400" />
                        <span className="text-sm font-medium text-slate-700">{subject}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm p-12 text-center">
              <School size={48} className="text-slate-300 mx-auto mb-4" />
              <p className="text-slate-400 font-medium">Select a student to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
