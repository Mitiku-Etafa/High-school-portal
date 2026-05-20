import React from "react";
import { DollarSign, CreditCard, Receipt, FileText, ChevronRight, AlertCircle } from "lucide-react";

export default function FeeManagement() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            School Fees
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">My School Fees</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <FeeMetric label="Total Due" value="$1,200" sub="Semester 1 2026" />
         <FeeMetric label="Paid So Far" value="$800" sub="2 Payments" color="emerald" />
         <FeeMetric label="Outstanding" value="$400" sub="Due Soon" color="red" />
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden flex flex-col">
           <div className="px-8 py-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
              <h3 className="font-black text-slate-800 text-sm italic uppercase tracking-tight">Payment History</h3>
              <button className="text-[10px] font-bold text-indigo-600">VIEW ALL</button>
           </div>
           <div className="divide-y divide-slate-50">
              <TransactionRow name="Registration Fee" id="2026-FEE-001" amount="$200" type="Registration" status="Completed" />
              <TransactionRow name="Tuition Installment 1" id="2026-FEE-002" amount="$400" type="Tuition" status="Completed" />
              <TransactionRow name="Tuition Installment 2" id="2026-FEE-003" amount="$400" type="Tuition" status="Pending" />
              <TransactionRow name="Books & Materials" id="2026-FEE-004" amount="$200" type="Materials" status="Pending" />
           </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
           <div className="bg-slate-900 p-8 rounded-[40px] text-white">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                 <CreditCard size={24} />
              </div>
              <h4 className="text-xl font-bold mb-2">Make Payment</h4>
              <p className="text-slate-400 text-xs leading-relaxed mb-8 italic">
                Pay your school fees online using your preferred payment method.
              </p>
              <button className="w-full bg-indigo-600 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 active:scale-95">
                Pay Now
              </button>
           </div>

           <div className="bg-amber-50 p-6 rounded-[32px] border border-amber-100 flex items-start gap-4">
              <AlertCircle size={20} className="text-amber-600 shrink-0 mt-1" />
              <p className="text-[10px] font-bold text-amber-900 leading-relaxed uppercase tracking-widest">
                Reminder: Next payment due on November 15th, 2026.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}

function FeeMetric({ label, value, sub, color = "indigo" }: any) {
  const colors: any = {
    indigo: "text-indigo-600",
    red: "text-red-500",
    emerald: "text-emerald-500",
  };
  return (
    <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm flex flex-col items-center text-center group hover:bg-slate-50 transition-all">
       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
       <h4 className={`text-4xl font-black tracking-tight ${colors[color]}`}>{value}</h4>
       <p className="text-xs text-slate-400 font-medium">{sub}</p>
    </div>
  );
}

function TransactionRow({ name, id, amount, type, status }: any) {
  const statusStyles: any = {
    Completed: "text-emerald-500 bg-emerald-50",
    Pending: "text-amber-500 bg-amber-50",
    Failed: "text-red-500 bg-red-50",
  };
  return (
    <div className="px-8 py-5 flex items-center justify-between group hover:bg-slate-50/50 transition-all">
       <div className="flex items-center gap-6">
          <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-white transition-all shadow-sm">
             <Receipt size={18} />
          </div>
          <div>
             <p className="text-sm font-black text-slate-800">{name}</p>
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{id} • {type}</p>
          </div>
       </div>
       <div className="flex items-center gap-8">
          <span className="text-lg font-black text-slate-900">{amount}</span>
          <span className={`px-2.5 py-1 text-[9px] font-black rounded-lg uppercase tracking-widest w-20 text-center ${statusStyles[status]}`}>{status}</span>
       </div>
    </div>
  );
}
