import React, { useEffect, useState } from "react";
import { Bell, AlertTriangle, Info, Clock } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface AlertItem {
  id: number;
  title: string;
  message: string;
  type: "info" | "warning" | "error";
  createdAt?: string;
}

export default function AlertsPage() {
  const { role } = useAuth();
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await fetch(`/api/alerts?role=${encodeURIComponent(role || "student")}`);
        if (res.ok) {
          const data = await res.json();
          setAlerts(Array.isArray(data) ? data : []);
        } else {
          setAlerts([]);
        }
      } catch (err) {
        console.error("Failed to fetch alerts:", err);
        setAlerts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAlerts();
  }, [role]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 mb-2">System Notifications</p>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Alert Center</h2>
        </div>
        <span className="text-xs font-bold text-slate-500">
          {alerts.length} alert{alerts.length === 1 ? "" : "s"}
        </span>
      </div>

      {loading ? (
        <div className="p-10 text-center text-slate-500 text-sm font-semibold">Loading system alerts...</div>
      ) : alerts.length === 0 ? (
        <div className="bg-white p-12 rounded-[32px] border border-slate-200 text-center space-y-2">
          <Bell size={28} className="mx-auto text-slate-400" />
          <h3 className="text-lg font-black text-slate-900">No Active System Alerts</h3>
          <p className="text-sm text-slate-500">There are currently no alerts for your role in the database.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {alerts.map((item) => {
            const cardType = item.type === "error" ? "urgent" : item.type;
            const icon = item.type === "error" ? <AlertTriangle /> : item.type === "warning" ? <Clock /> : <Info />;
            return (
              <AlertCard
                key={item.id}
                icon={icon}
                type={cardType}
                title={item.title}
                desc={item.message}
                time={item.createdAt ? new Date(item.createdAt).toLocaleString() : "Recent"}
              />
            );
          })}
        </div>
      )}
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
