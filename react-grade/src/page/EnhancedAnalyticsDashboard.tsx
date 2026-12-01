import React, { useEffect, useState } from "react";
import { TrendingUp, Users, Activity, Globe, BookOpen, BarChart3 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from "recharts";
import { useAuth } from "../context/AuthContext";

export default function EnhancedAnalyticsDashboard() {
  const token = localStorage.getItem("token");
  const [overview, setOverview] = useState<any>(null);
  const [adminStats, setAdminStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const headers: HeadersInit = token ? { Authorization: `Bearer ${token}` } : {};
        const [ovRes, admRes] = await Promise.all([
          fetch("/api/analytics/overview", { headers }),
          fetch("/api/analytics/admin-stats", { headers }),
        ]);
        if (ovRes.ok) setOverview(await ovRes.json());
        if (admRes.ok) setAdminStats(await admRes.json());
      } catch (err) {
        console.error("Failed to fetch enhanced analytics:", err);
      } finally {
        setLoading(false);
      }
    };
    loadAnalytics();
  }, [token]);

  const gradeTrends = Array.isArray(adminStats?.gradeTrends)
    ? adminStats.gradeTrends.map((t: any) => ({
        name: t.term || t.label || "Term",
        average: Number(t.avgScore || t.average || 0),
        passRate: Number(t.passRate || 0),
      }))
    : [];

  const subjectRadar = Array.isArray(adminStats?.subjectPassRates)
    ? adminStats.subjectPassRates.slice(0, 6).map((s: any) => ({
        subject: s.subject || "Subject",
        A: Number(s.passRate || s.avgScore || 0),
        fullMark: 100,
      }))
    : [];

  const totalStudents = overview?.totalStudents ?? adminStats?.totalStudents ?? 0;
  const totalTeachers = overview?.totalTeachers ?? adminStats?.totalTeachers ?? 0;
  const avgAttendance = overview?.attendanceRate ?? adminStats?.attendanceRate ?? 0;
  const totalReports = overview?.totalGradeReports ?? adminStats?.totalReports ?? 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">School Analytics & Metrics</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <AnalyticsStat label="Total Students" value={loading ? "..." : String(totalStudents)} change="Live DB" icon={<Users />} />
        <AnalyticsStat label="Total Teachers" value={loading ? "..." : String(totalTeachers)} change="Live DB" icon={<BookOpen />} />
        <AnalyticsStat label="Attendance Rate" value={loading ? "..." : `${avgAttendance}%`} change="Recorded" icon={<Activity />} />
        <AnalyticsStat label="Grade Reports" value={loading ? "..." : String(totalReports)} change="Submitted" icon={<BarChart3 />} />
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-9 bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-lg font-black text-slate-900 tracking-tight">Term Grade & Pass Rate Trend</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" /> AVG SCORE
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> PASS RATE %
              </div>
            </div>
          </div>
          {gradeTrends.length === 0 ? (
            <div className="h-[320px] flex items-center justify-center text-slate-400 text-sm font-medium border border-dashed border-slate-200 rounded-2xl">
              No grade report trend data recorded in database yet.
            </div>
          ) : (
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={gradeTrends}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)'}} />
                  <Area type="monotone" dataKey="average" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.05} strokeWidth={4} />
                  <Area type="monotone" dataKey="passRate" stroke="#10b981" fill="#10b981" fillOpacity={0.05} strokeWidth={4} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="col-span-12 lg:col-span-3 bg-slate-900 p-8 rounded-[40px] text-white flex flex-col items-center">
          <h3 className="font-bold mb-10">Subject Pass Profile</h3>
          {subjectRadar.length === 0 ? (
            <div className="h-64 w-full flex items-center justify-center text-slate-400 text-xs text-center px-4">
              No subject statistics available yet.
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={subjectRadar}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="subject" tick={{fill: '#64748b', fontSize: 10, fontWeight: 'bold'}} />
                  <Radar name="Pass Rate" dataKey="A" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.6} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          )}
          <div className="mt-8 p-6 bg-white/5 border border-white/10 rounded-3xl w-full text-center">
            <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">Average Score</p>
            <h4 className="text-4xl font-black italic">{overview?.averageScore ?? 0}<span className="text-slate-500 text-lg">/100</span></h4>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsStat({ label, value, change, icon }: any) {
  return (
    <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm relative overflow-hidden group">
       <div className="absolute top-[-10px] left-[-10px] w-20 h-20 bg-slate-50 rounded-full group-hover:scale-150 transition-transform duration-700" />
       <div className="relative z-10 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
             {React.cloneElement(icon, { size: 24 })}
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
          <h4 className="text-2xl font-black text-slate-900 tracking-tighter">{value}</h4>
          <span className="text-[10px] font-bold text-emerald-600 mt-1">{change}</span>
       </div>
    </div>
  );
}
