import React from "react";
import { Award, FileText, TrendingUp, AlertCircle, ChevronLeft, Download } from "lucide-react";

export default function GradeDetails() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <button className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest hover:text-indigo-600 transition-colors">
           <ChevronLeft size={14} /> Back to Subjects
        </button>
        <button className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">
          <Download size={20} />
          Digital Report Card
        </button>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 space-y-8">
           <div className="bg-white p-12 rounded-[48px] border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-[-20px] right-[-20px] w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-50" />
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                 <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase text-indigo-600 tracking-widest">COMP-9 • COMPUTER SCIENCE</p>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tighter">AP Computer Science A</h2>
                    <div className="flex gap-4">
                       <span className="text-xs font-bold text-slate-400">Term: Quarter 1</span>
                       <span className="text-xs font-bold text-slate-400">•</span>
                       <span className="text-xs font-bold text-slate-400">Teacher: Ms. Sarah Jenkins</span>
                    </div>
                 </div>
                 <div className="flex flex-col items-center">
                    <div className="w-24 h-24 bg-indigo-600 text-white rounded-[32px] flex items-center justify-center font-black text-4xl shadow-2xl shadow-indigo-200 rotate-6">
                       A
                    </div>
                    <span className="mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">FINAL GRADE</span>
                 </div>
              </div>
           </div>

           <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-10 py-6 border-b border-slate-50 bg-slate-50/30">
                 <h3 className="font-black text-slate-800 text-sm uppercase tracking-tight italic">Score Breakdown</h3>
              </div>
              <div className="p-10 space-y-8">
                 <ScoreComponent label="Term Project" weight="40%" score="98" color="indigo" />
                 <ScoreComponent label="Final Examination" weight="40%" score="88" color="indigo" />
                 <ScoreComponent label="Continuous Assessment" weight="20%" score="95" color="indigo" />
              </div>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-8">
           <div className="bg-slate-900 p-10 rounded-[48px] text-white space-y-8">
              <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center">
                 <TrendingUp size={32} className="text-indigo-400" />
              </div>
              <div className="space-y-2">
                 <h4 className="text-2xl font-black italic tracking-tighter">Performance Context</h4>
                 <p className="text-slate-400 text-sm leading-relaxed">Your score is in the top 5% of the 32 students enrolled in this class.</p>
              </div>
              <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                 <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Class Average</p>
                 <h4 className="text-3xl font-black tracking-tight">84% Average</h4>
              </div>
           </div>

           <div className="bg-amber-50 p-8 rounded-[40px] border border-amber-100 flex items-start gap-4">
              <AlertCircle size={24} className="text-amber-600 shrink-0" />
              <p className="text-xs font-bold text-amber-900 leading-relaxed uppercase tracking-widest">
                This record was officially published by the school on June 12, 2026.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}

function ScoreComponent({ label, weight, score, color }: any) {
  return (
    <div className="space-y-4">
       <div className="flex justify-between items-end">
          <div>
             <p className="text-lg font-black text-slate-800 tracking-tight">{label}</p>
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Weight: {weight}</p>
          </div>
          <p className="text-2xl font-black text-indigo-600 tracking-tighter">{score}<span className="text-slate-300 text-sm">/100</span></p>
       </div>
       <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${score}%` }} />
       </div>
    </div>
  );
}
