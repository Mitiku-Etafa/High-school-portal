import React from "react";
import { Upload, FileText, CheckCircle, Database } from "lucide-react";
import { motion } from "motion/react";

export default function GradeUpload() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 mb-2">Teacher Grade Submission</p>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Massive Grade Ingestion</h2>
        </div>
      </div>

      <div className="max-w-4xl mx-auto py-20">
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-[60px] p-24 text-center flex flex-col items-center hover:border-indigo-400 transition-all hover:bg-slate-50/50 cursor-pointer group">
           <div className="w-24 h-24 bg-indigo-600 text-white rounded-[32px] flex items-center justify-center mb-8 shadow-2xl shadow-indigo-100 group-hover:scale-110 transition-transform">
              <Upload size={40} />
           </div>
           <h4 className="text-4xl font-black text-slate-900 tracking-tighter mb-4 italic">Drop Grade Manifest</h4>
           <p className="text-slate-500 max-w-sm mb-12 text-sm font-medium leading-relaxed">
             Securely upload .CSV or .XLSX containing StudentID and Final Marks. School validation will be applied in realtime.
           </p>
           <button className="px-12 py-5 bg-slate-900 text-white rounded-3xl font-black tracking-tight hover:bg-slate-800 transition-all shadow-2xl shadow-slate-200 active:scale-95">
             SELECT SYSTEM FILES
           </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
           <div className="p-8 bg-white rounded-[40px] border border-slate-200 shadow-sm flex items-start gap-6">
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0">
                 <FileText size={20} className="text-indigo-600" />
              </div>
              <div>
                 <h5 className="font-bold text-slate-900">Standard Schema</h5>
                 <p className="text-xs text-slate-500 mt-1">Download the pre-formatted CSV template for data consistency.</p>
                 <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mt-4 hover:underline">Get Template</button>
              </div>
           </div>
           
           <div className="p-8 bg-indigo-600 rounded-[40px] text-white flex items-start gap-6 shadow-xl shadow-indigo-100">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                 <Database size={20} />
              </div>
              <div>
                 <h5 className="font-bold">Automated Staging</h5>
                 <p className="text-indigo-100/70 text-xs mt-1 italic">Published records undergo a 12-hour quarantine for conflict resolution.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
