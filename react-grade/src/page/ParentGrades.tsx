import React from "react";
import { FileText, Download, Award, ChevronRight } from "lucide-react";

export default function ParentGrades() {
   return (
      <div className="space-y-8">
         <div className="flex justify-between items-end border-b border-slate-200 pb-8">
            <div>
               <h1 className="text-4xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Academic Records: John Jr.</span>
               </h1>
               <p className="text-slate-500 font-medium text-sm">Student Performance</p>
            </div>
            <button className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-xl shadow-slate-200">
               <Download size={20} /> Download Latest Report
            </button>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <GradeSummaryCard subject="Grade 10 Mathematics" sem1={85} sem2={91} final={88} status="Excellent" color="emerald" />
            <GradeSummaryCard subject="Grade 10 English" sem1={72} sem2={76} final={74} status="Good" color="indigo" />
            <GradeSummaryCard subject="Grade 10 Biology" sem1={92} sem2={98} final={95} status="Excellent" color="emerald" />
            <GradeSummaryCard subject="Grade 10 History" sem1={80} sem2={84} final={82} status="Very Good" color="indigo" />
         </div>

         <div className="bg-white p-10 rounded-[48px] border border-slate-200 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-8">
               <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center">
                  <Award size={32} className="text-indigo-600" />
               </div>
               <div>
                  <h4 className="text-2xl font-black text-slate-900 tracking-tight">Overall Average: 84.75/100</h4>
                  <p className="text-slate-500 font-medium text-sm">2024-2025 Academic Year • Grade 10</p>
               </div>
            </div>
            <button className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">
               Full Analytics View
            </button>
         </div>
      </div>
   );
}

function GradeSummaryCard({ subject, sem1, sem2, final, status, color }: any) {
   return (
      <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm group hover:border-indigo-100 transition-all cursor-pointer">
         <div className="flex justify-between items-center mb-6">
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">PUBLISHED OCT 12</p>
            <span className={`px-2.5 py-1 text-[9px] font-black rounded-lg uppercase tracking-widest ${color === "emerald" ? "bg-emerald-50 text-emerald-600" : "bg-indigo-50 text-indigo-600"}`}>
               {status}
            </span>
         </div>
         <h4 className="text-2xl font-black text-slate-900 tracking-tight mb-6 group-hover:text-indigo-600 transition-colors">{subject}</h4>

         <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
               <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">SEM 1</p>
               <p className="text-xl font-black text-indigo-600">{sem1}/100</p>
            </div>
            <div className="text-center">
               <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">SEM 2</p>
               <p className="text-xl font-black text-violet-600">{sem2}/100</p>
            </div>
            <div className="text-center">
               <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">FINAL</p>
               <p className="text-xl font-black text-emerald-600">{final}/100</p>
            </div>
         </div>

         <div className="flex justify-between items-center pt-6 border-t border-slate-50">
            <span className="text-4xl font-black italic text-emerald-600">{final}/100</span>
            <button className="text-[10px] font-black uppercase text-indigo-600 flex items-center gap-1 group-hover:underline">
               VIEW DETAILS <ChevronRight size={14} />
            </button>
         </div>
      </div>
   );
}
