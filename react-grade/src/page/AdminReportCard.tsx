import { Download, Share2, Eye, Search } from "lucide-react";

export default function AdminReportCard() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Report Card Generator
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Academic Report Cards</p>
        </div>
        <button type="button" className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all">
          <Download size={20} />
          Batch Export
        </button>
      </div>

      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex gap-4 items-center">
           <div className="flex-1 relative">
             <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
             <input type="text" placeholder="Search by student full name or ID..." className="w-full bg-slate-50 border-none rounded-2xl pl-12 pr-6 py-4 text-sm font-medium focus:ring-2 focus:ring-indigo-500 transition-all" />
           </div>
           <select 
           title="Select Quarter"
           className="bg-slate-50 border-none rounded-2xl px-6 py-4 text-xs font-bold text-slate-600 outline-none">
             <option>Quarter 1 (Fall 2025)</option>
             <option>Quarter 2 (Spring 2026)</option>
           </select>
        </div>
        
        <div className="overflow-x-auto">
           <table className="w-full text-left">
              <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                 <tr>
                    <th className="px-8 py-6">Student Identity</th>
                    <th className="px-6 py-6">Subjects Graded</th>
                    <th className="px-6 py-6">Overall Average</th>
                    <th className="px-6 py-6">Status</th>
                    <th className="px-8 py-6 text-right">Actions</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                 {[1, 2, 3, 4, 5].map((i) => (
                    <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                       <td className="px-8 py-6">
                          <p className="font-bold text-slate-800">Jonathan Student v{i}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">ID: 2024-TR-{100 + i}</p>
                       </td>
                       <td className="px-6 py-6 font-bold text-slate-600">8 Subjects</td>
                       <td className="px-6 py-6">
                          <span className="text-lg font-black text-indigo-700">{84 + i}%</span>
                       </td>
                       <td className="px-6 py-6">
                          <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">PUBLISHED</span>
                       </td>
                       <td className="px-8 py-6 text-right">
                          <div className="flex justify-end gap-2">
                             <button
                               type="button"
                               aria-label="View report card"
                               title="View report card"
                              className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-xl border border-transparent hover:border-slate-100 transition-all shadow-sm"><Eye size={18} /></button>
                             <button
                               type="button"
                               aria-label="Share report card"
                               title="Share report card"
                              className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-xl border border-transparent hover:border-slate-100 transition-all shadow-sm"><Share2 size={18} /></button>
                             <button
                               type="button"
                               aria-label="Download report card"
                               title="Download report card"
                              className="p-2.5 text-indigo-600 hover:bg-indigo-600 hover:text-white rounded-xl border border-indigo-100 transition-all shadow-sm"><Download size={18} /></button>
                          </div>
                       </td>
                    </tr>
                 ))}
              </tbody>
           </table>
        </div>
      </div>
    </div>
  );
}
