import React from "react";
import { BookOpen, Users, Clock, PlusCircle, CheckCircle, ArrowRight, ChevronRight, GraduationCap, Calendar, ListTodo, Zap, Layers } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";
import { useNavigate } from "react-router-dom";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function TeacherDashboard() {
  const navigate = useNavigate();

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-12 p-2"
    >
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <h1 className="text-5xl font-black text-slate-950 tracking-tighter italic leading-none">
            High School <span className="text-indigo-600">Teacher Portal</span>
          </h1>
        </div>
        <div className="flex items-center gap-4">
        <button 
  onClick={() => navigate("/teacher/announcements")} 
  className="bg-indigo-600 text-white px-10 py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-1 active:scale-95 transition-all"
>
  New Announcement
</button>
        </div>
      </div>

      {/* Quick Access Grid */}
      <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
        <QuickLink icon={<CheckCircle />} label="Result Entry & Reports" color="indigo" onClick={() => navigate("/teacher/grade-reports")} />
        <QuickLink icon={<BookOpen />} label="My Subjects" color="violet" onClick={() => navigate("/teacher/courses")} />
        <QuickLink icon={<Clock />} label="Attendance" color="emerald" onClick={() => navigate("/attendance-management")} />
        <QuickLink icon={<PlusCircle />} label="Create Exam" color="amber" onClick={() => navigate("/teacher/create-exam")} />
        <QuickLink icon={<Zap />} label="Reports Hub" color="rose" onClick={() => navigate("/reports-hub")} />
        <QuickLink icon={<Calendar />} label="Academic Calendar" color="slate" onClick={() => navigate("/calendar")} />
      </motion.div>

      {/* High-Level Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <TeacherStat label="Active Classes" value="08" sub="Grades 9-12" icon={<BookOpen />} color="indigo" />
        <TeacherStat label="Pending Results" value="24" sub="To Review" icon={<ListTodo />} color="amber" />
        <TeacherStat label="Class Average" value="88%" sub="Overall" icon={<GraduationCap />} color="emerald" />
      </div>

      <div className="grid grid-cols-12 gap-10">
        {/* Subject Registry Card */}
        <motion.div variants={item} className="col-span-12 lg:col-span-8 bg-white rounded-[40px] border border-slate-100 shadow-2xl shadow-slate-200/20 overflow-hidden">
          <div className="px-10 py-10 flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">My Subjects (Grades 9-12)</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Real-time subject progress tracking</p>
            </div>
            <button className="px-6 py-2.5 bg-slate-50 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-950 hover:text-white transition-all">
              View All
            </button>
          </div>
          <div className="px-4 pb-8 space-y-3">
            <CourseRow name="Grade 9 Mathematics" code="MATH-9" students={45} status="Active" progress={65} onClick={() => navigate("/teacher/courses")} />
            <CourseRow name="Grade 10 English" code="ENG-10" students={42} status="Active" progress={80} onClick={() => navigate("/teacher/courses")} />
            <CourseRow name="Grade 11 Physics" code="PHY-11" students={38} status="Active" progress={90} onClick={() => navigate("/teacher/courses")} />
            <CourseRow name="Grade 12 Chemistry" code="CHEM-12" students={40} status="Active" progress={70} onClick={() => navigate("/teacher/courses")} />
          </div>
        </motion.div>

        {/* Action Sidebar */}
        <motion.div variants={item} className="col-span-12 lg:col-span-4 space-y-10">
          {/* Promotion Card */}
          <div 
            onClick={() => navigate("/teacher/grade-reports")}
            className="bg-slate-950 rounded-[40px] p-10 text-white group cursor-pointer relative overflow-hidden shadow-2xl shadow-indigo-200"
          >
            <div className="absolute -right-4 -top-4 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all duration-700" />
            <div className="w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 group-hover:rotate-6 transition-all">
              <PlusCircle className="text-white" size={32} />
            </div>
            <h4 className="text-2xl font-black mb-4 italic tracking-tight">Result Entry</h4>
            <p className="text-slate-400 text-sm font-medium leading-relaxed mb-10">
              Enter and submit student results for approval. Parents will see them once approved by administration.
            </p>
            <button className="w-full bg-white text-slate-950 py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] hover:bg-indigo-400 hover:text-white transition-all active:scale-95">
              Enter Results Now
            </button>
          </div>

          {/* Agenda List */}
          <div className="space-y-6 px-2">
            <div className="flex items-center justify-between">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Important Deadlines</h4>
                <div className="h-[1px] flex-1 bg-slate-100 ml-4" />
            </div>
            <div className="space-y-4">
              <DeadlineItem title="Midterm Results Due" desc="All Grades 9-12" date="OCT 28" color="indigo" />
              <DeadlineItem title="Parent-Teacher Meeting" desc="Grade 10 Parents" date="NOV 02" color="indigo" />
              <DeadlineItem title="Final Exam Prep" desc="Grade 12 Students" date="NOV 05" color="rose" />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function QuickLink({ icon, label, onClick, color }: any) {
  const colors: any = {
    indigo: "text-indigo-600 bg-indigo-50 group-hover:bg-indigo-600",
    violet: "text-violet-600 bg-violet-50 group-hover:bg-violet-600",
    emerald: "text-emerald-600 bg-emerald-50 group-hover:bg-emerald-600",
    amber: "text-amber-600 bg-amber-50 group-hover:bg-amber-600",
    rose: "text-rose-600 bg-rose-50 group-hover:bg-rose-600",
    slate: "text-slate-600 bg-slate-100 group-hover:bg-slate-950",
  };

  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-4 p-7 bg-white border border-slate-100 rounded-[35px] hover:shadow-2xl hover:shadow-slate-200 transition-all hover:-translate-y-1 group"
    >
      <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:text-white group-hover:rotate-12", colors[color])}>
        {React.cloneElement(icon, { size: 22 })}
      </div>
      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-950 transition-colors">{label}</span>
    </button>
  );
}

function TeacherStat({ label, value, sub, icon, color = "indigo" }: any) {
  const themes: any = {
    indigo: "bg-indigo-50/50 text-indigo-600 border-indigo-100",
    amber: "bg-amber-50/50 text-amber-600 border-amber-100",
    emerald: "bg-emerald-50/50 text-emerald-600 border-emerald-100",
  };

  return (
    <motion.div variants={item} className="p-10 rounded-[40px] bg-white border border-slate-100 shadow-sm relative group hover:shadow-xl transition-all">
      <div className={cn("inline-flex p-4 rounded-2xl mb-8 border transition-all group-hover:scale-110 group-hover:rotate-3", themes[color])}>
        {React.cloneElement(icon, { size: 28, strokeWidth: 2 })}
      </div>
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">{label}</p>
      <div className="flex items-baseline gap-3">
        <h4 className="text-5xl font-black text-slate-950 tracking-tighter italic">{value}</h4>
        <span className="text-[11px] font-black text-slate-400 uppercase italic">{sub}</span>
      </div>
    </motion.div>
  );
}

function CourseRow({ name, code, students, status, progress, onClick }: any) {
  const statusStyles: any = {
    Active: "bg-emerald-100 text-emerald-700",
    Review: "bg-amber-100 text-amber-700",
    Completed: "bg-slate-100 text-slate-500",
  };

  return (
    <div 
      onClick={onClick}
      className="p-5 rounded-3xl hover:bg-slate-50 group flex items-center justify-between cursor-pointer border border-transparent hover:border-slate-100 transition-all"
    >
      <div className="flex items-center gap-6">
        <div className="w-14 h-14 rounded-2xl bg-slate-950 text-white flex items-center justify-center text-xl font-black italic shadow-lg group-hover:scale-110 transition-transform">
          {code.split('-')[0][0]}
        </div>
        <div>
          <h4 className="font-black text-slate-900 tracking-tight text-lg leading-tight">{name}</h4>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mt-1">
            {code} <span className="mx-2 opacity-20">|</span> <span className="text-indigo-600">{students} Students Enrolled</span>
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-10">
        <div className="hidden xl:flex flex-col items-end w-40">
           <div className="flex justify-between w-full mb-2">
                <span className="text-[9px] font-black text-slate-400 uppercase">Syllabus Progress</span>
                <span className="text-[9px] font-black text-slate-900">{progress}%</span>
           </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-slate-950 rounded-full"
            />
          </div>
        </div>
        <span className={cn("px-4 py-1.5 text-[10px] font-black rounded-xl uppercase tracking-widest", statusStyles[status])}>
          {status}
        </span>
      </div>
    </div>
  );
}

function DeadlineItem({ title, desc, date, color = "indigo" }: any) {
  const colors: any = {
    indigo: "bg-indigo-500 shadow-indigo-100",
    rose: "bg-rose-500 shadow-rose-100",
  };
  return (
    <div className="flex items-center gap-5 bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group">
      <div className={cn("w-3 h-3 rounded-full shadow-lg group-hover:scale-125 transition-transform", colors[color])} />
      <div className="flex-1">
        <p className="text-xs font-black uppercase tracking-wide text-slate-900">{title}</p>
        <p className="text-[11px] font-bold text-slate-400 mt-0.5">{desc}</p>
      </div>
      <div className="text-right font-black italic text-slate-950 bg-slate-50 px-3 py-1.5 rounded-xl text-xs border border-slate-100">
        {date}
      </div>
    </div>
  );
}