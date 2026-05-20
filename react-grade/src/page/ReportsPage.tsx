import { FileText, Download, Share2 } from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Institutional Reports
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">System Analytics & Logs</p>
        </div>
        <button type="button" className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">
          <FileText size={20} />
          Custom Query
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <ReportTemplateCard title="Term Performance Audit" desc="Detailed breakdown of subject averages across all high school subject areas and grades 9-12." type="System Generated" />
          <ReportTemplateCard title="Attendance Compliance" desc="Registry of students failing to meet the 75% threshold." type="Security Auto" />
          <ReportTemplateCard title="Teacher Submission Latency" desc="Monitoring of grade entry delays for the current high school academic quarter." type="Staff Audit" />
          <ReportTemplateCard title="School Fees Clearance Log" desc="Full ledger of student school fee transactions for the fiscal year." type="Finance" />
          <ReportTemplateCard title="Student Population Dynamics" desc="Demographic analytics of the current enrolled high school student base." type="Academic" />
          <ReportTemplateCard title="Global Infrastructure Logs" desc="Latency and uptime audits for the past 30 days." type="Node Master" />
      </div>
    </div>
  );
}

function ReportTemplateCard({ title, desc, type }: any) {
  return (
    <div className="bg-white p-8 rounded-[48px] border border-slate-200 shadow-sm flex flex-col justify-between group hover:border-indigo-100 hover:shadow-xl transition-all cursor-pointer h-72">
       <div>
          <span className="text-[9px] font-black uppercase text-indigo-600 tracking-widest border border-indigo-100 bg-indigo-50 px-2.5 py-1 rounded-full">{type}</span>
          <h4 className="text-2xl font-black text-slate-900 tracking-tight mt-4 group-hover:text-indigo-600 transition-colors uppercase leading-tight">{title}</h4>
          <p className="text-sm text-slate-500 font-medium mt-4 line-clamp-2 italic leading-relaxed">{desc}</p>
       </div>
       <div className="flex justify-end gap-3 pt-6 border-t border-slate-50">
          <button type="button" title="Share report" className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"><Share2 size={18} /></button>
          <button type="button" title="Download report" className="p-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all shadow-lg"><Download size={18} /></button>
       </div>
    </div>
  );
}
