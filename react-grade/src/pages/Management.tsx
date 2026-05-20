import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Upload, CheckCircle, UserPlus, Database, Search, FileText, X, ChevronRight, Filter, Settings, UserCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { useNavigate } from "react-router-dom";

export default function Management() {
  const { role } = useAuth();
  const [activeTab, setActiveTab] = useState(role === "admin" ? "approvals" : "upload");
  const navigate = useNavigate();

  const tabs = [
    ...(role === "admin" ? [
      { id: "approvals", name: "Approvals", icon: CheckCircle },
      { id: "users", name: "User Directory", icon: UserPlus },
      { id: "system", name: "System Config", icon: Database },
    ] : []),
    ...(role === "teacher" || role === "admin" ? [
      { id: "upload", name: "Bulk Upload", icon: Upload },
      { id: "assignments", name: "Assignments", icon: FileText },
    ] : [])
  ];

  return (
    <div className="space-y-8 h-full flex flex-col">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8">
         <div>
         <h1 className="text-4xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">School Management</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm">Administrative Control Panel</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate("/admin/advisor-assignment")}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3.5 rounded-2xl shadow-lg shadow-purple-300/50 hover:shadow-xl hover:shadow-purple-400/70 hover:-translate-y-0.5 transition-all active:scale-[0.98]"
          >
            <UserCheck size={20} className="text-white" />
            <span className="text-sm font-black tracking-tight">Assign Advisor</span>
          </button>
          <button 
          aria-label="View document"
           title="View document"
            onClick={() => navigate("/admin/settings")}
            className="p-3.5 bg-slate-950 text-white rounded-2xl hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-200 transition-all active:scale-95"
          >
            <Settings size={22} />
          </button>
        </div>
      </div>

      {/* Modern Tabs */}
      <div className="flex gap-1 p-1.5 bg-slate-100 rounded-2xl w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2.5 px-6 py-2.5 rounded-xl font-bold text-xs tracking-tight transition-all",
              activeTab === tab.id 
                ? "bg-white text-indigo-700 shadow-sm shadow-slate-200" 
                : "text-slate-500 hover:text-slate-900"
            )}
          >
            <tab.icon size={16} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
            {tab.name}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          {activeTab === "approvals" && <ApprovalsTab key="approvals" />}
          {activeTab === "upload" && <UploadTab key="upload" />}
          {activeTab === "users" && <UsersTab key="users" />}
          {activeTab === "assignments" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center h-64 text-slate-400 italic">
               The Assignment Desk is currently undergoing maintenance.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ApprovalsTab() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: -10 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center px-4">
        <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Pending Result Submissions</h4>
        <span className="text-[10px] font-bold bg-amber-50 text-amber-600 px-3 py-1 rounded-full uppercase tracking-widest">
          8 REVIEWS AWAITING
        </span>
      </div>
      
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between group transition-all hover:border-indigo-100 hover:shadow-indigo-50/50 hover:shadow-md">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center font-bold text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all text-xl">
                {String.fromCharCode(64 + i)}
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 group-hover:text-indigo-400 transition-colors">Grade {8 + i} | Quarter {i}</p>
                <p className="text-lg font-black text-slate-800">Algebra {i + 1}</p>
                <div className="flex items-center gap-3">
                  <p className="text-xs text-slate-500 font-medium">Submitted by Ms. Sarah Jenkins</p>
                  <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{20 + i * 5} Students</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-5 py-2.5 rounded-xl border border-slate-200 font-bold text-xs text-slate-600 hover:bg-slate-50 transition-all">
                Review Details
              </button>
              <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-xs tracking-tight shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">
                Approve & Publish
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function UploadTab() {
  const [dragActive, setDragActive] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }} 
      animate={{ opacity: 1, scale: 1 }} 
      className="max-w-3xl mx-auto pt-10"
    >
      <div 
        className={cn(
          "border-2 border-dashed rounded-[40px] p-20 text-center transition-all flex flex-col items-center",
          dragActive 
            ? "border-indigo-500 bg-indigo-50/50 scale-[1.02] shadow-2xl shadow-indigo-100" 
            : "border-slate-200 bg-white"
        )}
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => { e.preventDefault(); setDragActive(false); }}
      >
        <div className="w-20 h-20 bg-indigo-600 text-white rounded-3xl flex items-center justify-center mb-8 shadow-xl shadow-indigo-200">
          <Upload size={32} />
        </div>
        <h4 className="text-3xl font-black text-slate-900 tracking-tight mb-4 text-center">Bulk Grade Upload</h4>
        <p className="text-slate-500 max-w-sm mb-12 text-center text-sm font-medium leading-relaxed">
          Upload .CSV or .XLSX containing StudentID, SubjectCode, Grade, and Scores. All uploads must adhere to school formatting standards.
        </p>
        
        <input type="file" id="bulk-upload" className="hidden" />
        <label 
          htmlFor="bulk-upload"
          className="inline-flex cursor-pointer px-12 py-4 bg-slate-900 text-white rounded-2xl font-bold tracking-tight hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95"
        >
          Select System File
        </label>
        
        <div className="mt-16 flex items-start gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100 max-w-lg text-left">
          <Database className="text-slate-400 shrink-0" size={20} />
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-loose">
            Note: All uploaded records enter a 12-hour "Staging" state. 
            Automated notifications will be triggered for teacher or advisor verification upon entry.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function UsersTab() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pt-4">
      <div className="flex gap-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-sm shadow-slate-100/50">
        <div className="flex-1 relative group">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search by student name, ID or assigned advisor/teacher..." 
            className="w-full bg-slate-50 border-none rounded-xl pl-12 pr-4 py-3.5 text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
          />
        </div>
        <button className="px-6 py-3.5 border border-slate-200 rounded-xl font-bold text-xs text-slate-600 flex items-center gap-2 hover:bg-slate-50 transition-all">
          <Filter size={16} /> Filter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-white p-7 rounded-[32px] border border-slate-200 shadow-sm group hover:border-indigo-100 transition-all hover:shadow-lg hover:shadow-indigo-50 hover:-translate-y-1">
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center font-black text-slate-400 text-lg group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                {String.fromCharCode(64 + i)}{String.fromCharCode(90 - i)}
              </div>
              <span className={cn(
                "px-3 py-1 text-[9px] font-bold rounded-full uppercase tracking-widest",
                i % 2 === 0 ? "bg-indigo-50 text-indigo-700" : "bg-slate-100 text-slate-500"
              )}>
                {i % 2 === 0 ? "Grade 12" : "Grade 10"}
              </span>
            </div>
            <h5 className="text-xl font-black text-slate-900 tracking-tight mb-1 group-hover:text-indigo-500 transition-colors">Jonathan Doe v{i}</h5>
            <p className="text-xs text-slate-500 font-medium mb-6">Honor Roll</p>
            <div className="flex justify-between items-center pt-6 border-t border-slate-50">
              <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">ID: 2023-994{i}</span>
              <button className="text-[10px] font-black uppercase text-indigo-600 hover:underline tracking-tight flex items-center gap-1">
                ACCESS FILE <ChevronRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
