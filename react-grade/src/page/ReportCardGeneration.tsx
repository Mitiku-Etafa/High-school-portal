import React, { useState } from "react";
import {
  FileText,
  Printer,
  Download,
  Search,
  Filter,
  Calendar,
  User,
  BookOpen,
  CheckCircle2,
  XCircle,
  Save,
  X,
  Edit,
  Eye
} from "lucide-react";
import { cn } from "../lib/utils";

interface ReportCard {
  id: string;
  studentName: string;
  gradeLevel: 9 | 10 | 11 | 12;
  section: string;
  academicYear: string;
  semester: "1st Semester" | "2nd Semester";
  principalSignature: boolean;
  advisorComment: string;
  conductGrade: "Excellent" | "Very Good" | "Good" | "Satisfactory" | "Needs Improvement";
  status: "draft" | "ready" | "printed";
  subjects: {
    name: string;
    score: number;
    outOf: number;
    grade: string;
  }[];
  overallAverage: number;
}

const initialReportCards: ReportCard[] = [
  {
    id: "1",
    studentName: "Abebe Mekonnen",
    gradeLevel: 10,
    section: "10A",
    academicYear: "2024-2025",
    semester: "1st Semester",
    principalSignature: false,
    advisorComment: "Abebe is a diligent student who consistently performs well. Keep up the good work!",
    conductGrade: "Excellent",
    status: "ready",
    subjects: [
      { name: "Mathematics", score: 88, outOf: 100, grade: "A" },
      { name: "English", score: 85, outOf: 100, grade: "A" },
      { name: "Physics", score: 82, outOf: 100, grade: "B+" },
      { name: "Chemistry", score: 78, outOf: 100, grade: "B" },
      { name: "Biology", score: 86, outOf: 100, grade: "A" },
      { name: "Civics", score: 90, outOf: 100, grade: "A+" }
    ],
    overallAverage: 84.8
  },
  {
    id: "2",
    studentName: "Helen Tesfaye",
    gradeLevel: 11,
    section: "11B",
    academicYear: "2024-2025",
    semester: "1st Semester",
    principalSignature: true,
    advisorComment: "Helen shows great potential in Social Sciences. Her analytical skills are impressive.",
    conductGrade: "Very Good",
    status: "printed",
    subjects: [
      { name: "History", score: 92, outOf: 100, grade: "A+" },
      { name: "Geography", score: 89, outOf: 100, grade: "A" },
      { name: "Economics", score: 85, outOf: 100, grade: "A" },
      { name: "Mathematics", score: 76, outOf: 100, grade: "B" },
      { name: "English", score: 88, outOf: 100, grade: "A" },
      { name: "Civics", score: 91, outOf: 100, grade: "A+" }
    ],
    overallAverage: 86.8
  }
];

const academicYears = ["2024-2025", "2023-2024", "2022-2023"];
const semesters = ["1st Semester", "2nd Semester"];
const conductGrades = ["Excellent", "Very Good", "Good", "Satisfactory", "Needs Improvement"];

export default function ReportCardGeneration() {
  const [reportCards, setReportCards] = useState<ReportCard[]>(initialReportCards);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingReport, setViewingReport] = useState<ReportCard | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGrade, setFilterGrade] = useState<number | "all">("all");
  const [filterYear, setFilterYear] = useState<string>("all");
  const [filterSemester, setFilterSemester] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<"draft" | "ready" | "printed" | "all">("all");

  const filteredReports = reportCards.filter(report => {
    const matchesSearch = report.studentName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = filterGrade === "all" || report.gradeLevel === filterGrade;
    const matchesYear = filterYear === "all" || report.academicYear === filterYear;
    const matchesSemester = filterSemester === "all" || report.semester === filterSemester;
    const matchesStatus = filterStatus === "all" || report.status === filterStatus;
    
    return matchesSearch && matchesGrade && matchesYear && matchesSemester && matchesStatus;
  });

  const getGradeColor = (score: number) => {
    if (score >= 90) return "text-emerald-600 bg-emerald-50";
    if (score >= 80) return "text-green-600 bg-green-50";
    if (score >= 70) return "text-amber-600 bg-amber-50";
    if (score >= 60) return "text-orange-600 bg-orange-50";
    return "text-red-600 bg-red-50";
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "printed": return <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wide bg-indigo-100 text-indigo-700 flex items-center gap-1"><CheckCircle2 size={12} /> Printed</span>;
      case "ready": return <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wide bg-emerald-100 text-emerald-700 flex items-center gap-1"><CheckCircle2 size={12} /> Ready</span>;
      default: return <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wide bg-amber-100 text-amber-700 flex items-center gap-1"><XCircle size={12} /> Draft</span>;
    }
  };

  const handlePrint = (report: ReportCard) => {
    alert(`Printing report card for ${report.studentName}...`);
    setReportCards(reportCards.map(r => r.id === report.id ? { ...r, status: "printed" } : r));
  };

  const handleDownload = (report: ReportCard) => {
    alert(`Downloading PDF report card for ${report.studentName}...`);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <FileText className="text-indigo-600" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Report Card Generation</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-2">Generate official student report cards</p>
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
              <Calendar size={14} className="text-slate-500" />
              <select
                aria-label="Filter by academic year"
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Years</option>
                {academicYears.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl">
              <select
                aria-label="Filter by semester"
                value={filterSemester}
                onChange={(e) => setFilterSemester(e.target.value)}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Semesters</option>
                {semesters.map(s => <option key={s} value={s}>{s}</option>)}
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
                <option value="draft">Draft</option>
                <option value="ready">Ready</option>
                <option value="printed">Printed</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Student</th>
                <th className="text-left px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Academic Year</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Average</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Conduct</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Status</th>
                <th className="text-right px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredReports.map((report) => (
                <tr key={report.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                        <User size={18} className="text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{report.studentName}</p>
                        <p className="text-xs text-slate-500">Grade {report.gradeLevel} • {report.section}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="space-y-1">
                      <p className="font-medium text-slate-700">{report.academicYear}</p>
                      <p className="text-xs text-slate-500">{report.semester}</p>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className={cn("inline-flex items-center justify-center w-16 h-16 rounded-2xl font-black text-lg", getGradeColor(report.overallAverage))}>
                      {report.overallAverage.toFixed(1)}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700">
                      {report.conductGrade}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    {getStatusBadge(report.status)}
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        aria-label="View report card"
                        onClick={() => setViewingReport(report)}
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600 hover:text-indigo-600"
                      >
                        <Eye size={18} />
                      </button>
                      {report.status !== "printed" && (
                        <button 
                          aria-label="Print report card"
                          onClick={() => handlePrint(report)}
                          className="p-2 hover:bg-emerald-50 rounded-lg transition-colors text-slate-600 hover:text-emerald-600"
                        >
                          <Printer size={18} />
                        </button>
                      )}
                      <button 
                        aria-label="Download report card"
                        onClick={() => handleDownload(report)}
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors text-slate-600 hover:text-blue-600"
                      >
                        <Download size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredReports.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-8 py-16 text-center text-slate-400">
                    No report cards found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Report Modal */}
      {viewingReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-4xl shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Report Card Preview</h3>
                <p className="text-sm text-slate-500 mt-1">{viewingReport.studentName} • {viewingReport.academicYear}</p>
              </div>
              <button 
                aria-label="Close report preview"
                onClick={() => setViewingReport(null)} 
                className="p-2 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="p-8 overflow-y-auto max-h-[70vh]">
              {/* Report Card Preview */}
              <div className="bg-white border-2 border-slate-300 rounded-lg p-8 shadow-inner">
                {/* Letterhead */}
                <div className="text-center mb-8 pb-6 border-b-2 border-slate-300">
                  <h1 className="text-2xl font-black text-slate-800">HIGH SCHOOL NAME</h1>
                  <p className="text-sm text-slate-600">Addis Ababa, Ethiopia</p>
                  <p className="text-sm text-slate-600">Phone: +251 11 123 4567</p>
                </div>

                {/* Student Info */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div>
                    <p className="text-sm text-slate-600">Student Name:</p>
                    <p className="font-bold text-slate-800">{viewingReport.studentName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Grade & Section:</p>
                    <p className="font-bold text-slate-800">Grade {viewingReport.gradeLevel} • {viewingReport.section}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Academic Year:</p>
                    <p className="font-bold text-slate-800">{viewingReport.academicYear}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Semester:</p>
                    <p className="font-bold text-slate-800">{viewingReport.semester}</p>
                  </div>
                </div>

                {/* Subjects Table */}
                <table className="w-full border-collapse border border-slate-300 mb-8">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="border border-slate-300 px-4 py-3 text-left">Subject</th>
                      <th className="border border-slate-300 px-4 py-3 text-center">Score</th>
                      <th className="border border-slate-300 px-4 py-3 text-center">Out Of</th>
                      <th className="border border-slate-300 px-4 py-3 text-center">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {viewingReport.subjects.map((subject, i) => (
                      <tr key={i}>
                        <td className="border border-slate-300 px-4 py-2 font-medium">{subject.name}</td>
                        <td className="border border-slate-300 px-4 py-2 text-center font-bold">{subject.score}</td>
                        <td className="border border-slate-300 px-4 py-2 text-center">{subject.outOf}</td>
                        <td className={cn("border border-slate-300 px-4 py-2 text-center font-black", getGradeColor(subject.score))}>{subject.grade}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-slate-50 font-bold">
                      <td className="border border-slate-300 px-4 py-3 text-right" colSpan={3}>Overall Average:</td>
                      <td className={cn("border border-slate-300 px-4 py-3 text-center text-lg", getGradeColor(viewingReport.overallAverage))}>{viewingReport.overallAverage.toFixed(1)}</td>
                    </tr>
                  </tfoot>
                </table>

                {/* Conduct Grade */}
                <div className="mb-8">
                  <p className="text-sm text-slate-600 mb-1">Conduct/Behavior Grade:</p>
                  <p className="text-xl font-black text-indigo-700">{viewingReport.conductGrade}</p>
                </div>

                {/* Advisor Comment */}
                <div className="mb-8">
                  <p className="text-sm text-slate-600 mb-2">Advisor's Comment:</p>
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 min-h-[100px]">
                    <p className="text-slate-700 italic">{viewingReport.advisorComment}</p>
                  </div>
                </div>

                {/* Signatures */}
                <div className="grid grid-cols-3 gap-8 pt-8 border-t-2 border-slate-300">
                  <div className="text-center">
                    <div className="border-b-2 border-slate-800 mb-2 h-12" />
                    <p className="text-sm font-medium">Class Advisor</p>
                  </div>
                  <div className="text-center">
                    <div className={cn("border-b-2 mb-2 h-12", viewingReport.principalSignature ? "border-slate-800" : "border-dashed border-slate-400")} />
                    <p className="text-sm font-medium">Principal</p>
                  </div>
                  <div className="text-center">
                    <div className="border-b-2 border-slate-800 mb-2 h-12" />
                    <p className="text-sm font-medium">Date</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-slate-100 flex gap-4 justify-end">
              <button
                onClick={() => setViewingReport(null)}
                className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handlePrint(viewingReport);
                  setViewingReport(null);
                }}
                className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-all flex items-center gap-2"
              >
                <Printer size={18} />
                Print Report
              </button>
              <button
                onClick={() => {
                  handleDownload(viewingReport);
                  setViewingReport(null);
                }}
                className="px-6 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all flex items-center gap-2"
              >
                <Download size={18} />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
