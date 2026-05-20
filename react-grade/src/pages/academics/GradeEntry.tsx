import React from "react";
import { Award, Search, Filter, CheckCircle2, ChevronRight, Upload } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export default function GradeEntry() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 mb-2">Teacher Result Submission</p>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Result Entry</h2>
        </div>
        <div className="flex gap-4">
           <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-slate-200 active:scale-95 transition-all">
             <Upload size={18} />
             Bulk Upload (CSV)
           </button>
        </div>
      </div>

      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex gap-4">
           <div className="flex-1 relative group">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
              <input 
                type="text" 
                placeholder="Search students by name or ID..." 
                className="w-full bg-slate-50 border-none rounded-xl pl-12 pr-4 py-3.5 text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
              />
           </div>
           <select title="select subject" className="bg-slate-50 border-none rounded-xl px-6 py-3.5 text-xs font-bold text-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none">
             <option>MATH-9: Grade 9 Mathematics</option>
             <option>ENG-10: Grade 10 English</option>
             <option>PHY-11: Grade 11 Physics</option>
             <option>CHEM-12: Grade 12 Chemistry</option>
             <option>BIO-11: Grade 11 Biology</option>
             <option>HIST-10: Grade 10 History</option>
           </select>
        </div>

        <table className="w-full text-left">
           <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
             <tr>
               <th className="px-8 py-5">Student Identity</th>
               <th className="px-6 py-5">Quarter 1 (0-100)</th>
               <th className="px-6 py-5">Quarter 2 (0-100)</th>
               <th className="px-6 py-5">Average</th>
               <th className="px-8 py-5 text-right">Action</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-slate-100 italic text-sm">
             <EntryRow name="Jonathan Smith" id="2023-9941" sem1="85" sem2="91" avg="88" />
             <EntryRow name="Sarah Connor" id="2023-9942" sem1="72" sem2="76" avg="74" />
             <EntryRow name="Michael Scott" id="2023-9943" sem1="40" sem2="50" avg="45" />
             <EntryRow name="Pam Beesly" id="2023-9944" sem1="75" sem2="81" avg="78" />
           </tbody>
        </table>
        
        <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-end">
           <button className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black text-sm tracking-tight shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all">
             SUBMIT FOR APPROVAL
           </button>
        </div>
      </div>
    </div>
  );
}

function EntryRow({ name, id, sem1, sem2, avg }: any) {
  return (
    <tr className="group hover:bg-slate-50/50 transition-all">
      <td className="px-8 py-5">
        <p className="font-bold text-slate-800">{name}</p>
        <p className="text-[10px] font-bold text-slate-400">ID: {id}</p>
      </td>
      <td className="px-6 py-5">
        <input 
        title="quarter 1 score"
          type="number" 
          min="0"
          max="100"
          defaultValue={sem1}
          className="w-20 bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm font-bold text-indigo-600 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
        />
      </td>
      <td className="px-6 py-5">
        <input 
        title="quarter 2 score"
          type="number" 
          min="0"
          max="100"
          defaultValue={sem2}
          className="w-20 bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm font-bold text-violet-600 focus:ring-2 focus:ring-violet-500 outline-none transition-all"
        />
      </td>
      <td className="px-6 py-5">
        <span className="font-black text-emerald-600 text-lg">{avg}/100</span>
      </td>
      <td className="px-8 py-5 text-right">
        <button className="text-[10px] font-black text-slate-400 hover:text-indigo-600 uppercase tracking-widest transition-colors flex items-center gap-1 ml-auto">
          EDIT <ChevronRight size={14} />
        </button>
      </td>
    </tr>
  );
}
