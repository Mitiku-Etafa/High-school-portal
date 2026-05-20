import React from "react";
import { BarChart2, PieChart, TrendingUp, Activity, Globe, Zap } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RePie, Pie, Cell } from "recharts";

const VOLUME_DATA = [
  { day: "Mon", requests: 4000, latency: 2400 },
  { day: "Tue", requests: 3000, latency: 1398 },
  { day: "Wed", requests: 2000, latency: 9800 },
  { day: "Thu", requests: 2780, latency: 3908 },
  { day: "Fri", requests: 1890, latency: 4800 },
  { day: "Sat", requests: 2390, latency: 3800 },
  { day: "Sun", requests: 3490, latency: 4300 },
];

const DEVICE_DATA = [
  { name: "Mobile", value: 400 },
  { name: "Desktop", value: 300 },
  { name: "Tablet", value: 300 },
];

const COLORS = ["#4f46e5", "#06b6d4", "#8b5cf6"];

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 mb-2">Deep Intelligence</p>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Advanced Analytics Hub</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MiniAnalytics icon={<Globe />} label="Total Reach" value="1.2M" />
        <MiniAnalytics icon={<Zap />} label="Active Sessions" value="2.4k" />
        <MiniAnalytics icon={<Activity />} label="Error Rate" value="0.02%" />
        <MiniAnalytics icon={<TrendingUp />} label="Growth Index" value="+22%" />
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
           <h3 className="font-bold text-slate-800 mb-8">System Throughput (Requests/s)</h3>
           <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={VOLUME_DATA}>
                    <defs>
                       <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                       </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <YAxis hide />
                    <Tooltip cursor={{fill: '#f8fafc'}} />
                    <Area type="monotone" dataKey="requests" stroke="#4f46e5" fillOpacity={1} fill="url(#colorRequests)" strokeWidth={4} />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-8 flex flex-col">
           <div className="bg-slate-900 p-8 rounded-[40px] text-white flex-1 flex flex-col justify-center items-center text-center">
              <h4 className="font-bold mb-8">Device Distribution</h4>
              <div className="h-64 w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <RePie>
                       <Pie data={DEVICE_DATA} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                          {DEVICE_DATA.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                       </Pie>
                       <Tooltip />
                    </RePie>
                 </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-3 gap-4 w-full mt-8">
                 {DEVICE_DATA.map((item, index) => (
                    <div key={item.name}>
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{item.name}</p>
                       <p className="font-black text-lg">{item.value}</p>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function MiniAnalytics({ icon, label, value }: any) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
       <div className="w-12 h-12 rounded-2xl bg-slate-50 text-indigo-600 flex items-center justify-center mb-0 shrink-0">
          {React.cloneElement(icon, { size: 24 })}
       </div>
       <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
          <h4 className="text-xl font-black text-slate-800">{value}</h4>
       </div>
    </div>
  );
}
