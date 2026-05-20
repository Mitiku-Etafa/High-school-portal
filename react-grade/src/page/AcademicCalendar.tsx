import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

export default function AcademicCalendar() {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1
           className="text-4xl font-black text-indigo-600 tracking-tightest">
            Academic Calendar
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Institutional Schedule</p>
        </div>
        <div className="flex gap-2">
          <button type="button" title="Previous month" className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition-all"><ChevronLeft size={20} /></button>
          <button type="button" className="px-6 py-2 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-widest">May 2026</button>
          <button type="button" title="Next month" className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition-all"><ChevronRight size={20} /></button>
        </div>
      </div>

      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden p-8">
        <div className="grid grid-cols-7 gap-px bg-slate-100 border border-slate-100 rounded-2xl overflow-hidden">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
            <div key={day} className="bg-slate-50 p-4 text-center text-[10px] font-black uppercase text-slate-400 tracking-widest">
              {day}
            </div>
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={`empty-${i}`} className="bg-white p-4 h-32 opacity-20" />
          ))}
          {days.map(day => (
            <div key={day} className={cn(
              "bg-white p-4 h-32 border-t border-l border-slate-50 transition-all hover:bg-slate-50 cursor-pointer group",
              day === 11 && "bg-indigo-50"
            )}>
              <span className={cn(
                "text-sm font-bold",
                day === 11 ? "text-indigo-600" : "text-slate-900"
              )}>{day}</span>
              {day === 11 && (
                <div className="mt-2 p-2 bg-indigo-600 text-white text-[9px] font-bold rounded-lg leading-tight">
                  Final Exam Period Begins
                </div>
              )}
              {day === 25 && (
                <div className="mt-2 p-2 bg-emerald-500 text-white text-[9px] font-bold rounded-lg leading-tight">
                  Semester End
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
