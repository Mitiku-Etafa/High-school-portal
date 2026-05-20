import React from "react";
import { Calendar, Clock, BookOpen, MapPin, ChevronRight } from "lucide-react";

export default function ClassSchedule() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Class Schedule
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Class Timetable</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {["MON", "TUE", "WED", "THU", "FRI"].map((day, idx) => (
          <div key={day} className={`p-4 rounded-2xl text-center font-black text-sm tracking-widest transition-all cursor-pointer ${idx === 0 ? "bg-indigo-600 text-white shadow-xl shadow-indigo-100" : "bg-white border border-slate-200 text-slate-400 hover:bg-slate-50"}`}>
            {day}
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <ScheduleItem time="08:30 - 09:30" course="Mathematics" prof="Mr. Johnson" room="Room 101" color="indigo" />
        <ScheduleItem time="09:45 - 10:45" course="English" prof="Ms. Williams" room="Room 102" color="emerald" />
        <ScheduleItem time="11:00 - 12:00" course="Physics" prof="Mr. Davis" room="Lab 201" color="amber" />
        <ScheduleItem time="13:30 - 14:30" course="Chemistry" prof="Ms. Brown" room="Lab 202" color="slate" />
      </div>
    </div>
  );
}

function ScheduleItem({ time, course, prof, room, color }: any) {
  const colors: any = {
    indigo: "border-indigo-600 bg-indigo-50/10",
    emerald: "border-emerald-500 bg-emerald-50/10",
    amber: "border-amber-500 bg-amber-50/10",
    slate: "border-slate-400 bg-slate-50/10",
  };
  return (
    <div className={`p-8 rounded-[32px] border-l-8 bg-white shadow-sm border py-6 flex items-center justify-between group hover:shadow-md transition-all ${colors[color]}`}>
      <div className="flex items-center gap-8">
        <div className="w-32">
          <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Time Slot</p>
          <p className="text-sm font-bold text-slate-800 flex items-center gap-2"><Clock size={14} className="text-indigo-600" /> {time}</p>
        </div>
        <div className="w-px h-10 bg-slate-100" />
        <div>
          <h4 className="text-xl font-black text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">{course}</h4>
          <p className="text-xs text-slate-500 font-medium">Teacher: {prof}</p>
        </div>
      </div>
      <div className="flex items-center gap-10">
        <div className="text-right">
           <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Location</p>
           <p className="text-xs font-bold text-slate-700 flex items-center gap-1 justify-end"><MapPin size={14} /> {room}</p>
        </div>
        <button
        aria-label="View document"
        title="View document"
         className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-indigo-600 group-hover:text-white transition-all">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
