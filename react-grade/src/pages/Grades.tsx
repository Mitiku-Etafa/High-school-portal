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
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8">
         <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Result Report
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">My Grades</p>
        </div>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold text-sm tracking-tight flex items-center gap-3 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 hover:-translate-y-0.5 active:translate-y-0">
          <FileDown size={18} />
          Download Report
        </button>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex-1 min-w-[300px] relative group">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
          <input 
            type="text"
            placeholder="Search by subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border-none rounded-xl pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
          />
        </div>
        <div className="flex gap-2 p-1 bg-slate-100 rounded-xl">
          <FilterTab active>Current</FilterTab>
          <FilterTab>Archives</FilterTab>
        </div>
      </div>

      {/* Grades Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50/80 backdrop-blur-sm sticky top-0 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
            <tr>
              <th className="px-8 py-5">Subject Code</th>
              <th className="px-6 py-5">Subject Name</th>
              <th className="px-6 py-5 text-center">Semester</th>
              <th className="px-6 py-5 text-center">Score (Out of 100)</th>
              <th className="px-6 py-5 text-right">Result</th>
              <th className="px-8 py-5 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-slate-100">
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td colSpan={6} className="px-8 py-6 h-16 bg-slate-50/20"></td>
                </tr>
              ))
            ) : filteredGrades.length > 0 ? (
              filteredGrades.map((grade) => (
                <GradeRow key={grade.id} grade={grade} />
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-8 py-20 text-center text-slate-400 font-medium italic">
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
    <tr className="group hover:bg-indigo-50/30 transition-all cursor-pointer">
      <td className="px-8 py-5 font-bold text-indigo-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-2">
        {grade.courseId || "MATH-10"}
        <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
      </td>
      <td className="px-6 py-5 font-medium text-slate-700">
        {grade.courseName || "Grade 10 Mathematics"}
      </td>
      <td className="px-6 py-5 text-center text-slate-400 font-bold text-[11px]">
        {grade.semester || "Semester 1"}
      </td>
      <td className="px-6 py-5 text-center">
        <span className="font-bold text-slate-900">{score}</span>
        <span className="text-[10px] text-slate-400 font-bold ml-1">/ 100</span>
      </td>
      <td className="px-6 py-5 text-right">
        <span className={cn(
          "text-lg font-black",
          isPass ? "text-emerald-600" : "text-rose-600"
        )}>
          {isPass ? "PASS" : "FAIL"}
        </span>
      </td>
      <td className="px-8 py-5 text-right">
        <span className={cn(
          "px-2.5 py-1 text-[10px] font-bold rounded-lg uppercase tracking-wider",
          grade.status === "approved" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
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
      "px-6 py-2 rounded-lg text-xs font-bold transition-all",
      active 
        ? "bg-white text-indigo-700 shadow-sm" 
        : "text-slate-500 hover:text-slate-900"
    )}>
      {children}
    </button>
  );
}