import React from "react";
import { UserPlus, Shield, Mail, Lock } from "lucide-react";

export default function AdminAddAdmin() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <div className="w-16 h-16 bg-indigo-600 text-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-100">
          <Shield size={32} />
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Provision Administrative Account</h2>
        <p className="text-slate-500 font-medium mt-2">Create a new system administrator with elevated privileges.</p>
      </div>

      <div className="bg-white p-10 rounded-[32px] border border-slate-200 shadow-sm space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">First Name</label>
            <input type="text" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all" placeholder="John" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Last Name</label>
            <input type="text" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all" placeholder="Doe" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Official Email</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input type="email" className="w-full bg-slate-50 border-none rounded-xl pl-12 pr-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all" placeholder="admin@school.edu" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Security Clearance</label>
          <select 
          title="option"
           className="w-full bg-slate-50 border-none rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all">
            <option>Level 1: Read-Only</option>
            <option>Level 2: Moderator</option>
            <option>Level 3: Super Admin</option>
          </select>
        </div>

        <button className="w-full bg-indigo-600 text-white rounded-2xl py-4 font-black tracking-tight shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-2">
          <UserPlus size={18} />
          Create Admin Session
        </button>
      </div>
    </div>
  );
}
