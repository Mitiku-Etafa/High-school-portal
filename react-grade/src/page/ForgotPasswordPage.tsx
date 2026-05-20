import React from "react";
import { KeyRound, Mail, ArrowLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-[#F8FAFC] p-6">
      <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <Link to="/login" className="inline-flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-indigo-600 transition-all group">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Terminal
        </Link>
        
        <div className="bg-white p-12 rounded-[48px] border border-slate-200 shadow-2xl space-y-8">
           <div className="text-center space-y-2">
              <div className="w-20 h-20 bg-indigo-600 rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-indigo-100 rotate-12">
                 <KeyRound size={40} className="text-white" />
              </div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tighter italic">Identity Recovery</h2>
              <p className="text-slate-400 text-sm font-medium px-4">Enter your institutional email to begin the credential reset protocol.</p>
           </div>

           <div className="space-y-6">
              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Official ID Email</label>
                 <div className="relative">
                    <Mail size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" />
                    <input 
                      type="email" 
                      placeholder="e.g. name@school.edu" 
                      className="w-full bg-slate-50 border-none rounded-3xl pl-14 pr-6 py-4.5 text-sm font-bold focus:ring-4 focus:ring-indigo-100 transition-all outline-none"
                    />
                 </div>
              </div>

              <button className="w-full bg-slate-900 text-white rounded-3xl py-5 font-black text-sm tracking-tight shadow-xl shadow-slate-200 hover:bg-slate-800 active:scale-95 transition-all flex items-center justify-center gap-2">
                 SEND RESET INSTRUCTIONS <ChevronRight size={18} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
