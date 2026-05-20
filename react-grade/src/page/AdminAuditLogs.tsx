import React from "react";
import { Terminal, Shield, Eye, Filter, Download } from "lucide-react";
import { cn } from "../lib/utils";

export default function AdminAuditLogs() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            System Audit Logs
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Security & Compliance</p>
        </div>
        <button className="px-6 py-3 border border-slate-200 rounded-2xl font-bold text-xs tracking-tight flex items-center gap-2 hover:bg-slate-50 transition-all">
          <Download size={18} />
          Export JSON
        </button>
      </div>

      <div className="bg-slate-950 rounded-[32px] p-8 border border-slate-800 shadow-2xl font-mono text-sm space-y-4">
        <div className="flex gap-4 border-b border-white/10 pb-4 mb-8">
          <div className="flex items-center gap-2 text-emerald-500 font-bold"><div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> LIVE STREAM</div>
          <div className="text-slate-500">Filtered: All Events</div>
        </div>

        <div className="space-y-3">
           <LogRow timestamp="2026-05-11 10:23:45" user="admin_01" action="AUTH_SUCCESS" meta="IP: 192.168.1.1" type="success" />
           <LogRow timestamp="2026-05-11 10:24:12" user="ms_smith" action="GRADE_UPLOAD" meta="MATH101_Q1.csv" type="info" />
           <LogRow timestamp="2026-05-11 10:25:01" user="system" action="BACKUP_INIT" meta="DB_SCHOOL_PROD" type="info" />
           <LogRow timestamp="2026-05-11 10:26:30" user="unknown" action="AUTH_FAILURE" meta="BRUTE_FORCE_DETECTED" type="error" />
           <LogRow timestamp="2026-05-11 10:28:15" user="admin_master" action="PERMISSION_GRANT" meta="user_id: teacher_09" type="warning" />
           <LogRow timestamp="2026-05-11 10:30:11" user="admin_01" action="VIEW_AUDIT" meta="Paging: 1-50" type="success" />
        </div>
      </div>
    </div>
  );
}

function LogRow({ timestamp, user, action, meta, type }: any) {
  const colors: any = {
    success: "text-emerald-400",
    error: "text-red-400",
    warning: "text-amber-400",
    info: "text-indigo-400"
  };

  return (
    <div className="flex gap-6 group hover:bg-white/5 p-2 rounded-lg transition-all cursor-crosshair">
      <span className="text-slate-500 whitespace-nowrap">{timestamp}</span>
      <span className="text-indigo-300 font-bold min-w-[100px]">{user}</span>
      <span className={cn("font-black min-w-[150px]", colors[type])}>{action}</span>
      <span className="text-slate-400 truncate">{meta}</span>
    </div>
  );
}
