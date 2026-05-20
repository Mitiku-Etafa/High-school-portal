import React from "react";
import { TrendingUp, Users, Activity, Globe, Map, MousePointer2 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

const DATA = [
  { name: "00:00", active: 240, cpu: 12 },
  { name: "04:00", active: 180, cpu: 8 },
  { name: "08:00", active: 1200, cpu: 45 },
  { name: "12:00", active: 2800, cpu: 82 },
  { name: "16:00", active: 2400, cpu: 65 },
  { name: "20:00", active: 900, cpu: 32 },
];

const RADAR_DATA = [
  { subject: 'Speed', A: 120, B: 110, fullMark: 150 },
  { subject: 'Reliability', A: 98, B: 130, fullMark: 150 },
  { subject: 'Security', A: 140, B: 130, fullMark: 150 },
  { subject: 'Scalability', A: 110, B: 100, fullMark: 150 },
  { subject: 'Support', A: 85, B: 90, fullMark: 150 },
];

export default function EnhancedAnalyticsDashboard() {
  return (
    <div className="space-y-8">
       <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Enhanced System Analytics</span>
          </h1>
        </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <AnalyticsStat label="Global Latency" value="18ms" change="-4%" icon={<Globe />} />
        <AnalyticsStat label="IOPS (Database)" value="12k" change="+12%" icon={<Activity />} />
        <AnalyticsStat label="Unique Visitors" value="48.2k" change="+8.2k" icon={<Users />} />
        <AnalyticsStat label="Event Throughput" value="1.2M/h" change="+15%" icon={<MousePointer2 />} />
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-9 bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm">
           <div className="flex justify-between items-center mb-10">
              <h3 className="text-lg font-black text-slate-900 tracking-tight">Node Load Factor</h3>
              <div className="flex gap-4">
                 <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" /> ACTIVE USERS
                 </div>
                 <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> CPU OVERHEAD
                 </div>
              </div>
           </div>
           <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <YAxis hide />
                    <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)'}} />
                    <Area type="monotone" dataKey="active" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.05} strokeWidth={4} />
                    <Area type="monotone" dataKey="cpu" stroke="#10b981" fill="#10b981" fillOpacity={0.05} strokeWidth={4} />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-3 bg-slate-900 p-8 rounded-[40px] text-white flex flex-col items-center">
           <h3 className="font-bold mb-10">System DNA</h3>
           <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <RadarChart cx="50%" cy="50%" outerRadius="80%" data={RADAR_DATA}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{fill: '#64748b', fontSize: 10, fontWeight: 'bold'}} />
                    <Radar name="Cluster A" dataKey="A" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.6} />
                 </RadarChart>
              </ResponsiveContainer>
           </div>
           <div className="mt-8 p-6 bg-white/5 border border-white/10 rounded-3xl w-full text-center">
              <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">Health Score</p>
              <h4 className="text-4xl font-black italic">98.2<span className="text-slate-500 text-lg">/100</span></h4>
           </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsStat({ label, value, change, icon }: any) {
  return (
    <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm relative overflow-hidden group">
       <div className="absolute top-[-10px] left-[-10px] w-20 h-20 bg-slate-50 rounded-full group-hover:scale-150 transition-transform duration-700" />
       <div className="relative z-10 flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
             {React.cloneElement(icon, { size: 24 })}
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
          <h4 className="text-2xl font-black text-slate-900 tracking-tighter">{value}</h4>
          <span className="text-[10px] font-bold text-emerald-600 mt-1">{change}</span>
       </div>
    </div>
  );
}
