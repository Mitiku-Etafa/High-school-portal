import React from "react";
import { UserPlus, ShieldCheck, Mail, Lock, ChevronRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function ParentRegistration() {
  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-[#F8FAFC] p-6 font-sans">
      <div className="w-full max-w-2xl space-y-8">
        <Link to="/login" className="inline-flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-indigo-600 transition-all">
          <ArrowLeft size={14} /> Back to Terminal
        </Link>
        
        <div className="bg-white p-16 rounded-[60px] border border-slate-200 shadow-2xl space-y-12 h-fit">
           <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-indigo-600 text-white rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-indigo-100">
                 <UserPlus size={40} />
              </div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter italic">Guardian Enrollment</h2>
              <p className="text-slate-500 font-medium px-4">Initialize your dashboard to monitor student performance, attendance, and financial standing.</p>
           </div>

           <div className="grid grid-cols-2 gap-8">
              <InputField label="Guardian Full Name" placeholder="e.g. Robert Smith" />
              <InputField label="Student Identification ID" placeholder="e.g. 2026-CS-9941" />
              <div className="col-span-2">
                 <InputField label="Contact Email" placeholder="robert@prowork.com" />
              </div>
              <InputField label="Master Password" type="password" placeholder="••••••••" />
              <InputField label="Confirm Password" type="password" placeholder="••••••••" />
           </div>

           <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-start gap-4">
              <ShieldCheck size={20} className="text-indigo-600 shrink-0 mt-1" />
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-loose">
                Note: Upon registration, an automated verification request will be dispatched to the Academic Registry and the student. Access will be provisioned within 12 hours.
              </p>
           </div>

           <button className="w-full bg-slate-900 text-white rounded-[32px] py-6 font-black text-sm tracking-tight shadow-2xl shadow-slate-200 hover:bg-slate-800 active:scale-95 transition-all flex items-center justify-center gap-2">
              FINALIZE REGISTRATION <ChevronRight size={20} />
           </button>
        </div>
      </div>
    </div>
  );
}

function InputField({ label, placeholder, type = "text" }: any) {
  return (
    <div className="space-y-2">
       <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">{label}</label>
       <input 
         type={type}
         placeholder={placeholder}
         className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4.5 text-sm font-bold focus:ring-4 focus:ring-indigo-100 transition-all outline-none"
       />
    </div>
  );
}
