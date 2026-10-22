import React, { useState, useEffect } from "react";
import { Plus, Search, Filter, Send, CheckCircle2, X, FileText, Trash2, Award, Upload, ChevronRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface Student {
  userId: string;
  email: string;
  displayName?: string;
  studentId: string;
  classLevel?: string;
  academicYear?: string;
  semester?: string;
  year?: string;
}

interface ResultReport {
  id?: number;
  teacherId: string;
  studentId: string;
  academicYear: string;
  semester: string;
  subjectName: string;
  subjectCode?: string;
  score: number;
  outOf: number;
  remarks?: string;
  status: "pending" | "approved" | "rejected";
  createdAt?: string;
}

interface ResultEntryItem {
  studentId: string;
  name: string;
  id: string;
  score: string;
  outOf: string;
}

const ACADEMIC_YEARS = ["2023-2024", "2024-2025", "2025-2026", "2026-2027"];
const QUARTERS = ["Quarter 1", "Quarter 2", "Quarter 3", "Quarter 4"];

export default function TeacherGradeReport() {
  const { user } = useAuth();
  const teacherId = user?.id || "teacher-1";

  const [activeSection, setActiveSection] = useState<"grade-entry" | "grade-reports">("grade-entry");
  const [students, setStudents] = useState<Student[]>([]);
  const [reports, setReports] = useState<ResultReport[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterYear, setFilterYear] = useState("");
  const [filterSemester, setFilterSemester] = useState("");
  const [filterClassLevel, setFilterClassLevel] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [formData, setFormData] = useState({
    academicYear: ACADEMIC_YEARS[0],
    semester: QUARTERS[0],
    subjectName: "",
    subjectCode: "",
    score: 0,
    outOf: 100,
    remarks: "",
  });
  const [resultEntries, setResultEntries] = useState<ResultEntryItem[]>([
    { studentId: "1", name: "Jonathan Smith", id: "2023-9941", score: "92", outOf: "100" },
    { studentId: "2", name: "Sarah Connor", id: "2023-9942", score: "85", outOf: "100" },
    { studentId: "3", name: "Michael Scott", id: "2023-9943", score: "45", outOf: "100" },
    { studentId: "4", name: "Pam Beesly", id: "2023-9944", score: "78", outOf: "100" },
  ]);

  useEffect(() => {
    if (user?.id) {
      fetchStudents();
      fetchReports();
    }
  }, [user]);

  const fetchStudents = async () => {
    try {
      const response = await fetch("/api/students");
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error("Failed to fetch students:", error);
    }
  };

  const fetchReports = async () => {
    try {
      const response = await fetch(`/api/grade-reports/teacher/${teacherId}`);
      const data = await response.json();
      setReports(data);
    } catch (error) {
      console.error("Failed to fetch reports:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.displayName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesYear = !filterYear || student.academicYear === filterYear;
    const matchesSemester = !filterSemester || student.semester === filterSemester;
    const matchesClassLevel = !filterClassLevel || student.classLevel === filterClassLevel;
    return matchesSearch && matchesYear && matchesSemester && matchesClassLevel;
  });

  const getUniqueClassLevels = () => {
    const levels = new Set(students.map((s) => s.classLevel).filter(Boolean));
    return Array.from(levels);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;

    try {
      await fetch("/api/grade-reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          teacherId: teacherId,
          studentId: selectedStudent.userId,
          status: "pending",
        }),
      });

      setIsModalOpen(false);
      setSelectedStudent(null);
      resetForm();
      fetchReports();
    } catch (error) {
      console.error("Failed to submit report:", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this report?")) {
      try {
        await fetch(`/api/grade-reports/${id}`, { method: "DELETE" });
        fetchReports();
      } catch (error) {
        console.error("Failed to delete report:", error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      academicYear: ACADEMIC_YEARS[0],
      semester: QUARTERS[0],
      subjectName: "",
      subjectCode: "",
      score: 0,
      outOf: 100,
      remarks: "",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-amber-50 text-amber-600";
      case "approved":
        return "bg-emerald-50 text-emerald-600";
      case "rejected":
        return "bg-red-50 text-red-600";
      default:
        return "bg-slate-50 text-slate-600";
    }
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Result Entry & Reports</span>
          </h1>
          <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 mb-2">Result Management</p>
        </div>
      </div>

      <div className="flex gap-2 bg-slate-100 p-1.5 rounded-2xl">
        <button
          onClick={() => setActiveSection("grade-entry")}
          className={`flex-1 px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${activeSection === "grade-entry"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-700"
            }`}
        >
          <Award size={18} />
          Result Entry
        </button>
        <button
          onClick={() => setActiveSection("grade-reports")}
          className={`flex-1 px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${activeSection === "grade-reports"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-700"
            }`}
        >
          <FileText size={18} />
          Result Reports
        </button>
      </div>

      {activeSection === "grade-entry" && (
        <div className="space-y-8">
          <div className="bg-white rounded-2xl border border-slate-400 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-300 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center bg-slate-50">
              <div className="flex-1 relative group">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                <input
                  type="text"
                  placeholder="Search students by name or ID..."
                  className="w-full bg-white border border-slate-300 rounded-xl pl-12 pr-4 py-3.5 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:border-emerald-400 transition-all outline-none"
                />
              </div>
              <div className="flex gap-3">
                <select
                  aria-label="Select subject for result entry"
                  title="Select subject for result entry"
                  className="bg-white border border-slate-300 rounded-xl px-6 py-3.5 text-xs font-bold text-slate-700 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-400 outline-none transition-all"
                >
                  <option>MATH-9: Grade 9 Mathematics</option>
                  <option>ENG-10: Grade 10 English</option>
                  <option>PHY-11: Grade 11 Physics</option>
                  <option>CHEM-12: Grade 12 Chemistry</option>
                  <option>BIO-11: Grade 11 Biology</option>
                  <option>HIST-10: Grade 10 History</option>
                  <option>GEO-9: Grade 9 Geography</option>
                  <option>CIV-12: Grade 12 Civics</option>
                </select>
                <button className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-slate-200 active:scale-95 transition-all hover:bg-slate-800">
                  <Upload size={18} />
                  Bulk Upload (CSV)
                </button>
              </div>
            </div>

            <div className="overflow-auto max-h-[560px] [scrollbar-width:thin] [scrollbar-color:#64748b_e2e8f0] hover:[scrollbar-color:#475569_cbd5e1] scroll-smooth">
              <div className="inline-block min-w-full align-middle">
            <table className="min-w-[850px] w-full text-left border-collapse">
              <thead className="bg-slate-100 sticky top-0 z-20">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wide border-y border-r border-slate-300 whitespace-nowrap">Student Identity</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wide border-y border-r border-slate-300 whitespace-nowrap">Score (out of 100)</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wide border-y border-r border-slate-300 whitespace-nowrap">Result %</th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-slate-700 uppercase tracking-wide border-y border-slate-300 whitespace-nowrap">Action</th>
                </tr>
              </thead>
              <tbody>
                {[...resultEntries,
                  { studentId: "5", name: "Emily Rodriguez", id: "2023-9945", score: "71", outOf: "100" },
                  { studentId: "6", name: "James Wilson", id: "2023-9946", score: "68", outOf: "100" },
                  { studentId: "7", name: "Amanda Davis", id: "2023-9947", score: "95", outOf: "100" },
                  { studentId: "8", name: "Christopher Lee", id: "2023-9948", score: "42", outOf: "100" },
                  { studentId: "9", name: "Jessica Taylor", id: "2023-9949", score: "88", outOf: "100" },
                  { studentId: "10", name: "Daniel Martinez", id: "2023-9950", score: "79", outOf: "100" },
                  { studentId: "11", name: "Sophie Anderson", id: "2023-9951", score: "93", outOf: "100" },
                  { studentId: "12", name: "Matthew Thomas", id: "2023-9952", score: "55", outOf: "100" },
                ].map((entry, idx) => (
                  <EntryRow
                    key={entry.studentId + "-" + idx}
                    name={entry.name}
                    id={entry.id}
                    score={entry.score}
                    outOf={entry.outOf}
                    rowIndex={idx}
                  />
                ))}
              </tbody>
            </table>
            </div>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500 px-4 py-2.5 bg-slate-50 border-t border-slate-300 select-none">
              <div className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" /></svg>
                <span className="font-semibold">Scroll horizontally / vertically for all rows</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">4 columns • 12 rows</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
            </div>

            <div className="p-6 bg-white border-t border-slate-300 flex justify-end">
              <button className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-black text-sm tracking-tight shadow-xl shadow-emerald-100 hover:bg-emerald-700 active:scale-95 transition-all">
                SUBMIT FOR APPROVAL
              </button>
            </div>
          </div>
        </div>
      )}

      {activeSection === "grade-reports" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-black text-slate-900">Students</h3>
              </div>

              <div className="space-y-4 mb-6">
                <div className="relative">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by name, ID, or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <select
                    value={filterYear}
                    onChange={(e) => setFilterYear(e.target.value)}
                    aria-label="Filter students by academic year"
                    title="Filter students by academic year"
                    className="px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                  >
                    <option value="">All Years</option>
                    {ACADEMIC_YEARS.map((year) => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>

                  <select
                    value={filterSemester}
                    onChange={(e) => setFilterSemester(e.target.value)}
                    aria-label="Filter students by semester"
                    title="Filter students by semester"
                    className="px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                  >
                    <option value="">All Quarters</option>
                    {QUARTERS.map((sem) => (
                      <option key={sem} value={sem}>{sem}</option>
                    ))}
                  </select>

                  <select
                    value={filterClassLevel}
                    onChange={(e) => setFilterClassLevel(e.target.value)}
                    aria-label="Filter students by class level"
                    title="Filter students by class level"
                    className="px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                  >
                    <option value="">All Classes</option>
                    {getUniqueClassLevels().map((level) => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-3 max-h-[500px] overflow-y-auto">
                {filteredStudents.map((student) => (
                  <div
                    key={student.userId}
                    onClick={() => {
                      setSelectedStudent(student);
                      setIsModalOpen(true);
                    }}
                    className="p-4 rounded-2xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 cursor-pointer transition-all flex items-center justify-between"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{student.displayName || student.studentId}</p>
                      <p className="text-sm text-slate-500">{student.studentId}</p>
                      <div className="flex gap-2 mt-1">
                        {student.classLevel && (
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{student.classLevel}</span>
                        )}
                        {student.academicYear && (
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{student.academicYear}</span>
                        )}
                      </div>
                    </div>
                    <button
                      aria-label={`Submit result report for ${student.displayName || student.studentId}`}
                      title={`Submit result report for ${student.displayName || student.studentId}`}
                      className="p-2 bg-emerald-100 text-emerald-600 rounded-xl"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm">
              <h3 className="text-xl font-black text-slate-900 mb-6">Submitted Reports</h3>

              {loading ? (
                <div className="flex items-center justify-center py-10">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
                </div>
              ) : reports.length === 0 ? (
                <div className="text-center py-10">
                  <FileText size={48} className="mx-auto text-slate-300 mb-4" />
                  <p className="text-slate-500">No result reports submitted yet</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[500px] overflow-y-auto">
                  {reports.map((report) => (
                    <div key={report.id} className="p-4 rounded-2xl border border-slate-200">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`${getStatusColor(report.status)} px-2 py-0.5 rounded-lg text-[9px] font-bold uppercase tracking-widest`}>
                              {report.status}
                            </span>
                            <span className="text-[10px] font-bold text-slate-400">{formatDate(report.createdAt)}</span>
                          </div>
                          <p className="font-bold text-slate-900">{report.subjectName}</p>
                          <p className="text-sm text-slate-500">
                            Result: <span className="font-bold">{report.score}/{report.outOf}</span> ({Math.round((report.score / report.outOf) * 100)}%)
                          </p>
                          <p className="text-sm text-slate-400 mt-1">
                            {report.academicYear} • {report.semester}
                          </p>
                        </div>
                        {report.status === "pending" && (
                          <button
                            onClick={() => handleDelete(report.id!)}
                            aria-label={`Delete report for ${report.subjectName}`}
                            title={`Delete report for ${report.subjectName}`}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {isModalOpen && selectedStudent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Submit Result Report</h3>
                  <p className="text-sm text-slate-500 mt-1">
                    For: {selectedStudent.displayName || selectedStudent.studentId}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsModalOpen(false);
                    setSelectedStudent(null);
                  }}
                  aria-label="Close result report modal"
                  title="Close result report modal"
                  className="p-2 hover:bg-slate-100 rounded-xl transition-all"
                >
                  <X size={20} className="text-slate-500" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Academic Year</label>
                    <select
                      value={formData.academicYear}
                      onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                      aria-label="Academic year"
                      title="Academic year"
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                    >
                      {ACADEMIC_YEARS.map((year) => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Quarter</label>
                    <select
                      value={formData.semester}
                      onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                      aria-label="Semester"
                      title="Semester"
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                    >
                      {QUARTERS.map((sem) => (
                        <option key={sem} value={sem}>{sem}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Subject Name</label>
                  <input
                    type="text"
                    required
                    value={formData.subjectName}
                    onChange={(e) => setFormData({ ...formData, subjectName: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                    placeholder="e.g., Mathematics"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Subject Code (Optional)</label>
                  <input
                    type="text"
                    value={formData.subjectCode}
                    onChange={(e) => setFormData({ ...formData, subjectCode: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                    placeholder="e.g., MATH-10"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Score</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      required
                      value={formData.score}
                      onChange={(e) => setFormData({ ...formData, score: parseFloat(e.target.value) || 0 })}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                      placeholder="0-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Out Of</label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={formData.outOf}
                      onChange={(e) => setFormData({ ...formData, outOf: parseFloat(e.target.value) || 100 })}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                      placeholder="100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Remarks (Optional)</label>
                  <textarea
                    rows={3}
                    value={formData.remarks}
                    onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all resize-none"
                    placeholder="Add any additional remarks..."
                  />
                </div>

                <div className="flex gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsModalOpen(false);
                      setSelectedStudent(null);
                    }}
                    className="flex-1 px-6 py-3 rounded-2xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                  >
                    <Send size={18} />
                    Submit to Admin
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

function EntryRow({ name, id, score, outOf, rowIndex }: any) {
  const pct = Math.round((parseFloat(score) / parseFloat(outOf)) * 100);
  const isEven = (rowIndex || 0) % 2 === 1;
  return (
    <tr className={`group hover:bg-blue-50/40 transition-colors border-b border-slate-200 ${isEven ? "bg-slate-50/60" : "bg-white"}`}>
      <td className="px-6 py-4 border-r border-slate-200 whitespace-nowrap">
        <p className="font-bold text-slate-800">{name}</p>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">ID: {id}</p>
      </td>
      <td className="px-6 py-4 border-r border-slate-200 whitespace-nowrap">
        <input
          type="number"
          defaultValue={score}
          aria-label={`Score for ${name}`}
          title={`Score for ${name}`}
          placeholder="0-100"
          className="w-24 bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-bold text-emerald-700 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-400 outline-none transition-all"
        />
      </td>
      <td className="px-6 py-4 border-r border-slate-200 whitespace-nowrap">
        <span className={`font-black text-xl ${pct >= 85 ? "text-emerald-700" : pct >= 65 ? "text-indigo-700" : pct >= 50 ? "text-amber-700" : "text-rose-700"}`}>{pct}%</span>
      </td>
      <td className="px-6 py-4 text-right whitespace-nowrap">
        <button className="text-[10px] font-black text-slate-500 hover:text-emerald-700 uppercase tracking-widest transition-colors flex items-center gap-1 ml-auto">
          EDIT FILE <ChevronRight size={14} />
        </button>
      </td>
    </tr>
  );
}
