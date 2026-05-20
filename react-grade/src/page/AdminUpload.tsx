import React from "react";
import { Upload, FileText, Database, ShieldCheck, ChevronRight } from "lucide-react";

export default function AdminUpload() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Bulk File Upload
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Data Ingestion</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 bg-white p-20 rounded-[60px] border-2 border-dashed border-slate-200 text-center flex flex-col items-center">
           <div className="w-24 h-24 bg-slate-950 text-white rounded-[32px] flex items-center justify-center mb-8 shadow-2xl">
              <Database size={40} />
           </div>
           <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-4 italic">Protocol Upload Engine</h3>
           <p className="text-slate-500 max-w-sm mb-12 text-sm font-medium leading-relaxed">
             Securely ingest student records, bulk grading sheets, and departmental datasets. Max payload 250MB.
           </p>
           <button className="px-12 py-5 bg-indigo-600 text-white rounded-3xl font-black tracking-tight hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-100 scale-110 active:scale-100">
             INITIALIZE STREAM
           </button>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
           <div className="bg-emerald-600 p-8 rounded-[40px] text-white space-y-4">
              <ShieldCheck size={32} />
              <h4 className="text-xl font-bold">Safety Scanned</h4>
              <p className="text-emerald-100 text-[10px] font-bold uppercase tracking-widest italic opacity-80 leading-relaxed">
                All uploads pass through our proprietary malware & checksum validation layer before hitting the database.
              </p>
           </div>
           
           <div className="bg-slate-50 p-8 rounded-[40px] border border-slate-100">
              <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-6">Recent History</h4>
              <div className="space-y-4">
                 <HistoryItem name="GRADES_Q1_FINAL.csv" size="4.2MB" date="2h ago" />
                 <HistoryItem name="STUDENT_IDS_MASTER.xlsx" size="1.8MB" date="Yesterday" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function HistoryItem({ name, size, date }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 group cursor-pointer hover:border-indigo-100 transition-all">
       <div className="flex items-center gap-3">
          <FileText size={20} className="text-slate-300 group-hover:text-indigo-600 transition-colors" />
          <div className="text-left">
             <p className="text-xs font-bold text-slate-800 truncate w-32">{name}</p>
             <p className="text-[10px] font-bold text-slate-400">{size}</p>
          </div>
       </div>
       <span className="text-[10px] font-black uppercase text-slate-300 group-hover:text-indigo-400">{date}</span>
    </div>
  );
}
