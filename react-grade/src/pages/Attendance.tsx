import React, { useEffect, useState, useMemo } from "react";
import { CalendarCheck, Info, ChevronRight } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Attendance() {
  const { user, role } = useAuth();
  const navigate = useNavigate();
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAttendance() {
      if (!user) return;
      setLoading(true);
      try {
        const endpoint = role === "student" ? `/api/attendance/student/${user.id}` : "/api/attendance";
        const res = await fetch(endpoint);
        if (res.ok) {
          const data = await res.json();
          setRecords(Array.isArray(data) ? data : []);
        } else {
          setRecords([]);
        }
      } catch (err) {
        console.error("Failed to fetch attendance:", err);
        setRecords([]);
      } finally {
        setLoading(false);
      }
    }
    fetchAttendance();
  }, [user, role]);

  const { chartData, overallRate, presentCount } = useMemo(() => {
    if (records.length === 0) {
      return { chartData: [], overallRate: null as number | null, presentCount: 0 };
    }
    const map = new Map<string, { total: number; present: number }>();
    let totalPresent = 0;
    for (const r of records) {
      const course = r.courseId || "General";
      const cur = map.get(course) || { total: 0, present: 0 };
      cur.total += 1;
      if (r.status === "present") {
        cur.present += 1;
        totalPresent += 1;
      }
      map.set(course, cur);
    }
    const data = Array.from(map.entries()).map(([course, val]) => ({
      course,
      percentage: Math.round((val.present / val.total) * 100),
      total: val.total,
      present: val.present
    }));
    const rate = parseFloat(((totalPresent / records.length) * 100).toFixed(1));
    return { chartData: data, overallRate: rate, presentCount: totalPresent };
  }, [records]);

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="page-header">
        <div>
          <div className="portal-breadcrumb flex items-center gap-1.5 mb-1">
            <span>Student Life</span>
            <span>•</span>
            <span className="current">Attendance Record</span>
          </div>
          <h1 className="page-title">Attendance Tracking</h1>
          <p className="page-subtitle">Real-time presence rate and subject breakdown from database logs</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white border border-slate-100 shadow-sm px-4 py-2 rounded-xl flex items-center gap-3">
            <span className="text-[11px] font-bold uppercase text-slate-400">Term Rate</span>
            <span className="text-xl font-black text-[#0088cc]">
              {loading ? "…" : overallRate !== null ? `${overallRate}%` : "0 Records"}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
        <div className="lg:col-span-8 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm flex flex-col h-full">
          <div className="flex justify-between items-center mb-8">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Attendance by Subject</h4>
            <div className="flex gap-4 text-[10px] font-bold uppercase">
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-red-500 rounded"></div> Below 75%</div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-[#0088cc] rounded"></div> Good</div>
            </div>
          </div>

          <div className="flex-1 min-h-[350px] flex items-center justify-center">
            {loading ? (
              <div className="text-slate-400 text-xs">Loading attendance logs...</div>
            ) : chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis
                    dataKey="course"
                    type="category"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }}
                    width={140}
                  />
                  <Tooltip
                    formatter={(val: any) => [`${val}%`, "Presence"]}
                    cursor={{ fill: "#f8fafc" }}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      fontSize: "12px",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
                    }}
                  />
                  <Bar dataKey="percentage" barSize={32} radius={[0, 4, 4, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.percentage < 75 ? "#ef4444" : "#0088cc"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center text-slate-400 text-xs">
                No attendance logs found in the database yet.
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm flex flex-col justify-between">
            <CalendarCheck className="text-[#0088cc] mb-6" size={44} strokeWidth={1.5} />
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400 mb-1 tracking-widest">Standing</p>
              <h4 className="text-2xl font-black text-slate-900">
                {overallRate === null ? "No Logs Yet" : overallRate >= 75 ? "Good Standing" : "At Risk"}
              </h4>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                {records.length > 0
                  ? `${presentCount} present out of ${records.length} recorded session(s).`
                  : "Attendance records will appear here once teachers record daily attendance."}
              </p>
            </div>
          </div>

          <div className="bg-sky-50 border border-sky-100 p-6 rounded-2xl space-y-3">
            <h5 className="text-[10px] uppercase font-bold text-[#0088cc] flex items-center gap-2 tracking-widest">
              <Info size={14} /> School Policy
            </h5>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              Attendance below 75% in any subject may affect eligibility for final examinations.
            </p>
          </div>

          {(role === "admin" || role === "teacher") && (
            <button
              onClick={() => navigate("/dashboard/attendance-management")}
              className="w-full flex items-center justify-between px-6 py-4 bg-white border border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all shadow-sm cursor-pointer"
            >
              Take Class Attendance
              <ChevronRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
