import React, { useState } from "react";
import {
  GraduationCap,
  User,
  ArrowUp,
  ArrowDown,
  Search,
  Filter,
  Calendar,
  CheckCircle2,
  XCircle,
  Save,
  X,
  FileText,
  Settings
} from "lucide-react";
import { cn } from "../lib/utils";

interface Student {
  id: string;
  name: string;
  currentGrade: 9 | 10 | 11 | 12;
  section: string;
  averageScore: number;
  promotionStatus: "eligible" | "needs-review" | "ineligible" | "promoted" | "retained";
  academicYear: string;
  attendanceRate: number;
  conduct: "Excellent" | "Very Good" | "Good" | "Satisfactory" | "Needs Improvement";
}

const initialStudents: Student[] = [
  {
    id: "1",
    name: "Abebe Mekonnen",
    currentGrade: 10,
    section: "10A",
    averageScore: 88.5,
    promotionStatus: "eligible",
    academicYear: "2024-2025",
    attendanceRate: 95,
    conduct: "Excellent"
  },
  {
    id: "2",
    name: "Helen Tesfaye",
    currentGrade: 11,
    section: "11B",
    averageScore: 82.3,
    promotionStatus: "eligible",
    academicYear: "2024-2025",
    attendanceRate: 92,
    conduct: "Very Good"
  },
  {
    id: "3",
    name: "Solomon Haile",
    currentGrade: 9,
    section: "9A",
    averageScore: 58.5,
    promotionStatus: "needs-review",
    academicYear: "2024-2025",
    attendanceRate: 78,
    conduct: "Satisfactory"
  },
  {
    id: "4",
    name: "Tigist Bekele",
    currentGrade: 12,
    section: "12A",
    averageScore: 91.2,
    promotionStatus: "promoted",
    academicYear: "2024-2025",
    attendanceRate: 98,
    conduct: "Excellent"
  },
  {
    id: "5",
    name: "Daniel Tekle",
    currentGrade: 10,
    section: "10B",
    averageScore: 45.8,
    promotionStatus: "ineligible",
    academicYear: "2024-2025",
    attendanceRate: 65,
    conduct: "Needs Improvement"
  }
];

const academicYears = ["2024-2025", "2023-2024", "2022-2023"];
const promotionStatuses = [
  { id: "eligible", label: "Eligible for Promotion", color: "text-emerald-600 bg-emerald-50 border-emerald-200", icon: CheckCircle2 },
  { id: "needs-review", label: "Needs Review", color: "text-amber-600 bg-amber-50 border-amber-200", icon: Settings },
  { id: "ineligible", label: "Ineligible (Repeat)", color: "text-red-600 bg-red-50 border-red-200", icon: XCircle },
  { id: "promoted", label: "Already Promoted", color: "text-indigo-600 bg-indigo-50 border-indigo-200", icon: ArrowUp },
  { id: "retained", label: "Retained", color: "text-slate-600 bg-slate-50 border-slate-200", icon: ArrowDown }
];

export default function StudentPromotion() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [isSettingsModal, setIsSettingsModal] = useState(false);
  const [isPromotionModal, setIsPromotionModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGrade, setFilterGrade] = useState<number | "all">("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [minAverage, setMinAverage] = useState(60);
  const [minAttendance, setMinAttendance] = useState(75);

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = filterGrade === "all" || student.currentGrade === filterGrade;
    const matchesStatus = filterStatus === "all" || student.promotionStatus === filterStatus;
    return matchesSearch && matchesGrade && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const statusConfig = promotionStatuses.find(s => s.id === status);
    if (!statusConfig) return null;
    const Icon = statusConfig.icon;
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide flex items-center gap-1 ${statusConfig.color}`}>
        <Icon size={12} />
        {statusConfig.label}
      </span>
    );
  };

  const getAverageColor = (score: number) => {
    if (score >= minAverage) return "text-emerald-600 bg-emerald-50";
    if (score >= 50) return "text-amber-600 bg-amber-50";
    return "text-red-600 bg-red-50";
  };

  const handlePromote = (student: Student) => {
    setSelectedStudent(student);
    setIsPromotionModal(true);
  };

  const confirmPromotion = (action: "promote" | "retain") => {
    if (!selectedStudent) return;
    
    setStudents(students.map(s => {
      if (s.id === selectedStudent.id) {
        if (action === "promote") {
          return {
            ...s,
            promotionStatus: "promoted",
            currentGrade: s.currentGrade < 12 ? (s.currentGrade + 1) as any : 12
          };
        } else {
          return { ...s, promotionStatus: "retained" };
        }
      }
      return s;
    }));
    
    setIsPromotionModal(false);
    setSelectedStudent(null);
  };

  const eligibleCount = students.filter(s => s.promotionStatus === "eligible" || s.promotionStatus === "promoted").length;
  const needsReviewCount = students.filter(s => s.promotionStatus === "needs-review").length;
  const ineligibleCount = students.filter(s => s.promotionStatus === "ineligible" || s.promotionStatus === "retained").length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <GraduationCap className="text-indigo-600" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Student Promotion & Demotion</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-2">Manage student grade level advancement</p>
        </div>
        <button 
          onClick={() => setIsSettingsModal(true)}
          className="bg-slate-100 text-slate-700 px-6 py-3 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 hover:bg-slate-200 transition-all"
        >
          <Settings size={18} /> Promotion Criteria
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-emerald-50 to-white p-6 rounded-[28px] border border-emerald-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <ArrowUp size={24} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-3xl font-black text-emerald-700">{eligibleCount}</p>
              <p className="text-sm font-bold text-emerald-600">Eligible/Promoted</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-white p-6 rounded-[28px] border border-amber-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center">
              <Settings size={24} className="text-amber-600" />
            </div>
            <div>
              <p className="text-3xl font-black text-amber-700">{needsReviewCount}</p>
              <p className="text-sm font-bold text-amber-600">Needs Review</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-white p-6 rounded-[28px] border border-red-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center">
              <ArrowDown size={24} className="text-red-600" />
            </div>
            <div>
              <p className="text-3xl font-black text-red-700">{ineligibleCount}</p>
              <p className="text-sm font-bold text-red-600">Ineligible/Retained</p>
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
                aria-label="Filter by current grade"
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value === "all" ? "all" : parseInt(e.target.value))}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Grades</option>
                {[9, 10, 11, 12].map(g => <option key={g} value={g}>{g === 12 ? "Grade 12 (Graduating)" : `Grade ${g}`}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl">
              <select
                aria-label="Filter by promotion status"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Status</option>
                {promotionStatuses.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Students List */}
      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Student</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Grade</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Average</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Attendance</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Status</th>
                <th className="text-right px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                        <User size={18} className="text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{student.name}</p>
                        <p className="text-xs text-slate-500">{student.section}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 font-black text-lg">
                      {student.currentGrade}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className={cn("inline-flex items-center justify-center w-16 h-16 rounded-2xl font-black text-lg", getAverageColor(student.averageScore))}>
                      {student.averageScore.toFixed(1)}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className={cn("inline-flex items-center justify-center w-16 h-16 rounded-2xl font-black text-lg", 
                      student.attendanceRate >= minAttendance ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                    )}>
                      {student.attendanceRate}%
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    {getStatusBadge(student.promotionStatus)}
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {(student.promotionStatus === "eligible" || student.promotionStatus === "needs-review") && student.currentGrade < 12 && (
                        <button 
                          aria-label="Promote student"
                          onClick={() => handlePromote(student)}
                          className="p-2 hover:bg-emerald-50 rounded-lg transition-colors text-slate-600 hover:text-emerald-600"
                        >
                          <ArrowUp size={18} />
                        </button>
                      )}
                      {student.promotionStatus === "ineligible" && student.currentGrade < 12 && (
                        <button 
                          aria-label="Retain student"
                          onClick={() => {
                            setSelectedStudent(student);
                            setIsPromotionModal(true);
                          }}
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors text-slate-600 hover:text-red-600"
                        >
                          <ArrowDown size={18} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-8 py-16 text-center text-slate-400">
                    No students found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Promotion Criteria Settings Modal */}
      {isSettingsModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Promotion Criteria</h3>
                <p className="text-sm text-slate-500 mt-1">Set minimum requirements for promotion</p>
              </div>
              <button 
                aria-label="Close promotion criteria settings"
                onClick={() => setIsSettingsModal(false)} 
                className="p-2 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3">
                  Minimum Average Score (%)
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={minAverage}
                    onChange={(e) => setMinAverage(parseInt(e.target.value))}
                    className="flex-1"
                    aria-label="Minimum average score slider"
                  />
                  <span className="w-16 text-center font-black text-2xl text-indigo-600 bg-indigo-50 rounded-xl py-2">
                    {minAverage}%
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3">
                  Minimum Attendance Rate (%)
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={minAttendance}
                    onChange={(e) => setMinAttendance(parseInt(e.target.value))}
                    className="flex-1"
                    aria-label="Minimum attendance rate slider"
                  />
                  <span className="w-16 text-center font-black text-2xl text-emerald-600 bg-emerald-50 rounded-xl py-2">
                    {minAttendance}%
                  </span>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl space-y-2">
                <p className="text-sm font-bold text-slate-700">Current Criteria:</p>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-500" />
                    Average ≥ {minAverage}%
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-500" />
                    Attendance ≥ {minAttendance}%
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-500" />
                    Good conduct & behavior
                  </li>
                </ul>
              </div>
            </div>

            <div className="p-8 border-t border-slate-100 flex gap-4">
              <button
                onClick={() => setIsSettingsModal(false)}
                className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsSettingsModal(false)}
                className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-black hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
              >
                <Save size={18} />
                Save Criteria
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Promotion Confirmation Modal */}
      {isPromotionModal && selectedStudent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 text-center">
              <div className="w-20 h-20 bg-indigo-100 rounded-3xl flex items-center justify-center mx-auto mb-4">
                <User size={40} className="text-indigo-600" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">{selectedStudent.name}</h3>
              <p className="text-slate-500 mt-1">Grade {selectedStudent.currentGrade} • {selectedStudent.section}</p>
            </div>

            <div className="p-8 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl text-center">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Average</p>
                  <p className={cn("text-2xl font-black", getAverageColor(selectedStudent.averageScore))}>
                    {selectedStudent.averageScore.toFixed(1)}%
                  </p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl text-center">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Attendance</p>
                  <p className={cn("text-2xl font-black", 
                    selectedStudent.attendanceRate >= minAttendance ? "text-emerald-600" : "text-amber-600"
                  )}>
                    {selectedStudent.attendanceRate}%
                  </p>
                </div>
              </div>

              <p className="text-center text-slate-600 text-sm">
                What would you like to do with this student?
              </p>
            </div>

            <div className="p-8 border-t border-slate-100 flex gap-4">
              <button
                onClick={() => {
                  setIsPromotionModal(false);
                  setSelectedStudent(null);
                }}
                className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              {selectedStudent.currentGrade < 12 && (
                <button
                  onClick={() => confirmPromotion("retain")}
                  className="flex-1 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 font-bold hover:bg-red-100 transition-all flex items-center justify-center gap-2"
                >
                  <ArrowDown size={18} />
                  Retain
                </button>
              )}
              {selectedStudent.currentGrade < 12 && (
                <button
                  onClick={() => confirmPromotion("promote")}
                  className="flex-1 py-3 rounded-xl bg-emerald-600 text-white font-black hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                >
                  <ArrowUp size={18} />
                  Promote
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
