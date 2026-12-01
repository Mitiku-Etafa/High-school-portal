import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { FileDown, Search, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

export default function Grades() {
  const { user, role } = useAuth();
  const [grades, setGrades] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [termFilter, setTermFilter] = useState<"current" | "all">("all");

  useEffect(() => {
    async function fetchGrades() {
      if (!user) return;
      setLoading(true);
      try {
        let endpoint = "/api/grade-reports";
        if (role === "student") {
          endpoint = `/api/grade-reports/student/${user.id}`;
        } else if (role === "teacher") {
          endpoint = `/api/grade-reports/teacher/${user.id}`;
        } else if (role === "parent") {
          const parentRes = await fetch(`/api/analytics/parent-stats/${user.id}`);
          if (parentRes.ok) {
            const pData = await parentRes.json();
            const combined = (pData.children || []).flatMap((c: any) =>
              (c.gradeReports || []).map((r: any) => ({ ...r, studentName: c.displayName }))
            );
            setGrades(combined);
            return;
          }
        }
        const res = await fetch(endpoint);
        if (res.ok) {
          const data = await res.json();
          setGrades(Array.isArray(data) ? data : []);
        } else {
          setGrades([]);
        }
      } catch (error) {
        console.error("Error fetching grades:", error);
        setGrades([]);
      } finally {
        setLoading(false);
      }
    }

    fetchGrades();
  }, [user, role]);

  const filteredGrades = grades.filter((g) => {
    const code = (g.courseCode || g.courseId || "").toLowerCase();
    const name = (g.courseName || "").toLowerCase();
    const matchesSearch = code.includes(search.toLowerCase()) || name.includes(search.toLowerCase());
    if (!matchesSearch) return false;
    if (termFilter === "current") {
      return !g.semester || g.semester.toLowerCase().includes("1") || g.semester.toLowerCase().includes("current");
    }
    return true;
  });

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <div className="portal-breadcrumb flex items-center gap-1.5 mb-1">
            <span>Academics</span>
            <span>•</span>
            <span className="current">Grades & Records</span>
          </div>
          <h1 className="page-title">Result Report</h1>
          <p className="page-subtitle">Real-time academic marks and semester records from the database</p>
        </div>
        <button onClick={handlePrintReport} className="btn btn-primary">
          <FileDown size={16} />
          <span>Download Report</span>
        </button>
      </div>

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
          <FilterTab active={termFilter === "all"} onClick={() => setTermFilter("all")}>All Terms</FilterTab>
          <FilterTab active={termFilter === "current"} onClick={() => setTermFilter("current")}>Term 1</FilterTab>
        </div>
      </div>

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
              [...Array(4)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td colSpan={6} className="px-6 py-5 h-14 bg-slate-50/20"></td>
                </tr>
              ))
            ) : filteredGrades.length > 0 ? (
              filteredGrades.map((grade) => <GradeRow key={grade.id} grade={grade} />)
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-16 text-center text-slate-400 font-medium">
                  No grade records found in the database yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function GradeRow({ grade }: { grade: any }) {
  const score = Number(grade.score) || 0;
  const isPass = score >= 50;

  return (
    <tr className="group hover:bg-slate-50 transition-all">
      <td className="px-6 py-4 font-bold text-[#0088cc] inline-flex items-center gap-1.5">
        {grade.courseCode || grade.courseId || "SUBJ"}
        <ChevronRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity" />
      </td>
      <td className="px-6 py-4 font-semibold text-slate-800">
        {grade.courseName || "Course"}
        {grade.studentName && <span className="block text-[11px] text-slate-400 font-normal">{grade.studentName}</span>}
      </td>
      <td className="px-6 py-4 text-center text-slate-400 font-bold text-[11px]">
        {grade.semester || "Term 1"}
      </td>
      <td className="px-6 py-4 text-center">
        <span className="font-bold text-slate-900">{score}</span>
        <span className="text-[10px] text-slate-400 font-bold ml-1">/ 100</span>
      </td>
      <td className="px-6 py-4 text-right">
        <span className={cn("text-base font-black", isPass ? "text-emerald-600" : "text-rose-600")}>
          {isPass ? "PASS" : "FAIL"}
        </span>
      </td>
      <td className="px-6 py-4 text-right">
        <span className={cn(
          "px-2.5 py-1 text-[10px] font-bold rounded-md uppercase tracking-wider",
          grade.status === "approved"
            ? "bg-emerald-50 text-emerald-700"
            : grade.status === "rejected"
            ? "bg-rose-50 text-rose-700"
            : "bg-amber-50 text-amber-700"
        )}>
          {grade.status === "approved" ? "Verified" : grade.status || "Pending"}
        </span>
      </td>
    </tr>
  );
}

function FilterTab({ children, active, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
        active ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500 hover:text-slate-900"
      )}
    >
      {children}
    </button>
  );
}
