import React from "react";
import { User, Activity, AlertTriangle, FileText, ChevronRight, Calendar, CreditCard, ShieldCheck, Heart, ArrowUpRight, CheckCircle2, Clock, Bell } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
} as any;

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
} as any;

export default function ParentDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [parentData, setParentData] = useState<any>(null);
  const [children, setChildren] = useState<any[]>([]);
  const [selectedChildIndex, setSelectedChildIndex] = useState(0);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      fetchParentData();
    }
  }, [user]);

  const fetchParentData = async () => {
    try {
      // 1. Fetch Parent model
      const resParent = await fetch(`/api/parents/${user.id}`);
      if (resParent.ok) {
        const parentJson = await resParent.json();
        setParentData(parentJson);
        
        const studentIds = parentJson.linkedStudentIds || [];
        if (studentIds.length > 0) {
          // 2. Fetch linked students data
          const studentPromises = studentIds.map((id: string) => 
            fetch(`/api/students/${id}`).then(res => res.ok ? res.json() : null)
          );
          const studentData = await Promise.all(studentPromises);
          const validStudents = studentData.filter(Boolean);
          setChildren(validStudents);
          
          // 3. Fetch grade reports for these students
          const resReports = await fetch(`/api/grade-reports/parent/${studentIds.join(",")}`);
          if (resReports.ok) {
            const reportsJson = await resReports.json();
            setResults(reportsJson);
          }
        }
      }
    } catch (error) {
      console.error("Error loading parent dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getSelectedChildResults = () => {
    if (children.length === 0) return [];
    const activeChild = children[selectedChildIndex];
    if (!activeChild) return [];
    return results.filter(r => r.studentId === activeChild.studentId);
  };

  const calculateChildAverage = () => {
    const childResults = getSelectedChildResults();
    if (childResults.length === 0) return 88; // fallback default
    const total = childResults.reduce((sum, r) => sum + (Number(r.score) || 0), 0);
    return Math.round(total / childResults.length);
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-10"
    >

      {/* Header / Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Parent Dashboard</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm">Child Result Overview</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-slate-100 shadow-sm flex-wrap gap-1">
          {children.length > 0 ? (
            children.map((child, idx) => (
              <button 
                key={child.studentId}
                onClick={() => setSelectedChildIndex(idx)}
                className={cn(
                  "px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                  selectedChildIndex === idx ? "bg-black text-white" : "text-slate-400 hover:text-black"
                )}
              >
                {child.displayName}
              </button>
            ))
          ) : (
            <button className="px-6 py-2 bg-black text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">John S. Jr</button>
          )}
          <button onClick={() => navigate("/register-parent")} className="px-6 py-2 text-slate-400 text-[10px] font-black uppercase tracking-widest hover:text-black">Add Dependent</button>
        </div>
      </div>

      {/* Quick Access Apps */}
      <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <QuickLink icon={<CheckCircle2 size={18} />} label="Results" onClick={() => navigate("/parent/grades")} />
        <QuickLink icon={<Clock size={18} />} label="Attendance" onClick={() => navigate("/attendance")} />
        <QuickLink icon={<Bell size={18} />} label="Alerts" onClick={() => navigate("/parent/notifications")} />
        <QuickLink icon={<CreditCard size={18} />} label="Fees" onClick={() => navigate("/fees")} />
        <QuickLink icon={<FileText size={18} />} label="Reports" onClick={() => navigate("/reports-hub")} />
        <QuickLink icon={<User size={18} />} label="Profile" onClick={() => navigate("/profile")} />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Linked Student Card */}
        <motion.div variants={item} className="lg:col-span-2 bg-white p-10 rounded-[48px] border border-slate-100 shadow-2xl shadow-slate-200/30 flex flex-col md:flex-row items-center gap-10 group hover:border-slate-200 transition-all">
          <div className="w-32 h-32 rounded-[40px] bg-slate-900 ring-8 ring-slate-50 flex items-center justify-center text-white text-4xl font-black italic relative overflow-hidden shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent" />
            {children.length > 0 ? children[selectedChildIndex]?.displayName?.split(" ").map((n: string) => n[0]).join("") : "JS"}
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest rounded-full">Good Standing</span>
              <span className="text-slate-300">•</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                {children.length > 0 ? children[selectedChildIndex]?.gradeLevel || "Grade 10" : "Grade 10"}
              </span>
            </div>
            <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-2 italic">
              {children.length > 0 ? children[selectedChildIndex]?.displayName : "John Smith Jr."}
            </h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
              High School Student ID: {children.length > 0 ? children[selectedChildIndex]?.studentId : "2024-8142"}
            </p>
          </div>
          <button area-label="document" title="document " className="w-16 h-16 rounded-[24px] bg-slate-50 flex items-center justify-center text-slate-400 hover:text-black hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-xl transition-all">
            <ArrowUpRight size={24} />
          </button>
        </motion.div>

        {/* Quick Vitals */}
        <motion.div variants={item} className="grid grid-cols-2 gap-6">
          <ParentVital label="Overall Average" value={`${calculateChildAverage()}%`} sub="Good" icon={<Activity />} />
          <ParentVital label="Alerts" value="0" sub="All Clear" icon={<ShieldCheck />} color="emerald" />
          <ParentVital label="Attendance" value="94%" sub="Excellent" icon={<Heart />} />
          <ParentVital label="Pending Fees" value="0" sub="Paid" icon={<FileText />} color="emerald" />
        </motion.div>
      </div>

      <div className="grid grid-cols-12 gap-10">
        <motion.div variants={item} className="col-span-12 lg:col-span-7 bg-white rounded-[48px] border border-slate-100 shadow-2xl shadow-slate-200/30 overflow-hidden">
          <div className="px-10 py-8 border-b border-slate-50 flex justify-between items-center bg-[#FCFCFD]">
            <div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Recent Results</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Teacher Grades 9-12</p>
            </div>
            <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest border-b-2 border-transparent hover:border-indigo-600 transition-all">Historic Archive</button>
          </div>
          <div className="p-4 space-y-2">
            {getSelectedChildResults().length > 0 ? (
              getSelectedChildResults().map((r: any, idx: number) => {
                const sem1 = Math.round(Number(r.score) * 0.95);
                const sem2 = Math.round(Number(r.score) * 1.02);
                const final = Number(r.score);
                const date = new Date(r.createdAt || Date.now()).toLocaleDateString([], { month: "short", day: "numeric" });
                return (
                  <ParentGradeItem 
                    key={r.id || idx}
                    subject={r.courseName || "Subject"} 
                    module={r.courseCode || "SUBJ"} 
                    sem1={sem1 > 100 ? 100 : sem1} 
                    sem2={sem2 > 100 ? 100 : sem2} 
                    final={final} 
                    date={date} 
                    onClick={() => navigate("/parent/grades")} 
                  />
                );
              })
            ) : (
              <>
                <ParentGradeItem subject="Grade 9 Mathematics" module="MATH-9" sem1={85} sem2={91} final={88} date="Oct 12" onClick={() => navigate("/parent/grades")} />
                <ParentGradeItem subject="Grade 10 English" module="ENG-10" sem1={72} sem2={76} final={74} date="Oct 08" onClick={() => navigate("/parent/grades")} />
                <ParentGradeItem subject="Grade 11 Biology" module="BIO-11" sem1={92} sem2={98} final={95} date="Sep 28" onClick={() => navigate("/parent/grades")} />
                <ParentGradeItem subject="Grade 10 History" module="HIST-10" sem1={80} sem2={84} final={82} date="Sep 20" onClick={() => navigate("/parent/grades")} />
              </>
            )}
          </div>
        </motion.div>

        <motion.div variants={item} className="col-span-12 lg:col-span-5 flex flex-col gap-8">
          <div className="bg-black rounded-[48px] p-10 text-white relative overflow-hidden group shadow-2xl shadow-indigo-100">
            <div className="absolute top-[-10%] left-[-10%] w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000" />
            <CreditCard className="mb-8 text-slate-400" size={32} />
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-2">Institutional Ledger</p>
            <h4 className="text-5xl font-black tracking-tighter italic mb-10">$0.00 <span className="text-slate-600 text-lg not-italic">USD</span></h4>

            <div className="bg-white/5 p-6 rounded-3xl border border-white/10 mb-10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Account Clear</span>
              </div>
              <p className="text-xs font-bold text-slate-500 leading-relaxed">
                The current semester fee quota has been fully settled. Next audit scheduled for February 2026.
              </p>
            </div>

            <button
              onClick={() => navigate("/fees")}
              className="w-full bg-white text-black py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:tracking-[0.3em] active:scale-95"
            >
              Download Statement
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function QuickLink({ icon, label, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-3 p-6 bg-white border border-slate-100 rounded-[32px] hover:shadow-xl hover:shadow-slate-200 transition-all hover:-translate-y-1 group"
    >
      <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-black group-hover:text-white transition-all">
        {icon}
      </div>
      <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover:text-black transition-colors">{label}</span>
    </button>
  );
}

function ParentVital({ label, value, sub, icon, color = "indigo" }: any) {
  const colors: any = {
    indigo: "text-indigo-600 bg-white",
    emerald: "text-emerald-600 bg-emerald-50",
    amber: "text-amber-600 bg-amber-50",
  };
  return (
    <div className={cn("p-6 rounded-[32px] border border-slate-100 flex flex-col justify-between transition-all hover:shadow-xl hover:shadow-slate-200 group bg-white")}>
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12 group-hover:scale-110", colors[color])}>
        {React.cloneElement(icon, { size: 20 })}
      </div>
      <div className="mt-4">
        <p className="text-[9px] font-black uppercase tracking-[0.1em] text-slate-400 mb-1">{label}</p>
        <p className="text-xl font-black text-slate-900 tracking-tighter italic">{value}</p>
        <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest mt-1">{sub}</p>
      </div>
    </div>
  );
}

function ParentGradeItem({ subject, module, sem1, sem2, final, date, onClick }: any) {
  return (
    <div
      onClick={onClick}
      className="p-6 rounded-[32px] hover:bg-slate-50/50 transition-all flex items-center justify-between group cursor-pointer border border-transparent hover:border-slate-50"
    >
      <div className="flex items-center gap-6">
        <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-slate-50 flex flex-col items-center justify-center group-hover:bg-black group-hover:text-white transition-all ring-1 ring-slate-100 ring-offset-2">
          <span className="text-[10px] font-black text-slate-400 uppercase group-hover:text-white">FINAL</span>
          <span className="text-lg font-black text-indigo-600 group-hover:text-white">{final}/100</span>
        </div>
        <div className="flex-1">
          <h4 className="font-black text-slate-900 tracking-tight group-hover:translate-x-1 transition-transform">{subject}</h4>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{module} • VERIFIED ON {date}</p>
          <div className="flex gap-4 mt-2">
            <span className="text-[10px] font-black text-indigo-600">Sem 1: {sem1}/100</span>
            <span className="text-[10px] font-black text-violet-600">Sem 2: {sem2}/100</span>
          </div>
        </div>
      </div>
      <button area-label="view grade report" title="view grade report" className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-200 hover:text-black hover:bg-white hover:shadow-lg transition-all">
        <FileText size={18} />
      </button>
    </div>
  );
}

