import React, { useState } from "react";
import {
  GraduationCap,
  User,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  FileText,
  Download,
  Eye,
  X,
  Save
} from "lucide-react";
import { cn } from "../lib/utils";

interface Graduate {
  id: string;
  name: string;
  gradeLevel: 12;
  section: string;
  stream: "Natural Science" | "Social Science" | "TVET";
  overallAverage: number;
  attendanceRate: number;
  conduct: "Excellent" | "Very Good" | "Good" | "Satisfactory" | "Needs Improvement";
  eligible: boolean;
  status: "pending" | "approved" | "graduated";
  graduationDate?: string;
}

const initialGraduates: Graduate[] = [
  {
    id: "1",
    name: "Abebe Mekonnen",
    gradeLevel: 12,
    section: "12A",
    stream: "Natural Science",
    overallAverage: 88.5,
    attendanceRate: 95,
    conduct: "Excellent",
    eligible: true,
    status: "approved",
    graduationDate: "2025-07-15"
  },
  {
    id: "2",
    name: "Helen Tesfaye",
    gradeLevel: 12,
    section: "12B",
    stream: "Social Science",
    overallAverage: 82.3,
    attendanceRate: 92,
    conduct: "Very Good",
    eligible: true,
    status: "pending"
  },
  {
    id: "3",
    name: "Solomon Haile",
    gradeLevel: 12,
    section: "12A",
    stream: "Natural Science",
    overallAverage: 58.5,
    attendanceRate: 78,
    conduct: "Satisfactory",
    eligible: false,
    status: "pending"
  },
  {
    id: "4",
    name: "Tigist Bekele",
    gradeLevel: 12,
    section: "12A",
    stream: "Natural Science",
    overallAverage: 91.2,
    attendanceRate: 98,
    conduct: "Excellent",
    eligible: true,
    status: "graduated",
    graduationDate: "2025-07-15"
  },
  {
    id: "5",
    name: "Daniel Tekle",
    gradeLevel: 12,
    section: "12B",
    stream: "TVET",
    overallAverage: 75.8,
    attendanceRate: 89,
    conduct: "Good",
    eligible: true,
    status: "pending"
  }
];

const streams = ["Natural Science", "Social Science", "TVET"];
const conductGrades = ["Excellent", "Very Good", "Good", "Satisfactory", "Needs Improvement"];

export default function StudentGraduation() {
  const [graduates, setGraduates] = useState<Graduate[]>(initialGraduates);
  const [viewingGraduate, setViewingGraduate] = useState<Graduate | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStream, setFilterStream] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredGraduates = graduates.filter(graduate => {
    const matchesSearch = graduate.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStream = filterStream === "all" || graduate.stream === filterStream;
    const matchesStatus = filterStatus === "all" || graduate.status === filterStatus;
    return matchesSearch && matchesStream && matchesStatus;
  });

  const getStatusBadge = (status: string, eligible: boolean) => {
    if (!eligible) {
      return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-red-100 text-red-700 flex items-center gap-1"><XCircle size={12} /> Not Eligible</span>;
    }
    switch(status) {
      case "graduated":
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-emerald-100 text-emerald-700 flex items-center gap-1"><GraduationCap size={12} /> Graduated</span>;
      case "approved":
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-blue-100 text-blue-700 flex items-center gap-1"><CheckCircle2 size={12} /> Approved</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-amber-100 text-amber-700 flex items-center gap-1"><CheckCircle2 size={12} /> Pending</span>;
    }
  };

  const getAverageColor = (score: number) => {
    if (score >= 80) return "text-emerald-600 bg-emerald-50";
    if (score >= 70) return "text-green-600 bg-green-50";
    if (score >= 60) return "text-amber-600 bg-amber-50";
    return "text-red-600 bg-red-50";
  };

  const totalEligible = graduates.filter(g => g.eligible).length;
  const totalGraduated = graduates.filter(g => g.status === "graduated").length;
  const totalPending = graduates.filter(g => g.status === "pending" && g.eligible).length;
  const totalNotEligible = graduates.filter(g => !g.eligible).length;

  const checkEligibility = (graduate: Graduate) => {
    return graduate.overallAverage >= 60 && graduate.attendanceRate >= 75 && graduate.conduct !== "Needs Improvement";
  };

  const approveGraduation = (id: string) => {
    setGraduates(graduates.map(g => 
      g.id === id && g.eligible ? { ...g, status: "approved" } : g
    ));
  };

  const markAsGraduated = (id: string) => {
    setGraduates(graduates.map(g => 
      g.id === id && g.status === "approved" ? { ...g, status: "graduated", graduationDate: new Date().toISOString().split('T')[0] } : g
    ));
  };

  const downloadCertificate = (graduate: Graduate) => {
    alert(`Downloading graduation certificate for ${graduate.name}...`);
  };

  const downloadTranscript = (graduate: Graduate) => {
    alert(`Downloading transcript for ${graduate.name}...`);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <GraduationCap className="text-indigo-600" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Student Graduation</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-2">Manage graduation eligibility, certificates, and transcripts</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-emerald-50 to-white p-6 rounded-[28px] border border-emerald-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <CheckCircle2 size={24} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-emerald-700">{totalEligible}</p>
              <p className="text-xs font-bold text-emerald-600">Eligible</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-[28px] border border-blue-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
              <GraduationCap size={24} className="text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-blue-700">{totalGraduated}</p>
              <p className="text-xs font-bold text-blue-600">Graduated</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-white p-6 rounded-[28px] border border-amber-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center">
              <CheckCircle2 size={24} className="text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-amber-700">{totalPending}</p>
              <p className="text-xs font-bold text-amber-600">Pending</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-white p-6 rounded-[28px] border border-red-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center">
              <XCircle size={24} className="text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-red-700">{totalNotEligible}</p>
              <p className="text-xs font-bold text-red-600">Not Eligible</p>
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
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="graduated">Graduated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Graduates List */}
      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-500">Student</th>
                  <th className="text-center px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-500">Stream</th>
                  <th className="text-center px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-500">Average</th>
                  <th className="text-center px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-500">Attendance</th>
                  <th className="text-center px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-500">Status</th>
                  <th className="text-right px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredGraduates.map((graduate) => (
                  <tr key={graduate.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                          <User size={14} className="text-indigo-600" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 text-sm">{graduate.name}</p>
                          <p className="text-[10px] text-slate-500">G12 • {graduate.section}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs">
                        {graduate.stream}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn("inline-flex items-center justify-center w-12 h-10 rounded-lg font-black text-sm", getAverageColor(graduate.overallAverage))}>
                        {graduate.overallAverage.toFixed(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn("inline-flex items-center justify-center w-12 h-10 rounded-lg font-black text-sm", 
                        graduate.attendanceRate >= 75 ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                      )}>
                        {graduate.attendanceRate}%
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {getStatusBadge(graduate.status, graduate.eligible)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button 
                          aria-label="View details"
                          onClick={() => setViewingGraduate(graduate)}
                          className="p-1.5 hover:bg-slate-100 rounded-md transition-colors text-slate-600 hover:text-indigo-600"
                        >
                          <Eye size={14} />
                        </button>
                        {graduate.eligible && graduate.status === "pending" && (
                          <button 
                            aria-label="Approve graduation"
                            onClick={() => approveGraduation(graduate.id)}
                            className="p-1.5 hover:bg-blue-50 rounded-md transition-colors text-slate-600 hover:text-blue-600"
                          >
                            <CheckCircle2 size={14} />
                          </button>
                        )}
                        {graduate.eligible && graduate.status === "approved" && (
                          <button 
                            aria-label="Mark as graduated"
                            onClick={() => markAsGraduated(graduate.id)}
                            className="p-1.5 hover:bg-emerald-50 rounded-md transition-colors text-slate-600 hover:text-emerald-600"
                          >
                            <GraduationCap size={14} />
                          </button>
                        )}
                        {graduate.status === "graduated" && (
                          <>
                            <button 
                              aria-label="Download certificate"
                              onClick={() => downloadCertificate(graduate)}
                              className="p-1.5 hover:bg-blue-50 rounded-md transition-colors text-slate-600 hover:text-blue-600"
                            >
                              <FileText size={14} />
                            </button>
                            <button 
                              aria-label="Download transcript"
                              onClick={() => downloadTranscript(graduate)}
                              className="p-1.5 hover:bg-purple-50 rounded-md transition-colors text-slate-600 hover:text-purple-600"
                            >
                              <Download size={14} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredGraduates.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-slate-400">
                      No students found matching your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* View Graduate Details Modal */}
      {viewingGraduate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-2xl shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Graduation Details</h3>
                <p className="text-sm text-slate-500 mt-1">{viewingGraduate.name}</p>
              </div>
              <button 
                aria-label="Close details"
                onClick={() => setViewingGraduate(null)} 
                className="p-2 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Grade & Section</p>
                  <p className="text-lg font-black text-slate-800">Grade 12 • {viewingGraduate.section}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Stream</p>
                  <p className="text-lg font-black text-slate-800">{viewingGraduate.stream}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl text-center">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Overall Average</p>
                  <p className={cn("text-2xl font-black", getAverageColor(viewingGraduate.overallAverage))}>{viewingGraduate.overallAverage.toFixed(1)}%</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl text-center">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Attendance</p>
                  <p className={cn("text-2xl font-black", 
                    viewingGraduate.attendanceRate >= 75 ? "text-emerald-700" : "text-amber-700"
                  )}>{viewingGraduate.attendanceRate}%</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl text-center">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Conduct</p>
                  <p className="text-2xl font-black text-indigo-700">{viewingGraduate.conduct}</p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Eligibility Status</p>
                <div className="flex items-center gap-3">
                  {viewingGraduate.eligible ? (
                    <CheckCircle2 size={24} className="text-emerald-500" />
                  ) : (
                    <XCircle size={24} className="text-red-500" />
                  )}
                  <span className="font-black text-lg">{viewingGraduate.eligible ? "Eligible for Graduation" : "Not Eligible"}</span>
                </div>
                {!viewingGraduate.eligible && (
                  <p className="text-sm text-red-600 mt-2">
                    Requirements: Average ≥ 60%, Attendance ≥ 75%, Good Conduct
                  </p>
                )}
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Graduation Status</p>
                <div className="flex items-center gap-3">
                  {getStatusBadge(viewingGraduate.status, viewingGraduate.eligible)}
                  {viewingGraduate.graduationDate && (
                    <span className="text-sm text-slate-600">• {viewingGraduate.graduationDate}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-slate-100 flex gap-4 justify-end">
              <button
                onClick={() => setViewingGraduate(null)}
                className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all"
              >
                Close
              </button>
              {viewingGraduate.status === "graduated" && (
                <>
                  <button
                    onClick={() => downloadCertificate(viewingGraduate)}
                    className="px-6 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all flex items-center gap-2"
                  >
                    <FileText size={18} />
                    Certificate
                  </button>
                  <button
                    onClick={() => downloadTranscript(viewingGraduate)}
                    className="px-6 py-3 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-700 transition-all flex items-center gap-2"
                  >
                    <Download size={18} />
                    Transcript
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
