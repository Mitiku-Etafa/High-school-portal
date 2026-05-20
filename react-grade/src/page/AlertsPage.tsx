import React from "react";
import { Bell, AlertTriangle, Info, CheckCircle, Clock } from "lucide-react";

export default function AlertsPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 mb-2">System Notifications</p>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Alert Center</h2>
        </div>
      </div>

      <div className="space-y-4">
        <AlertCard 
          icon={<AlertTriangle />} 
          type="urgent" 
          title="Security Protocol Breach: Unauthorized Login Attempt" 
          desc="Our firewall detected multiple failed attempts on the admin portal from an unknown node in Eastern Europe."
          time="12m ago"
        />
        <AlertCard 
          icon={<Info />} 
          type="info" 
          title="Information: Term 1 Grade Entry Deadline" 
          desc="Final grade entries for all high school classes will close in 72 hours. Automated reminders sent to teachers."
          time="2h ago"
        />
        <AlertCard 
          icon={<CheckCircle />} 
          type="success" 
          title="System Success: Automated Backup Core-01" 
          desc="The nightly database snapshot was successfully moved to archival storage without any integrity issues."
          time="6h ago"
        />
        <AlertCard 
          icon={<Clock />} 
          type="warning" 
          title="Maintenance Alert: System Latency Expected" 
          desc="Network routing updates scheduled for 02:00 UTC might cause intermittent connectivity issues for users."
          time="12h ago"
        />
      </div>
    </div>
  );
}

function AlertCard({ icon, type, title, desc, time }: any) {
  const styles: any = {
    urgent: "bg-red-50 border-red-100 text-red-600",
    info: "bg-indigo-50 border-indigo-100 text-indigo-600",
    success: "bg-emerald-50 border-emerald-100 text-emerald-600",
    warning: "bg-amber-50 border-amber-100 text-amber-600",
  };

  return (
    <div className={`p-8 rounded-[32px] border ${styles[type]} flex items-start gap-8 shadow-sm group transition-all hover:-translate-y-1`}>
       <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-110">
          {React.cloneElement(icon, { size: 28 })}
       </div>
       <div className="space-y-1 flex-1">
          <div className="flex justify-between items-center">
             <span className="text-[9px] font-black uppercase tracking-widest opacity-70 italic">{type} alert</span>
             <span className="text-[10px] font-bold opacity-60 flex items-center gap-1"><Clock size={12} /> {time}</span>
          </div>
          <h4 className="text-xl font-black tracking-tight mb-2">{title}</h4>
          <p className="text-sm font-medium opacity-80 leading-relaxed max-w-4xl">{desc}</p>
       </div>
    </div>
  );
}
