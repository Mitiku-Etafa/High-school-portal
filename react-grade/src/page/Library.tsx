import React from "react";
import { Library as LibraryIcon, Search, Book, Clock, Star, ChevronRight } from "lucide-react";

export default function Library() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Study Resources
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">School Library</p>
        </div>
        <div className="flex gap-4">
           <button className="bg-white border border-slate-200 px-6 py-3 rounded-2xl font-bold text-xs flex items-center gap-2 hover:bg-slate-50 transition-all">
             <Clock size={16} /> My Books
           </button>
        </div>
      </div>

      <div className="bg-slate-900 p-12 rounded-[48px] text-white flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden relative">
         <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
         <div className="space-y-6 flex-1 relative z-10">
            <h3 className="text-4xl font-black tracking-tight italic max-w-sm">Find Study Materials</h3>
            <div className="relative max-w-xl group">
               <Search size={24} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
               <input 
                 type="text" 
                 placeholder="Search by subject, title, or author..." 
                 className="w-full bg-white/5 border border-white/10 rounded-3xl pl-16 pr-8 py-6 text-lg font-medium focus:ring-4 focus:ring-indigo-500/50 outline-none transition-all" 
               />
            </div>
         </div>
         <div className="grid grid-cols-2 gap-4 shrink-0 relative z-10">
            <LibraryMetric label="TEXTBOOKS" value="452" />
            <LibraryMetric label="REFERENCE" value="120" />
            <LibraryMetric label="STUDY GUIDES" value="84" />
            <LibraryMetric label="WORKBOOKS" value="120" />
         </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-4">Recommended for You</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
           <BookItem title="Grade 10 Mathematics" author="Ministry of Education" rating={4.9} category="Mathematics" status="Available" />
           <BookItem title="Grade 10 Physics" author="Science Department" rating={4.8} category="Physics" status="Available" />
           <BookItem title="Grade 10 Biology" author="Science Department" rating={5.0} category="Biology" status="Available" />
        </div>
      </div>
    </div>
  );
}

function LibraryMetric({ label, value }: any) {
  return (
    <div className="bg-white p-6 rounded-3xl text-slate-900 w-32 shadow-xl shadow-black/20">
       <p className="text-[8px] font-black uppercase text-slate-500 tracking-tighter mb-1">{label}</p>
       <p className="text-2xl font-black italic tracking-tighter">{value}</p>
    </div>
  );
}

function BookItem({ title, author, rating, category, status }: any) {
  return (
    <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm group hover:border-indigo-100 hover:shadow-lg transition-all cursor-pointer">
       <div className="flex justify-between items-start mb-6">
          <div className="w-20 h-28 bg-slate-100 rounded-xl flex items-center justify-center text-slate-300 font-black text-xs text-center p-4 ring-4 ring-slate-50 shadow-inner group-hover:scale-110 transition-transform">
             {title}
          </div>
          <div className="bg-indigo-50 text-indigo-600 px-2 py-1 rounded-lg flex items-center gap-1">
             <Star size={12} fill="currentColor" />
             <span className="text-[10px] font-black">{rating}</span>
          </div>
       </div>
       <div className="space-y-1">
          <p className="text-[10px] font-black uppercase text-indigo-600 tracking-tight">{category}</p>
          <h4 className="text-xl font-black text-slate-900 tracking-tight leading-tight group-hover:text-indigo-600 transition-colors">{title}</h4>
          <p className="text-sm font-medium text-slate-500">by {author}</p>
       </div>
       <div className="mt-8 flex justify-between items-center pt-6 border-t border-slate-50">
          <span className={`text-[9px] font-black uppercase tracking-widest ${status === "Available" ? "text-emerald-500" : "text-amber-500"}`}>{status}</span>
          <button className="text-[10px] font-black uppercase text-slate-400 group-hover:text-indigo-600 flex items-center gap-1 transition-colors">
            Preview <ChevronRight size={14} />
          </button>
       </div>
    </div>
  );
}
