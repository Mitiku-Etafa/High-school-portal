import React from "react";
import { Mail, Search, Edit2, Send, MessageSquare, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";

export default function MessagesPage() {
  return (
    <div className="h-[calc(100vh-160px)] flex gap-8">
      <div className="w-96 flex flex-col space-y-6">
        <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm flex items-center gap-4">
           <Search size={18} className="text-slate-400" />
           <input type="text" placeholder="Search conversations..." className="flex-1 bg-transparent border-none text-sm font-medium outline-none" />
           <button className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center hover:bg-indigo-700 transition-all">
              <Edit2 size={18} />
           </button>
        </div>

        <div className="flex-1 bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden flex flex-col">
           <div className="p-6 border-b border-slate-100 flex gap-2">
              <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase">All Chats</button>
              <button className="px-4 py-2 text-slate-400 hover:bg-slate-50 rounded-xl text-[10px] font-black uppercase">Teachers</button>
           </div>
           <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
              <ChatItem name="Ms. Sarah Jenkins" msg="Please check the Algebra grading sanity check results." time="2m ago" active />
              <ChatItem name="Main Office" msg="Your report card copies are being processed." time="1h ago" />
              <ChatItem name="Guidance Counselor" msg="Regarding the parent teacher meeting..." time="Yesterday" />
              <ChatItem name="Mr. Michael Adams" msg="Next week's chemistry lab will be moved to Room 104." time="Jun 10" />
           </div>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-[48px] border border-slate-200 shadow-sm flex flex-col overflow-hidden">
         <div className="p-8 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-lg">SJ</div>
               <div>
                  <h4 className="font-black text-slate-900 tracking-tight">Ms. Sarah Jenkins</h4>
                  <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Active Now</p>
               </div>
            </div>
            <button className="text-[10px] font-black uppercase text-slate-400 transition-colors hover:text-indigo-600">Archived History</button>
         </div>

         <div className="flex-1 p-10 space-y-8 overflow-y-auto">
            <Message text="Hello! I've uploaded the draft manifest for AP Computer Science." side="left" />
            <Message text="Please check the AP Physics lab results for student 2023-9941." side="left" />
            <Message text="Acknowledged. Reviewing the scores now." side="right" />
            <Message text="The automated staging lock will expire in 10 hours." side="right" />
         </div>

         <div className="p-10 border-t border-slate-100">
            <div className="relative group">
               <input 
                 type="text" 
                 placeholder="Type your message here..." 
                 className="w-full bg-slate-50 border-none rounded-[32px] pl-8 pr-24 py-6 text-sm font-medium focus:ring-4 focus:ring-indigo-100 transition-all outline-none" 
               />
               <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-indigo-600 text-white px-8 py-3.5 rounded-[24px] font-black text-xs uppercase tracking-tight shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all flex items-center gap-2">
                 SEND <Send size={16} />
               </button>
            </div>
         </div>
      </div>
    </div>
  );
}

function ChatItem({ name, msg, time, active }: any) {
  return (
    <div className={cn(
      "p-6 flex items-start gap-4 cursor-pointer transition-all border-l-4",
      active ? "bg-indigo-50 border-indigo-600" : "bg-transparent border-transparent hover:bg-slate-50/50"
    )}>
       <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center font-bold text-slate-400 text-sm">{name[0]}</div>
       <div className="flex-1 w-0">
          <div className="flex justify-between items-center mb-0.5">
             <h5 className="font-bold text-slate-900 text-sm truncate">{name}</h5>
             <span className="text-[9px] font-bold text-slate-400 uppercase">{time}</span>
          </div>
          <p className="text-xs text-slate-500 truncate">{msg}</p>
       </div>
    </div>
  );
}

function Message({ text, side }: any) {
  return (
    <div className={cn("flex w-full", side === "right" ? "justify-end" : "justify-start")}>
       <div className={cn(
         "max-w-md p-6 rounded-[32px] text-sm leading-relaxed font-medium shadow-sm",
         side === "right" ? "bg-slate-900 text-white rounded-tr-none" : "bg-slate-50 text-slate-800 rounded-tl-none border border-slate-100"
       )}>
          {text}
       </div>
    </div>
  );
}
