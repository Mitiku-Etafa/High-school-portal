import { AlertCircle, Search } from "lucide-react";

export default function AdminAppeals() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Student Appeals
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Grade Review Petitions</p>
        </div>
        <div className="bg-amber-50 text-amber-600 px-4 py-2 rounded-xl text-[10px] font-bold flex items-center gap-2 border border-amber-100">
           <AlertCircle size={14} /> 5 URGENT APPEALS
        </div>
      </div>

      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-100 flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input type="text" placeholder="Filter appeals by Student ID or Course..." className="w-full bg-slate-50 border-none rounded-xl pl-12 pr-4 py-3.5 text-sm outline-none" />
          </div>
          <select
          title="Filter by appeal status"
           className="bg-slate-50 border-none rounded-xl px-4 py-3.5 text-xs font-bold text-slate-600 outline-none">
            <option>All Status</option>
            <option>Pending</option>
            <option>Reviewed</option>
          </select>
        </div>

        <div className="divide-y divide-slate-50">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-8 flex items-start justify-between hover:bg-slate-50 transition-all cursor-pointer group">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                  JS
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID: 2023-99{i} • CS-40{i}</p>
                  <h4 className="text-lg font-black text-slate-900 tracking-tight">Grade Re-evaluation Request</h4>
                  <p className="text-sm text-slate-500 italic max-w-xl">"The final exam score doesn't reflect my continuous assessment results. Requesting a manual sanity check on the AI grading."</p>
                </div>
              </div>
              <div className="flex gap-3">
                 <button type="button" className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-[10px] font-bold uppercase transition-all hover:bg-emerald-100 border border-emerald-100">Approve</button>
                 <button type="button" className="px-4 py-2 bg-red-50 text-red-600 rounded-xl text-[10px] font-bold uppercase transition-all hover:bg-red-100 border border-red-100">Dismiss</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
