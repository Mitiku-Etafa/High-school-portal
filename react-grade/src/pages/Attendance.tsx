import React from "react";
import { CalendarCheck, History, Info, ChevronRight } from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from "recharts";
import { cn } from "../lib/utils";

const ATTENDANCE_DATA = [
  { course: "Mathematics", percentage: 95 },
  { course: "English", percentage: 88 },
  { course: "Physics", percentage: 72 },
  { course: "Chemistry", percentage: 98 },
  { course: "Biology", percentage: 100 },
];

export default function Attendance() {
  return (
    <div className="space-y-8 h-full flex flex-col">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8">
         <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Attendance
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">My Attendance</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-indigo-600 text-white px-6 py-3 rounded-2xl flex flex-col items-end shadow-lg shadow-indigo-100">
            <span className="text-[10px] uppercase font-bold opacity-70">Overall Rate</span>
            <span className="text-2xl font-black leading-none">94.2%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
        {/* Chart View */}
        <div className="lg:col-span-8 bg-white border border-slate-200 p-8 rounded-2xl shadow-sm flex flex-col h-full">
          <div className="flex justify-between items-center mb-12">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Attendance by Subject</h4>
            <div className="flex gap-4 text-[10px] font-bold uppercase">
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-red-500 rounded"></div> Needs Improvement (&lt;75%)</div>
              <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-indigo-600 rounded"></div> Good</div>
            </div>
          </div>
          <div className="flex-1 min-h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ATTENDANCE_DATA} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis 
                  dataKey="course" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                  width={140}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }} 
                />
                <Bar dataKey="percentage" barSize={32} radius={[0, 4, 4, 0]}>
                  {ATTENDANCE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.percentage < 75 ? "#ef4444" : "#4f46e5"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Action Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm flex flex-col justify-between aspect-square lg:aspect-auto">
             <CalendarCheck className="text-indigo-600 mb-6" size={48} strokeWidth={1.5} />
             <div>
               <p className="text-[10px] font-bold uppercase text-slate-400 mb-1 tracking-widest">Status</p>
               <h4 className="text-2xl font-black text-slate-900">Good Standing</h4>
               <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                 Keep up the good attendance! Remember to come to class on time.
               </p>
             </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl space-y-4">
            <h5 className="text-[10px] uppercase font-bold text-indigo-700 flex items-center gap-2 tracking-widest">
              <Info size={14} /> School Policy
            </h5>
            <p className="text-xs text-indigo-900 leading-relaxed font-medium">
              Attendance below 75% in any subject may affect your ability to take final exams.
            </p>
          </div>

          <button className="w-full flex items-center justify-between px-8 py-5 bg-white border border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
            View Attendance History
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
