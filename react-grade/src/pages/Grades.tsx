import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { FileDown, Search, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

const MOCK_GRADES = [
  {
    id: 1,
    courseId: "MATH-10",
    courseName: "Grade 10 Mathematics",
    semester: "Semester 1",
    score: 88,
    status: "approved"
  },
  {
    id: 2,
    courseId: "ENG-10",
    courseName: "Grade 10 English",
    semester: "Semester 1",
    score: 74,
    status: "approved"
  },
  {
    id: 3,
    courseId: "PHY-10",
    courseName: "Grade 10 Physics",
    semester: "Semester 1",
    score: 85,
    status: "approved"
  },
  {
    id: 4,
    courseId: "CHEM-10",
    courseName: "Grade 10 Chemistry",
    semester: "Semester 1",
    score: 78,
    status: "pending"
  },
  {
    id: 5,
    courseId: "BIO-10",
    courseName: "Grade 10 Biology",
    semester: "Semester 1",
    score: 95,
    status: "approved"
  },
  {
    id: 6,
    courseId: "HIST-10",
    courseName: "Grade 10 History",
    semester: "Semester 1",
    score: 82,
    status: "approved"
  },
  {
    id: 7,
    courseId: "GEO-10",
    courseName: "Grade 10 Geography",
    semester: "Semester 1",
    score: 86,
    status: "approved"
  },
  {
    id: 8,
    courseId: "CIV-10",
    courseName: "Grade 10 Civics",
    semester: "Semester 1",
    score: 90,
    status: "approved"
  }
];

export default function Grades() {
  const { user, role } = useAuth();
  const [grades, setGrades] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchGrades() {
      if (!user) return;
      setLoading(true);
      try {
        setGrades(MOCK_GRADES);
      } catch (error) {
        console.error("Error fetching grades:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchGrades();
  }, [user, role]);

  const filteredGrades = grades.filter(g => 
    g.courseId?.toLowerCase().includes(search.toLowerCase()) || 
    g.courseName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <div className="portal-breadcrumb flex items-center gap-1.5 mb-1">
            <span>Academics</span>
            <span>•</span>
            <span className="current">Grades & Records</span>
          </div>
          <h1 className="page-title">
            Result Report
          </h1>
          <p className="page-subtitle">View and export verified academic marks and semester transcripts</p>
        </div>
        <button className="btn btn-primary">
          <FileDown size={16} />
          <span>Download Report</span>
        </button>
      </div>

      {/* Action / Search Bar */}
      <div className="flex flex-wrap items-center gap-3 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex-1 min-w-[260px] relative group">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0088cc] transition-colors" />
          <input 
            type="text"
            placeholder="Search by subject or course code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200/80 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:ring-1 focus:ring-[#0088cc] focus:border-[#0088cc] focus:bg-white transition-all outline-none"
          />
        </div>
        <div className="flex gap-1 p-1 bg-slate-100 rounded-xl">
          <FilterTab active>Current Term</FilterTab>
          <FilterTab>Archives</FilterTab>
        </div>
      </div>

      {/* Grades Table Container */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-[10px] uppercase font-bold text-slate-400 tracking-wider border-b border-slate-100">
            <tr>
              <th className="px-6 py-4">Subject Code</th>
              <th className="px-6 py-4">Subject Name</th>
              <th className="px-6 py-4 text-center">Semester</th>
              <th className="px-6 py-4 text-center">Score (Out of 100)</th>
              <th className="px-6 py-4 text-right">Result</th>
              <th className="px-6 py-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="text-xs divide-y divide-slate-100">
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td colSpan={6} className="px-6 py-5 h-14 bg-slate-50/20"></td>
                </tr>
              ))
            ) : filteredGrades.length > 0 ? (
              filteredGrades.map((grade) => (
                <GradeRow key={grade.id} grade={grade} />
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-16 text-center text-slate-400 font-medium italic">
                   No result records available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function GradeRow({ grade }: { grade: any, key?: React.Key }) {
  const score = grade.score || 92;
  const isPass = score >= 60;

  return (
    <tr className="group hover:bg-slate-50 transition-all cursor-pointer">
      <td className="px-6 py-4 font-bold text-[#0088cc] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1.5">
        {grade.courseId || "MATH-10"}
        <ChevronRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity" />
      </td>
      <td className="px-6 py-4 font-semibold text-slate-800">
        {grade.courseName || "Grade 10 Mathematics"}
      </td>
      <td className="px-6 py-4 text-center text-slate-400 font-bold text-[11px]">
        {grade.semester || "Semester 1"}
      </td>
      <td className="px-6 py-4 text-center">
        <span className="font-bold text-slate-900">{score}</span>
        <span className="text-[10px] text-slate-400 font-bold ml-1">/ 100</span>
      </td>
      <td className="px-6 py-4 text-right">
        <span className={cn(
          "text-base font-black",
          isPass ? "text-emerald-600" : "text-rose-600"
        )}>
          {isPass ? "PASS" : "FAIL"}
        </span>
      </td>
      <td className="px-6 py-4 text-right">
        <span className={cn(
          "px-2.5 py-1 text-[10px] font-bold rounded-md uppercase tracking-wider",
          grade.status === "approved" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
        )}>
          {grade.status === "approved" ? "Verified" : "Pending"}
        </span>
      </td>
    </tr>
  );
}

function FilterTab({ children, active }: any) {
  return (
    <button className={cn(
      "px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
      active 
        ? "bg-white text-slate-900 shadow-2xs" 
        : "text-slate-500 hover:text-slate-900"
    )}>
      {children}
    </button>
  );
}