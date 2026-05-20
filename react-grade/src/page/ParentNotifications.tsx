import React from "react";
import { Bell, Shield, Calendar, Award, MessageSquare } from "lucide-react";

export default function ParentNotifications() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Guardian Alerts</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm">Institutional Updates</p>
        </div>
      </div>

      <div className="space-y-4">
        <NotificationItem icon={<Award />} title="Grade Update: AP Physics" desc="A new grade has been published for John Jr. View the final result in the grades portal." time="2h ago" />
        <NotificationItem icon={<Shield />} title="Security: New Device Login" desc="Your account was accessed from a new browser session in Dublin, Ireland." time="Yesterday" />
        <NotificationItem icon={<MessageSquare />} title="Message from Teacher" desc="Ms. Sarah Jenkins sent a message regarding the upcoming final project deadline." time="2 days ago" />
        <NotificationItem icon={<Calendar />} title="Event: Parent-Teacher Nexus" desc="Invitation to the annual parent-teacher conference. Please RSVP via the portal link." time="Jun 15" />
      </div>
    </div>
  );
}

function NotificationItem({ icon, title, desc, time }: any) {
  return (
    <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm flex items-start gap-8 group hover:border-indigo-100 transition-all cursor-pointer">
      <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
        {React.cloneElement(icon, { size: 24 })}
      </div>
      <div className="flex-1 space-y-1">
        <div className="flex justify-between items-center">
          <h4 className="text-lg font-black text-slate-900 tracking-tight">{title}</h4>
          <span className="text-[9px] font-black uppercase text-slate-400">{time}</span>
        </div>
        <p className="text-sm font-medium text-slate-500 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
