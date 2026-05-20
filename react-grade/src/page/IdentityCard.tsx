import React from "react";
import { CreditCard, Shield, Download, MapPin, QrCode } from "lucide-react";

export default function IdentityCard() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Student ID
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">School Identification</p>
        </div>
        <button className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">
          <Download size={20} />
          Download Card
        </button>
      </div>

      <div className="flex flex-col items-center py-20">
         <div className="w-[450px] aspect-[1.6/1] bg-slate-900 rounded-[40px] shadow-2xl relative overflow-hidden text-white flex flex-col p-10 group cursor-crosshair">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-600/20 skew-x-[-20deg] translate-x-32 group-hover:translate-x-24 transition-transform duration-1000" />
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-500/10 blur-3xl" />
            
            <div className="flex justify-between items-start relative z-10">
               <Shield size={32} className="text-indigo-400" />
               <div className="text-right">
                  <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Student Identity</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Academic Year 2026</p>
               </div>
            </div>

            <div className="flex-1 flex items-center gap-10 mt-6 relative z-10">
               <div className="w-32 h-32 rounded-3xl bg-slate-800 border border-white/10 p-1">
                  <div className="w-full h-full bg-slate-700 rounded-2xl flex items-center justify-center font-black text-3xl text-slate-400 italic">JS</div>
               </div>
               <div className="space-y-1">
                  <h3 className="text-3xl font-black tracking-tighter">Jonathan Davis</h3>
                  <p className="text-sm font-bold text-slate-400">Grade 10 Student</p>
                  <div className="pt-4 flex flex-col gap-1">
                     <p className="text-[10px] font-black uppercase text-indigo-400 tracking-widest">Student ID</p>
                     <p className="font-mono text-lg font-black tracking-widest italic">2026-G10-9941</p>
                  </div>
               </div>
            </div>

            <div className="flex justify-between items-end relative z-10 pt-6">
               <div className="space-y-1">
                  <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest flex items-center gap-2">
                     <MapPin size={10} /> Main Campus • Room 101
                  </p>
               </div>
               <div className="w-14 h-14 bg-white rounded-xl p-1 shadow-lg shadow-black/50">
                  <QrCode className="w-full h-full text-slate-900" />
               </div>
            </div>
         </div>

         <div className="mt-12 p-8 bg-white rounded-[32px] border border-slate-200 shadow-sm max-w-lg text-center">
            <h4 className="text-lg font-black text-slate-900 tracking-tight mb-2">Student ID Required</h4>
            <p className="text-xs text-slate-500 font-medium leading-relaxed italic">Always carry your student ID for entry to the school, library, and exams. Keep this digital copy safe.</p>
         </div>
      </div>
    </div>
  );
}
