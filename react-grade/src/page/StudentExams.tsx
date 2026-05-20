import React from "react";
import { FileText, Clock, ShieldCheck, AlertCircle, Play, ChevronRight } from "lucide-react";

export default function StudentExams() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Exams
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Exam Schedule</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <ExamCard 
           title="Mathematics Midterm Exam" 
           course="MATH-10: Grade 10 Mathematics" 
           date="Oct 24, 2025" 
           time="09:00 - 11:00"
           status="Upcoming" 
           icon={<ShieldCheck />}
         />
         <ExamCard 
           title="Physics Midterm Exam" 
           course="PHY-10: Grade 10 Physics" 
           date="Oct 26, 2025" 
           time="14:00 - 16:00"
           status="Upcoming" 
           icon={<Clock />}
         />
      </div>

      <div className="bg-amber-50 p-10 rounded-[48px] border border-amber-100 flex items-start gap-8">
         <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-amber-600 shadow-sm shrink-0">
            <AlertCircle size={32} />
         </div>
         <div className="space-y-2">
            <h4 className="text-xl font-black text-amber-900 tracking-tight italic">Exam Reminder</h4>
            <p className="text-sm font-medium text-amber-800 leading-relaxed max-w-3xl">
              Make sure to study well for your upcoming exams. Remember to bring your student ID, pens, pencils, and any other required materials. 
              Arrive 15 minutes early to your exam room. Good luck!
            </p>
         </div>
      </div>
    </div>
  );
}

function ExamCard({ title, course, date, time, status, icon }: any) {
  return (
    <div className="bg-white p-10 rounded-[48px] border border-slate-200 shadow-sm group hover:border-indigo-100 hover:shadow-xl transition-all cursor-pointer">
       <div className="flex justify-between items-start mb-10">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-[28px] flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-inner">
             {React.cloneElement(icon, { size: 32 })}
          </div>
          <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${status === "Upcoming" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-400"}`}>
             {status}
          </span>
       </div>
       
       <div className="space-y-2">
          <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest italic">{course}</p>
          <h4 className="text-2xl font-black text-slate-900 tracking-tight uppercase leading-tight group-hover:text-indigo-600 transition-colors">{title}</h4>
       </div>

       <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-50 pt-8">
          <div>
             <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Assigned Date</p>
             <p className="text-sm font-bold text-slate-900 flex items-center gap-2"><Clock size={14} className="text-indigo-400" /> {date}</p>
          </div>
          <div className="text-right">
             <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Time Slot</p>
             <p className="text-sm font-bold text-slate-900">{time}</p>
          </div>
       </div>

       <div className="mt-8 pt-8 flex justify-center">
          <button className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${status === "Upcoming" ? "bg-slate-900 text-white hover:bg-slate-800 shadow-xl shadow-slate-200 active:scale-95" : "bg-slate-50 text-slate-300 cursor-not-allowed"}`}>
             {status === "Upcoming" ? <>VIEW DETAILS <ChevronRight size={14} /></> : "NOT YET AVAILABLE"}
          </button>
       </div>
    </div>
  );
}
