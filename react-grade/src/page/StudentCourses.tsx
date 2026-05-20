import { ChevronRight, Activity } from "lucide-react";

export default function StudentCourses() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            My Subjects
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Grade 10 Subjects</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <CourseCard title="Mathematics" id="MATH-10" teacher="Mr. Johnson" progress={88} color="indigo" />
         <CourseCard title="English" id="ENG-10" teacher="Ms. Williams" progress={74} color="emerald" />
         <CourseCard title="Physics" id="PHY-10" teacher="Mr. Davis" progress={85} color="indigo" />
         <CourseCard title="Chemistry" id="CHEM-10" teacher="Ms. Brown" progress={78} color="amber" />
         <CourseCard title="Biology" id="BIO-10" teacher="Mr. Wilson" progress={95} color="emerald" />
         <CourseCard title="History" id="HIST-10" teacher="Ms. Taylor" progress={82} color="indigo" />
         <CourseCard title="Geography" id="GEO-10" teacher="Mr. Anderson" progress={86} color="amber" />
         <CourseCard title="Civics" id="CIV-10" teacher="Ms. Thomas" progress={90} color="emerald" />
      </div>

      <div className="bg-slate-900 p-10 rounded-[48px] text-white flex flex-col md:flex-row items-center justify-between gap-10">
         <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white/10 rounded-[28px] flex items-center justify-center">
               <Activity size={32} className="text-indigo-400" />
            </div>
            <div>
               <h4 className="text-2xl font-black tracking-tight italic">Semester Progress</h4>
               <p className="text-slate-500 text-sm font-medium">You are making good progress this semester. Keep up the good work!</p>
            </div>
         </div>
         <div className="flex gap-4">
            <div className="px-6 py-3 bg-white/5 rounded-2xl border border-white/10 text-center min-w-[120px]">
               <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">SUBJECTS</p>
               <p className="text-2xl font-black italic text-indigo-400">8 / 8</p>
            </div>
         </div>
      </div>
    </div>
  );
}

function CourseCard({ title, id, teacher, progress, color }: any) {
  const styles: any = {
    indigo: "border-indigo-100",
    emerald: "border-emerald-100",
    amber: "border-amber-100"
  };
  return (
    <div className={`bg-white p-8 rounded-[48px] border shadow-sm group hover:border-indigo-100 hover:shadow-xl transition-all cursor-pointer ${styles[color]}`}>
       <div className="flex justify-between items-start mb-8">
          <div className="space-y-1">
             <span className="text-[10px] font-black uppercase text-indigo-600 tracking-tighter italic">{id} • Teacher: {teacher}</span>
             <h4 className="text-2xl font-black text-slate-900 tracking-tight leading-tight group-hover:text-indigo-600 transition-colors">{title}</h4>
          </div>
       </div>
       
       <div className="space-y-3">
          <div className="flex justify-between items-end">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Progress</p>
             <p className="text-sm font-black text-slate-900 italic">{progress}%</p>
          </div>
          <div className="w-full h-3 bg-slate-50 rounded-full overflow-hidden p-0.5 border border-slate-100">
             <div className="h-full bg-slate-900 rounded-full transition-all duration-1000" style={{ width: `${progress}%` }} />
          </div>
       </div>

       <div className="mt-8 flex justify-end">
          <button className="text-[10px] font-black uppercase text-slate-400 group-hover:text-indigo-600 flex items-center gap-1 transition-all">
             View Details <ChevronRight size={14} />
          </button>
       </div>
    </div>
  );
}
