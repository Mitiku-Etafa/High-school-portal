import React from "react";
import { Settings, Shield, Bell, Database, Globe, Sliders } from "lucide-react";
import { cn } from "../lib/utils";

export default function AdminSettings() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Core Admin Settings
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">System Control</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-4 space-y-4">
           <SettingsNav icon={<Shield />} label="Security & Auth" active />
           <SettingsNav icon={<Database />} label="Database Engine" />
           <SettingsNav icon={<Bell />} label="Push Notifications" />
           <SettingsNav icon={<Globe />} label="Network Access" />
           <SettingsNav icon={<Sliders />} label="Advanced Config" />
        </div>

        <div className="col-span-12 lg:col-span-8 bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm space-y-10">
           <div className="space-y-6">
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Authentication Protocol</h3>
              <div className="space-y-4">
                 <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <div>
                       <p className="font-bold text-slate-800">Two-Factor Authentication</p>
                       <p className="text-xs text-slate-500 mt-1">Enforce biometric or OTP for all admin sessions.</p>
                    </div>
                    <div className="w-12 h-6 bg-indigo-600 rounded-full p-1 flex justify-end">
                       <div className="w-4 h-4 bg-white rounded-full shadow-lg" />
                    </div>
                 </div>
                 <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <div>
                       <p className="font-bold text-slate-800">IP Whitelisting</p>
                       <p className="text-xs text-slate-500 mt-1">Restricts access to school-approved network nodes.</p>
                    </div>
                    <div className="w-12 h-6 bg-slate-200 rounded-full p-1">
                       <div className="w-4 h-4 bg-white rounded-full shadow-lg" />
                    </div>
                 </div>
              </div>
           </div>

           <div className="pt-10 border-t border-slate-100 flex justify-end gap-4">
              <button className="px-8 py-3.5 border border-slate-200 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all uppercase text-xs tracking-widest">Discard Changes</button>
              <button className="px-8 py-3.5 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 uppercase text-xs tracking-widest">Save System State</button>
           </div>
        </div>
      </div>
    </div>
  );
}

function SettingsNav({ icon, label, active }: any) {
  return (
    <button className={cn(
      "w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-sm transition-all",
      active ? "bg-indigo-600 text-white shadow-xl shadow-indigo-100" : "text-slate-500 hover:bg-white hover:text-slate-900 border border-transparent hover:border-slate-100"
    )}>
      {React.cloneElement(icon, { size: 20 })}
      {label}
    </button>
  );
}
