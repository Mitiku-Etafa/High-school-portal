import { CreditCard, Search, UserCheck, ShieldOff, Filter } from "lucide-react";

export default function AdminIdManagement() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            ID & Credential Management
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Security Infrastructure</p>
        </div>
      </div>

      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex gap-4 bg-slate-50/50">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input type="text" placeholder="Search by National ID or Institutional ID..." className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-4 py-3.5 text-sm outline-none shadow-sm shadow-slate-100" />
          </div>
          <button type="button" className="px-6 py-3.5 border border-slate-200 rounded-xl font-bold text-xs text-slate-600 bg-white flex items-center gap-2 hover:bg-slate-50 transition-all">
            <Filter size={16} /> Filters
          </button>
        </div>

        <div className="divide-y divide-slate-50">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-8 flex items-center justify-between group transition-all hover:bg-slate-50/50">
              <div className="flex items-center gap-6">
                <div className="w-16 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white relative overflow-hidden group-hover:bg-indigo-600 transition-colors">
                  <CreditCard size={20} className="relative z-10" />
                  <div className="absolute top-0 right-0 w-1/2 h-full bg-white/10 skew-x-[-20deg] translate-x-4" />
                </div>
                <div>
                  <h4 className="text-lg font-black text-slate-900 tracking-tight">Jonathan Davis v{i}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID: 2023-F-00{i}</span>
                    <div className="w-1 h-1 bg-slate-200 rounded-full" />
                    <span className="text-xs text-emerald-500 font-bold">Active Shield</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                 <button
                    type="button"
                    aria-label="Verify ID"
                   title="Verify ID"
                  className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"><UserCheck size={20} /></button>
                 <button
                 type="button"
                 aria-label="Revoke ID"
                   title="Revoke ID"
                  className="p-3 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"><ShieldOff size={20} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
