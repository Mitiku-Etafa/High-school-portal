import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  User,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Plus,
  Search,
  Filter,
  Calendar,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Eye,
  X,
  FileText,
  ArrowLeft
} from "lucide-react";
import { cn } from "../lib/utils";

interface ConductRecord {
  id: string;
  studentName: string;
  gradeLevel: 9 | 10 | 11 | 12;
  section: string;
  date: string;
  type: "merit" | "demerit" | "counseling";
  category: string;
  description: string;
  points: number;
  recordedBy: string;
  status: "pending" | "resolved";
}

const initialRecords: ConductRecord[] = [
  {
    id: "1",
    studentName: "Abebe Mekonnen",
    gradeLevel: 10,
    section: "10A",
    date: "2025-05-15",
    type: "merit",
    category: "Class Participation",
    description: "Excellent participation in class discussion",
    points: 5,
    recordedBy: "Mr. Tesfaye",
    status: "resolved"
  },
  {
    id: "2",
    studentName: "Helen Tesfaye",
    gradeLevel: 11,
    section: "11B",
    date: "2025-05-14",
    type: "demerit",
    category: "Tardiness",
    description: "Late to class by 30 minutes",
    points: -3,
    recordedBy: "Ms. Almaz",
    status: "resolved"
  },
  {
    id: "3",
    studentName: "Solomon Haile",
    gradeLevel: 9,
    section: "9A",
    date: "2025-05-13",
    type: "counseling",
    category: "Academic Support",
    description: "Counseling session for math improvement",
    points: 0,
    recordedBy: "Counselor Daniel",
    status: "pending"
  }
];

const conductGrades = ["Excellent", "Very Good", "Good", "Satisfactory", "Needs Improvement"];
const categories = ["Class Participation", "Tardiness", "Behavior", "Honesty", "Leadership", "Academic Support", "Other"];

export default function ConductDiscipline() {
  const [records, setRecords] = useState<ConductRecord[]>(initialRecords);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewingRecord, setViewingRecord] = useState<ConductRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGrade, setFilterGrade] = useState<number | "all">("all");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.studentName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = filterGrade === "all" || record.gradeLevel === filterGrade;
    const matchesType = filterType === "all" || record.type === filterType;
    const matchesStatus = filterStatus === "all" || record.status === filterStatus;
    return matchesSearch && matchesGrade && matchesType && matchesStatus;
  });

  const getTypeIcon = (type: string) => {
    switch(type) {
      case "merit": return <ThumbsUp className="text-emerald-500" size={18} />;
      case "demerit": return <ThumbsDown className="text-red-500" size={18} />;
      default: return <MessageSquare className="text-blue-500" size={18} />;
    }
  };

  const getTypeBadge = (type: string) => {
    switch(type) {
      case "merit":
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-emerald-100 text-emerald-700 flex items-center gap-1"><ThumbsUp size={12} /> Merit</span>;
      case "demerit":
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-red-100 text-red-700 flex items-center gap-1"><ThumbsDown size={12} /> Demerit</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-blue-100 text-blue-700 flex items-center gap-1"><MessageSquare size={12} /> Counseling</span>;
    }
  };

  const getStatusBadge = (status: string) => {
    if (status === "resolved") {
      return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-emerald-100 text-emerald-700 flex items-center gap-1"><CheckCircle2 size={12} /> Resolved</span>;
    }
    return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-amber-100 text-amber-700 flex items-center gap-1"><AlertTriangle size={12} /> Pending</span>;
  };

  const getPointsColor = (points: number) => {
    if (points > 0) return "text-emerald-600";
    if (points < 0) return "text-red-600";
    return "text-slate-500";
  };

  const totalMerits = records.filter(r => r.type === "merit").length;
  const totalDemerits = records.filter(r => r.type === "demerit").length;
  const pendingCounseling = records.filter(r => r.type === "counseling" && r.status === "pending").length;

  return (
    <div className="space-y-6">
      {/* Back to Hub Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
        <Link to="/dashboard/admin/students" className="hover:text-blue-600 transition-colors inline-flex items-center gap-1.5">
          <ArrowLeft size={14} />
          <span>Back to Students Hub</span>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <AlertTriangle className="text-blue-600" />
            <span>Conduct & Discipline</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Track student behavior, merits, demerits, and counseling</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-md shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all"
        >
          <Plus size={18} />
          Add Record
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-emerald-50 to-white p-6 rounded-[28px] border border-emerald-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <ThumbsUp size={24} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-3xl font-black text-emerald-700">{totalMerits}</p>
              <p className="text-sm font-bold text-emerald-600">Total Merits</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-white p-6 rounded-[28px] border border-red-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center">
              <ThumbsDown size={24} className="text-red-600" />
            </div>
            <div>
              <p className="text-3xl font-black text-red-700">{totalDemerits}</p>
              <p className="text-sm font-bold text-red-600">Total Demerits</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-white p-6 rounded-[28px] border border-amber-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center">
              <AlertTriangle size={24} className="text-amber-600" />
            </div>
            <div>
              <p className="text-3xl font-black text-amber-700">{pendingCounseling}</p>
              <p className="text-sm font-bold text-amber-600">Pending Counseling</p>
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
                aria-label="Filter by record type"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Types</option>
                <option value="merit">Merits</option>
                <option value="demerit">Demerits</option>
                <option value="counseling">Counseling</option>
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
                <option value="resolved">Resolved</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Records List */}
      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Student</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Date</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Type</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Points</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Status</th>
                <th className="text-right px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                        <User size={18} className="text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{record.studentName}</p>
                        <p className="text-xs text-slate-500">Grade {record.gradeLevel} • {record.section}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <div className="inline-flex items-center gap-2 text-slate-700">
                      <Calendar size={14} className="text-slate-400" />
                      <span className="font-medium">{record.date}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    {getTypeBadge(record.type)}
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className={cn("inline-flex items-center justify-center w-12 h-12 rounded-2xl font-black text-lg", record.points > 0 ? "bg-emerald-50" : record.points < 0 ? "bg-red-50" : "bg-slate-50", getPointsColor(record.points))}>
                      {record.points > 0 ? "+" : ""}{record.points}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    {getStatusBadge(record.status)}
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        aria-label="View record details"
                        onClick={() => setViewingRecord(record)}
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600 hover:text-indigo-600"
                      >
                        <Eye size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-8 py-16 text-center text-slate-400">
                    No records found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Record Modal */}
      {viewingRecord && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-2xl shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Conduct Record Details</h3>
                <p className="text-sm text-slate-500 mt-1">{viewingRecord.studentName}</p>
              </div>
              <button 
                aria-label="Close record details"
                onClick={() => setViewingRecord(null)} 
                className="p-2 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Grade & Section</p>
                  <p className="text-lg font-black text-slate-800">Grade {viewingRecord.gradeLevel} • {viewingRecord.section}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Date</p>
                  <p className="text-lg font-black text-slate-800">{viewingRecord.date}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Type</p>
                  <div className="mt-2">{getTypeBadge(viewingRecord.type)}</div>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Category</p>
                  <p className="text-lg font-black text-slate-800">{viewingRecord.category}</p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-1">Description</p>
                <p className="text-slate-700 mt-2">{viewingRecord.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Points</p>
                  <p className={cn("text-2xl font-black", getPointsColor(viewingRecord.points))}>{viewingRecord.points > 0 ? "+" : ""}{viewingRecord.points}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Recorded By</p>
                  <p className="text-lg font-black text-slate-800">{viewingRecord.recordedBy}</p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-1">Status</p>
                <div className="mt-2">{getStatusBadge(viewingRecord.status)}</div>
              </div>
            </div>

            <div className="p-8 border-t border-slate-100 flex gap-4 justify-end">
              <button
                onClick={() => setViewingRecord(null)}
                className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all"
              >
                Close
              </button>
              {viewingRecord.status === "pending" && (
                <button
                  onClick={() => {
                    setRecords(records.map(r => r.id === viewingRecord.id ? { ...r, status: "resolved" } : r));
                    setViewingRecord(null);
                  }}
                  className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-all flex items-center gap-2"
                >
                  <CheckCircle2 size={18} />
                  Mark as Resolved
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
