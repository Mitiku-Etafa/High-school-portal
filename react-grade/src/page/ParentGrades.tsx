import React, { useEffect, useState } from "react";
import { Download, Award, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface ChildGradeSummary {
  subject: string;
  score: number;
  outOf: number;
  percentage: number;
  letterGrade: string;
  semester: string;
  academicYear: string;
}

export default function ParentGrades() {
  const { user } = useAuth();
  const token = localStorage.getItem("token");
  const [childName, setChildName] = useState<string>("");
  const [childGrade, setChildGrade] = useState<string>("");
  const [reports, setReports] = useState<ChildGradeSummary[]>([]);
  const [average, setAverage] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadParentGrades = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }
      try {
        const headers: HeadersInit = token ? { Authorization: `Bearer ${token}` } : {};
        const res = await fetch(`/api/analytics/parent-stats/${user.id}`, { headers });
        if (res.ok) {
          const data = await res.json();
          const primaryChild = data.primaryChild || data.linkedChildren?.[0];
          if (primaryChild) {
            setChildName(primaryChild.displayName || primaryChild.email || "Linked Student");
            setChildGrade(primaryChild.gradeLevel ? `Grade ${primaryChild.gradeLevel}` : "");
            setAverage(Number(primaryChild.averageGrade || 0));
            const childId = primaryChild.userId || primaryChild.id;
            const repRes = await fetch(`/api/grade-reports/student/${childId}`, { headers });
            if (repRes.ok) {
              const repData = await repRes.json();
              if (Array.isArray(repData)) {
                setReports(
                  repData.map((r: any) => ({
                    subject: r.subjectName || r.subjectCode || "Subject",
                    score: Number(r.score || 0),
                    outOf: Number(r.outOf || 100),
                    percentage: Number(r.percentage || 0),
                    letterGrade: r.letterGrade || "—",
                    semester: r.semester || "",
                    academicYear: r.academicYear || "",
                  }))
                );
              }
            }
          }
        }
      } catch (err) {
        console.error("Failed to load parent grades:", err);
      } finally {
        setLoading(false);
      }
    };
    loadParentGrades();
  }, [user?.id, token]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              {childName ? `Academic Records: ${childName}` : "Academic Records"}
            </span>
          </h1>
          <p className="text-slate-500 font-medium text-sm">
            {childGrade ? `${childGrade} Student Performance` : "Linked Student Performance"}
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-xl shadow-slate-200 cursor-pointer"
        >
          <Download size={20} /> Print Latest Report
        </button>
      </div>

      {loading ? (
        <div className="p-10 text-center text-slate-500 text-sm font-semibold">Loading student grade reports...</div>
      ) : reports.length === 0 ? (
        <div className="bg-white p-12 rounded-[32px] border border-slate-200 text-center space-y-2">
          <Award size={28} className="mx-auto text-slate-400" />
          <h3 className="text-lg font-black text-slate-900">No Published Grade Reports</h3>
          <p className="text-sm text-slate-500">
            {childName
              ? `No approved grade reports are currently recorded for ${childName} in the database.`
              : "No linked student or grade reports found for your parent account."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reports.map((rep, idx) => (
            <GradeSummaryCard
              key={idx}
              subject={rep.subject}
              score={rep.score}
              outOf={rep.outOf}
              final={rep.percentage}
              status={rep.letterGrade}
              term={`${rep.semester} • ${rep.academicYear}`.trim()}
              color={rep.percentage >= 80 ? "emerald" : "indigo"}
            />
          ))}
        </div>
      )}

      <div className="bg-white p-10 rounded-[48px] border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center">
            <Award size={32} className="text-indigo-600" />
          </div>
          <div>
            <h4 className="text-2xl font-black text-slate-900 tracking-tight">
              Overall Average: {reports.length > 0 ? `${average}/100` : "0 / 100"}
            </h4>
            <p className="text-slate-500 font-medium text-sm">
              {reports.length} published subject record{reports.length === 1 ? "" : "s"}
            </p>
          </div>
        </div>
        <Link
          to="/dashboard/grades"
          className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
        >
          Full Grade Ledger
        </Link>
      </div>
    </div>
  );
}

function GradeSummaryCard({ subject, score, outOf, final, status, term, color }: any) {
  return (
    <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm group hover:border-indigo-100 transition-all">
      <div className="flex justify-between items-center mb-6">
        <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{term || "PUBLISHED"}</p>
        <span className={`px-2.5 py-1 text-[9px] font-black rounded-lg uppercase tracking-widest ${color === "emerald" ? "bg-emerald-50 text-emerald-600" : "bg-indigo-50 text-indigo-600"}`}>
          Grade {status}
        </span>
      </div>
      <h4 className="text-2xl font-black text-slate-900 tracking-tight mb-6 group-hover:text-indigo-600 transition-colors">{subject}</h4>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center">
          <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">RAW SCORE</p>
          <p className="text-xl font-black text-indigo-600">{score}/{outOf}</p>
        </div>
        <div className="text-center">
          <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">PERCENTAGE</p>
          <p className="text-xl font-black text-emerald-600">{final}%</p>
        </div>
      </div>

      <div className="flex justify-between items-center pt-6 border-t border-slate-50">
        <span className="text-4xl font-black italic text-emerald-600">{final}%</span>
        <Link to="/dashboard/grades" className="text-[10px] font-black uppercase text-indigo-600 flex items-center gap-1 group-hover:underline">
          VIEW DETAILS <ChevronRight size={14} />
        </Link>
      </div>
    </div>
  );
}
