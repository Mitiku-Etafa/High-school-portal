import React, { useEffect, useState } from "react";
import { Award, TrendingUp, AlertCircle, ChevronLeft, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function GradeDetails() {
  const { user, role } = useAuth();
  const token = localStorage.getItem("token");
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDetails = async () => {
      try {
        const headers: HeadersInit = token ? { Authorization: `Bearer ${token}` } : {};
        const endpoint =
          role === "student" && user?.id
            ? `/api/grade-reports/student/${user.id}`
            : role === "teacher" && user?.id
            ? `/api/grade-reports/teacher/${user.id}`
            : "/api/grade-reports";
        const res = await fetch(endpoint, { headers });
        if (res.ok) {
          const data = await res.json();
          setReports(Array.isArray(data) ? data : []);
        } else {
          setReports([]);
        }
      } catch (err) {
        console.error("Failed to fetch grade details:", err);
        setReports([]);
      } finally {
        setLoading(false);
      }
    };
    loadDetails();
  }, [user?.id, role, token]);

  const primary = reports[0] || null;
  const averagePct = reports.length
    ? Math.round((reports.reduce((acc, r) => acc + Number(r.percentage || 0), 0) / reports.length) * 10) / 10
    : 0;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <Link to="/dashboard/grades" className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest hover:text-indigo-600 transition-colors">
          <ChevronLeft size={14} /> Back to Grades
        </Link>
        <button
          onClick={() => window.print()}
          className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all cursor-pointer"
        >
          <Download size={20} />
          Print Report Card
        </button>
      </div>

      {loading ? (
        <div className="p-12 text-center text-slate-500 text-sm font-semibold">Loading grade record...</div>
      ) : !primary ? (
        <div className="bg-white p-12 rounded-[32px] border border-slate-200 text-center space-y-2">
          <Award size={32} className="mx-auto text-slate-400" />
          <h3 className="text-lg font-black text-slate-900">No Grade Report Details Available</h3>
          <p className="text-sm text-slate-500">No grade reports exist in the database for your account yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-8 space-y-8">
            <div className="bg-white p-12 rounded-[48px] border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-[-20px] right-[-20px] w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-50" />
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase text-indigo-600 tracking-widest">
                    {primary.subjectCode || "SUBJECT"} • {primary.academicYear || "ACADEMIC YEAR"}
                  </p>
                  <h2 className="text-4xl font-black text-slate-900 tracking-tighter">
                    {primary.subjectName || "Subject Report"}
                  </h2>
                  <div className="flex gap-4 flex-wrap">
                    <span className="text-xs font-bold text-slate-400">Term: {primary.semester || "N/A"}</span>
                    <span className="text-xs font-bold text-slate-400">•</span>
                    <span className="text-xs font-bold text-slate-400">Teacher: {primary.teacherName || "Assigned Teacher"}</span>
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-24 h-24 bg-indigo-600 text-white rounded-[32px] flex items-center justify-center font-black text-4xl shadow-2xl shadow-indigo-200 rotate-6">
                    {primary.letterGrade || "—"}
                  </div>
                  <span className="mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">FINAL GRADE</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-10 py-6 border-b border-slate-50 bg-slate-50/30">
                <h3 className="font-black text-slate-800 text-sm uppercase tracking-tight italic">Recorded Subjects ({reports.length})</h3>
              </div>
              <div className="p-10 space-y-8">
                {reports.map((rep, idx) => (
                  <ScoreComponent
                    key={rep.id || idx}
                    label={rep.subjectName || rep.subjectCode || `Subject ${idx + 1}`}
                    weight={`${rep.score || 0}/${rep.outOf || 100} (${rep.status || "recorded"})`}
                    score={Math.round(Number(rep.percentage || 0))}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 space-y-8">
            <div className="bg-slate-900 p-10 rounded-[48px] text-white space-y-8">
              <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center">
                <TrendingUp size={32} className="text-indigo-400" />
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl font-black italic tracking-tighter">Performance Summary</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Computed from {reports.length} database grade report{reports.length === 1 ? "" : "s"}.
                </p>
              </div>
              <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Overall Average</p>
                <h4 className="text-3xl font-black tracking-tight">{averagePct}% Average</h4>
              </div>
            </div>

            <div className="bg-amber-50 p-8 rounded-[40px] border border-amber-100 flex items-start gap-4">
              <AlertCircle size={24} className="text-amber-600 shrink-0" />
              <p className="text-xs font-bold text-amber-900 leading-relaxed uppercase tracking-widest">
                Status: {primary.status || "Recorded"} {primary.submittedAt ? `• ${new Date(primary.submittedAt).toLocaleDateString()}` : ""}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ScoreComponent({ label, weight, score }: any) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-lg font-black text-slate-800 tracking-tight">{label}</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{weight}</p>
        </div>
        <p className="text-2xl font-black text-indigo-600 tracking-tighter">{score}<span className="text-slate-300 text-sm">/100</span></p>
      </div>
      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${Math.min(100, Math.max(0, Number(score)))}%` }} />
      </div>
    </div>
  );
}
