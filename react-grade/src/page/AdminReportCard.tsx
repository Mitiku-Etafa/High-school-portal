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

      <div className="bg-white rounded-2xl border border-slate-400 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-300 flex gap-4 items-center bg-slate-50">
           <div className="flex-1 relative">
             <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
             <input type="text" placeholder="Search by student full name or ID..." className="w-full bg-white border border-slate-300 rounded-xl pl-12 pr-6 py-3.5 text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-400 transition-all outline-none" />
           </div>
           <select
           title="Select Quarter"
           className="bg-white border border-slate-300 rounded-xl px-6 py-3.5 text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-400 transition-all">
             <option>Quarter 1 (Fall 2025)</option>
             <option>Quarter 2 (Spring 2026)</option>
           </select>
        </div>

        <div className="overflow-auto max-h-[620px] [scrollbar-width:thin] [scrollbar-color:#64748b_e2e8f0] hover:[scrollbar-color:#475569_cbd5e1] scroll-smooth">
           <div className="inline-block min-w-full align-middle">
           <table className="min-w-[900px] w-full text-left border-collapse">
              <thead className="bg-slate-100 sticky top-0 z-20">
                 <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wide border-y border-r border-slate-300 whitespace-nowrap">Student Identity</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wide border-y border-r border-slate-300 whitespace-nowrap">Subjects Graded</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wide border-y border-r border-slate-300 whitespace-nowrap">Overall Average</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wide border-y border-r border-slate-300 whitespace-nowrap">Status</th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-slate-700 uppercase tracking-wide border-y border-slate-300 whitespace-nowrap">Actions</th>
                 </tr>
              </thead>
              <tbody>
                 {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
                    <tr key={i} className="border-b border-slate-200 hover:bg-blue-50/40 transition-colors group even:bg-slate-50/50">
                       <td className="px-6 py-4 border-r border-slate-200 whitespace-nowrap">
                          <p className="font-bold text-slate-800">Jonathan Student v{i}</p>
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">ID: 2024-TR-{100 + i}</p>
                       </td>
                       <td className="px-6 py-4 font-bold text-slate-700 border-r border-slate-200 whitespace-nowrap">8 Subjects</td>
                       <td className="px-6 py-4 border-r border-slate-200 whitespace-nowrap">
                          <span className="text-lg font-black text-indigo-700">{84 + i}%</span>
                       </td>
                       <td className="px-6 py-4 border-r border-slate-200 whitespace-nowrap">
                          <span className="bg-white text-slate-700 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border-2 border-slate-400">{i % 3 === 0 ? "DRAFT" : "PUBLISHED"}</span>
                       </td>
                       <td className="px-6 py-4 text-right whitespace-nowrap">
                          <div className="flex justify-end gap-2">
                             <button
                               type="button"
                               aria-label="View report card"
                               title="View report card"
                              className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-white rounded-lg border border-slate-200 hover:border-indigo-200 transition-all"><Eye size={16} /></button>
                             <button
                               type="button"
                               aria-label="Share report card"
                               title="Share report card"
                              className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-white rounded-lg border border-slate-200 hover:border-indigo-200 transition-all"><Share2 size={16} /></button>
                             <button
                               type="button"
                               aria-label="Download report card"
                               title="Download report card"
                              className="p-2 text-indigo-600 hover:bg-indigo-600 hover:text-white rounded-lg border border-indigo-200 transition-all"><Download size={16} /></button>
                          </div>
                       </td>
                    </tr>
                 ))}
              </tbody>
           </table>
           </div>
        </div>
        <div className="flex items-center justify-between text-xs text-slate-500 px-4 py-2.5 bg-slate-50 border-t border-slate-300 select-none">
          <div className="flex items-center gap-2">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" /></svg>
            <span className="font-semibold">Scroll horizontally for more columns</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold">5 columns • 12 rows</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </div>
        </div>
      </div>
    </div>
  );
}
