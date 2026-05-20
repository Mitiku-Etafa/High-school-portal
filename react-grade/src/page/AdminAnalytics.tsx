import React from "react";
import { MousePointer2, Clock, Zap } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { motion, easeOut } from "motion/react";
import { cn } from "../lib/utils";

const DATA = [
  { month: "Jan", users: 1200, growth: 12 },
  { month: "Feb", users: 1500, growth: 15 },
  { month: "Mar", users: 1800, growth: 18 },
  { month: "Apr", users: 2200, growth: 22 },
  { month: "May", users: 2840, growth: 25 },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } }
};

export default function AdminAnalytics() {
  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-10 p-2"
    >
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            System Analytics
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Intelligence Engine</p>
        </div>
        
        <div className="flex gap-3">
            <button type="button" className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
                Download Report
            </button>
            <button type="button" className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                Live View
            </button>
        </div>
      </div>

      {/* Analytics Hero Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AnalyticsCard label="User Conversion" value="78.2%" trend="+4.5%" icon={<MousePointer2 />} color="indigo" />
        <AnalyticsCard label="Uptime Reliability" value="99.98%" trend="Optimal" icon={<Zap />} color="emerald" />
        <AnalyticsCard label="Avg. Response" value="12ms" trend="-2ms" icon={<Clock />} color="violet" />
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Main Growth Chart */}
        <motion.div variants={item} className="col-span-12 lg:col-span-8 bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/40 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-full -mr-16 -mt-16 blur-3xl" />
          
          <div className="flex justify-between items-start mb-10 relative z-10">
            <div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">User Growth Index</h3>
              <p className="text-xs font-bold text-slate-400 mt-1">Monthly active node scaling</p>
            </div>
            <select title="past" className="bg-slate-50 border-none rounded-lg text-[10px] font-bold uppercase tracking-wider p-2 outline-none">
                <option>Last 5 Months</option>
                <option>Last Year</option>
            </select>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4f46e5" stopOpacity={1} />
                    <stop offset="100%" stopColor="#818cf8" stopOpacity={1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 'bold'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                <Tooltip 
                    cursor={{fill: '#f8fafc', radius: 12}} 
                    contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', padding: '12px'}}
                />
                <Bar dataKey="users" fill="url(#barGradient)" radius={[12, 12, 12, 12]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Secondary Gradient Chart */}
        <motion.div variants={item} className="col-span-12 lg:col-span-4 bg-slate-950 p-8 rounded-[40px] shadow-2xl shadow-slate-900/20 text-white flex flex-col">
          <div className="mb-8">
            <h3 className="text-xl font-black tracking-tight italic">Efficiency Gradient</h3>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Growth performance delta</p>
          </div>
          
          <div className="flex-1 min-h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DATA}>
                   <defs>
                      <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                   </defs>
                   <Tooltip 
                    contentStyle={{backgroundColor: '#0f172a', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff'}}
                   />
                   <Area 
                    type="stepAfter" 
                    dataKey="growth" 
                    stroke="#6366f1" 
                    strokeWidth={4} 
                    fill="url(#lineGrad)" 
                    dot={{fill: '#fff', stroke: '#6366f1', strokeWidth: 2, r: 4}}
                   />
                </AreaChart>
             </ResponsiveContainer>
          </div>

          <div className="mt-8 pt-8 border-t border-white/5">
            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                <span>Avg. Velocity</span>
                <span className="text-emerald-400">+18.4%</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function AnalyticsCard({ label, value, trend, icon, color }: any) {
  const themes: any = {
    indigo: "bg-indigo-50 text-indigo-600 shadow-indigo-100/50",
    emerald: "bg-emerald-50 text-emerald-600 shadow-emerald-100/50",
    violet: "bg-violet-50 text-violet-600 shadow-violet-100/50",
  };

  return (
    <motion.div 
      variants={item}
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-lg shadow-slate-200/30 group transition-all"
    >
      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform", themes[color])}>
        {React.cloneElement(icon, { size: 24, strokeWidth: 2.5 })}
      </div>
      
      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">{label}</p>
      
      <div className="flex items-end justify-between">
        <h4 className="text-3xl font-black text-slate-900 tracking-tighter tabular-nums">{value}</h4>
        <div className={cn(
            "px-2 py-1 rounded-lg text-[10px] font-black tracking-tight",
            trend.includes('+') || trend === 'Optimal' ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
        )}>
            {trend}
        </div>
      </div>
    </motion.div>
  );
}