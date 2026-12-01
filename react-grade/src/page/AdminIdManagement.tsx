import React, { useEffect, useState } from "react";
import { CreditCard, Search, UserCheck } from "lucide-react";

export default function AdminIdManagement() {
  const [accounts, setAccounts] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    Promise.all([
      fetch("/api/students").then((r) => (r.ok ? r.json() : [])).catch(() => []),
      fetch("/api/auth/teachers", {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      }).then((r) => (r.ok ? r.json() : { teachers: [] })).catch(() => ({ teachers: [] }))
    ])
      .then(([studentsRes, teachersRes]) => {
        const sList = (Array.isArray(studentsRes) ? studentsRes : []).map((s: any) => ({
          id: s.studentId || s.userId,
          name: s.displayName || s.email,
          email: s.email,
          role: "Student",
          status: "Active Account"
        }));
        const tList = (Array.isArray(teachersRes?.teachers) ? teachersRes.teachers : []).map((t: any) => ({
          id: t.userId,
          name: t.displayName || t.email,
          email: t.email,
          role: "Teacher",
          status: t.isApproved ? "Approved Faculty" : "Pending"
        }));
        setAccounts([...sList, ...tList]);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = accounts.filter(
    (a) =>
      a.name?.toLowerCase().includes(search.toLowerCase()) ||
      a.id?.toLowerCase().includes(search.toLowerCase()) ||
      a.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1">
            <span>Administration</span>
            <span>•</span>
            <span className="text-[#0088cc]">Directory</span>
          </div>
          <h1 className="page-title">User Accounts & ID Management</h1>
          <p className="page-subtitle">Live directory of registered students and faculty in MySQL</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex gap-4 bg-slate-50/50">
          <div className="flex-1 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Student ID, Name, or Email..."
              className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs outline-none focus:border-[#0088cc]"
            />
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center text-xs text-slate-400">Loading registered accounts from MySQL...</div>
        ) : filtered.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {filtered.map((acc) => (
              <div key={`${acc.role}-${acc.id}`} className="p-5 flex items-center justify-between hover:bg-slate-50/70 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-9 bg-sky-50 text-[#0088cc] border border-sky-100 rounded-xl flex items-center justify-center">
                    <CreditCard size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{acc.name}</h4>
                    <div className="flex items-center gap-2.5 mt-0.5 text-[11px] text-slate-500">
                      <span className="font-mono font-semibold text-slate-700">{acc.id}</span>
                      <span>•</span>
                      <span>{acc.email}</span>
                      <span>•</span>
                      <span className="text-emerald-600 font-bold">{acc.role} • {acc.status}</span>
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                  <UserCheck size={14} /> Verified
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center text-xs text-slate-400">No accounts found matching your search.</div>
        )}
      </div>
    </div>
  );
}
