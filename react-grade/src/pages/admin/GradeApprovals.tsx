import React from "react";
import { CheckCircle, XCircle, Eye, Search, Filter } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export default function GradeApprovals() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 mb-2">Administrative Oversight</p>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Grade Moderation</h2>
        </div>
        <div className="flex gap-4">
           <span className="bg-amber-50 text-amber-600 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-amber-100 flex items-center gap-2">
             <div className="w-1.5 h-1.5 bg-amber-600 rounded-full animate-pulse" /> 8 Pending Reviews
           </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm flex items-center justify-between group transition-all hover:border-indigo-100">
            <div className="flex items-center gap-8">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center font-black text-indigo-600 text-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all">
                CS
              </div>
              <div className="space-y-1">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">SUBMITTED 2H AGO • DR. SARAH JENKINS</p>
                 <h4 className="text-xl font-black text-slate-900 tracking-tight">Advanced Machine Learning III (F25)</h4>
                 <div className="flex items-center gap-3">
                   <p className="text-xs text-slate-500 font-medium italic">Protocol #ML3-2025-A</p>
                   <div className="w-1 h-1 bg-slate-200 rounded-full" />
                   <p className="text-xs text-slate-400 font-bold uppercase tracking-tight">45 Students • Avg. 82.4%</p>
                 </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
               <button className="flex items-center gap-2 px-6 py-3 border border-slate-200 rounded-2xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">
                 <Eye size={16} /> Inspect
               </button>
               <button className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-2xl text-xs font-bold hover:bg-red-100 transition-all border border-red-100">
                 <XCircle size={16} /> Reject
               </button>
               <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl text-xs font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">
                 <CheckCircle size={16} /> Approve & Publish
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
