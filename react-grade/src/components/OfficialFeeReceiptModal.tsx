import React from "react";
import { Receipt, X, Printer, CheckCircle2, Download, Building } from "lucide-react";

export interface FeeReceiptData {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  paidDate: string;
  status: string;
  paymentMethod: string;
  referenceNumber: string;
}

interface Props {
  receipt: FeeReceiptData | null;
  onClose: () => void;
  studentName?: string;
  studentId?: string;
  gradeLevel?: number;
  section?: string;
}

export default function OfficialFeeReceiptModal({
  receipt,
  onClose,
  studentName = "Abebe Mekonnen Haile",
  studentId = "ST-2024-8842",
  gradeLevel = 10,
  section = "10B",
}: Props) {
  if (!receipt) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 print:p-0 print:bg-white print:static">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden border border-slate-200 animate-fadeIn print:shadow-none print:border-none print:w-full">
        {/* Modal Header (Hidden on Print) */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white print:hidden">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Receipt size={18} />
            </div>
            <div>
              <h3 className="font-black text-white text-base">Official Bursary Payment Receipt</h3>
              <p className="text-[11px] text-slate-400">ERCA & School Financial Ledger Voucher</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close receipt"
            className="p-1.5 hover:bg-white/10 rounded-xl transition cursor-pointer text-slate-400 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Printable Receipt Body */}
        <div className="p-6 sm:p-8 space-y-5 text-xs font-sans text-slate-800" id="official-receipt-print">
          {/* Header */}
          <div className="text-center pb-4 border-b-2 border-slate-900 space-y-1">
            <div className="flex items-center justify-between pb-1">
              <div className="text-left font-mono text-[9px] text-slate-500">
                <p>TIN: 0048192837</p>
                <p>VAT: ET-2024-912</p>
              </div>
              <div className="text-center">
                <h4 className="font-black text-sm uppercase tracking-wider text-slate-900 font-serif">
                  Addis Ababa Model Comprehensive High School
                </h4>
                <p className="text-[10px] text-slate-500 font-medium">Finance & Bursary Administration Directorate</p>
              </div>
              <div className="text-right font-mono text-[9px] text-slate-500">
                <p>Bole Subcity, Woreda 03</p>
                <p>Tel: +251-11-662-0000</p>
              </div>
            </div>

            <div className="inline-block px-4 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase tracking-wider mt-1">
              Official Electronic Cash Receipt Voucher (የክፍያ ደረሰኝ)
            </div>
          </div>

          {/* Meta & Payer Details */}
          <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200 text-[11px]">
            <div>
              <span className="text-slate-400 block text-[9px] font-bold uppercase">Receipt Number:</span>
              <span className="font-mono font-black text-slate-900">REC-2026-{(receipt.referenceNumber || "00000000").slice(-8)}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[9px] font-bold uppercase">Payment Date & Time:</span>
              <span className="font-medium text-slate-800">{receipt.paidDate || "2026-02-15"} • 10:24 AM</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[9px] font-bold uppercase">Student Name:</span>
              <span className="font-bold text-slate-900">{studentName} ({studentId})</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[9px] font-bold uppercase">Class & Stream:</span>
              <span className="font-medium text-slate-800">Grade {gradeLevel} ({section}) • Natural Science</span>
            </div>
          </div>

          {/* Itemized Table */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 text-[10px] font-bold uppercase border-b border-slate-200">
                <tr>
                  <th className="py-2 px-3">Item / Description</th>
                  <th className="py-2 px-3">Semester</th>
                  <th className="py-2 px-3 text-right">Amount (ETB)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                <tr>
                  <td className="py-2.5 px-3">
                    <span className="font-bold text-slate-900">{receipt.name}</span>
                    <p className="text-[10px] text-slate-500">Official tuition invoice & school operational assessment</p>
                  </td>
                  <td className="py-2.5 px-3 text-slate-600">Semester 1 (2026/27)</td>
                  <td className="py-2.5 px-3 text-right font-black text-slate-900">
                    ETB {receipt.amount.toLocaleString()}.00
                  </td>
                </tr>
              </tbody>
              <tfoot className="bg-slate-50 border-t-2 border-slate-900 font-black">
                <tr>
                  <td colSpan={2} className="py-2.5 px-3 text-right uppercase text-[11px] text-slate-700">
                    Total Amount Received:
                  </td>
                  <td className="py-2.5 px-3 text-right text-base text-emerald-700">
                    ETB {receipt.amount.toLocaleString()}.00
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Settlement Channel & Token */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Settlement Channel:</span>
              <span className="font-bold text-indigo-700">{receipt.paymentMethod || "Electronic Bank Clearing"}</span>
              <p className="font-mono text-[10px] text-slate-500 mt-0.5">Ref: {receipt.referenceNumber || "TXN-ETB-883920"}</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Electronic Status:</span>
              <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                <CheckCircle2 size={13} />
                Verified & Cleared
              </span>
            </div>
          </div>

          {/* Signatures & Seal */}
          <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-4 items-end text-center">
            <div>
              <div className="w-16 h-16 mx-auto rounded-full border-2 border-dashed border-emerald-600 text-emerald-800 flex flex-col items-center justify-center p-1 text-[7px] font-black uppercase rotate-[-10deg]">
                <span>BURSAR CLEARED</span>
                <span>2026/27</span>
                <span>PAID</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">Official School Seal</p>
            </div>

            <div className="space-y-4">
              <div className="h-6 border-b border-slate-400"></div>
              <div>
                <p className="font-bold text-slate-800 text-[11px]">School Bursar / Cashier</p>
                <p className="text-[9px] text-slate-400">Authorized Finance Officer</p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Actions (Hidden on Print) */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between print:hidden">
          <button
            onClick={handlePrint}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-md shadow-indigo-500/20 transition cursor-pointer"
          >
            <Printer size={15} />
            <span>Print / Save as PDF</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-white transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

