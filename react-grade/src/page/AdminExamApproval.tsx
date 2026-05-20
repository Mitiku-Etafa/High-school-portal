import React from "react";
import { FileCheck, ShieldAlert, CheckCircle, XCircle, Eye } from "lucide-react";

export default function AdminExamApproval() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Exam Question Approval
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Examination Board</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {[1, 2].map((i) => (
          <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm flex items-center justify-between group h-fit">
            <div className="flex gap-8">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                <FileCheck size={28} />
              </div>
              <div className="space-y-1">
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">SUBMITTED BY MS. VANCE • MATH-101</p>
                 <h4 className="text-xl font-black text-slate-900 tracking-tight">Algebra I - Final Exam</h4>
                 <div className="flex items-center gap-3">
                   <span className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-lg text-[9px] font-bold uppercase tracking-widest">35 Questions</span>
                   <span className="text-[10px] font-bold text-slate-400">VERSION 1.0</span>
                 </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
               <button className="flex items-center gap-2 px-6 py-3 border border-slate-200 rounded-2xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">
                 <Eye size={16} /> Review Paper
               </button>
               <button className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-2xl text-xs font-bold hover:bg-red-100 transition-all">
                 <XCircle size={16} /> Flag Issues
               </button>
               <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl text-xs font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">
                 <CheckCircle size={16} /> Seal & Approve
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
