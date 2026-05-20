import { Link2, AlertCircle, CheckCircle, XCircle } from "lucide-react";

export default function AdminLinkRequests() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Parent-Student Linkage
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Relational Registry</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm flex items-center justify-between group h-fit hover:border-indigo-100 transition-all">
            <div className="flex items-center gap-10">
              <div className="flex relative items-center">
                 <div className="w-14 h-14 rounded-full bg-slate-100 border-4 border-white shadow-sm flex items-center justify-center font-bold text-slate-400">P</div>
                 <div className="w-14 h-14 rounded-full bg-slate-100 border-4 border-white shadow-sm -ml-6 flex items-center justify-center font-bold text-slate-400">S</div>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white rounded-full p-1 border-2 border-white">
                    <Link2 size={12} />
                 </div>
              </div>
              <div className="space-y-1">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">REQUESTED JUN 12, 2026</p>
                 <h4 className="text-xl font-black text-slate-900 tracking-tight">Smith, Robert <span className="text-slate-300 font-medium">↔</span> Smith Jr, John</h4>
                 <div className="flex items-center gap-3">
                   <p className="text-xs text-slate-500 font-medium italic">Relationship: Legal Guardian</p>
                   <div className="w-1 h-1 bg-slate-200 rounded-full" />
                   <p className="text-xs text-indigo-600 font-bold">Awaiting Verification</p>
                 </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
               <button type="button" className="px-6 py-3 border border-slate-200 rounded-2xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2">
                 <AlertCircle size={16} /> Details
               </button>
               <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Reject link request"
                  title="Reject link request"
                  className="p-3 bg-red-50 text-red-600 rounded-2xl hover:bg-red-100 transition-all border border-red-100"><XCircle size={20} /></button>
                <button
                  type="button"
                  aria-label="Approve link request"
                  title="Approve link request"
                  className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl hover:bg-emerald-100 transition-all border border-emerald-100"><CheckCircle size={20} /></button>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
