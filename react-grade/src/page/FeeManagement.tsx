import React, { useState, useEffect, useMemo } from "react";
import {
  CreditCard,
  Receipt,
  CheckCircle2,
  Search,
  Clock,
  Smartphone,
  AlertCircle,
  X
} from "lucide-react";
import { cn } from "../lib/utils";
import { useAuth } from "../context/AuthContext";
import OfficialFeeReceiptModal from "../components/OfficialFeeReceiptModal";

interface FeeTransaction {
  id: string;
  name: string;
  category: "Tuition" | "Registration" | "Materials" | "Transport" | "Examination";
  amount: number;
  dueDate: string;
  paidDate?: string;
  paymentMethod?: string;
  referenceNumber?: string;
  status: "Completed" | "Pending" | "Overdue";
  term: string;
}

export default function FeeManagement() {
  const { user, profile, role } = useAuth();

  const [transactions, setTransactions] = useState<FeeTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReceipt, setSelectedReceipt] = useState<FeeTransaction | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isPayModalOpen, setIsPayModalOpen] = useState<boolean>(false);
  const [paymentAmount, setPaymentAmount] = useState<number>(4500);
  const [paymentMethod, setPaymentMethod] = useState<"Telebirr" | "CBE Birr" | "Chapa" | "Bank Transfer">("Telebirr");
  const [payerPhone, setPayerPhone] = useState<string>("");
  const [paymentSuccess, setPaymentSuccess] = useState<string | null>(null);

  const fetchFees = () => {
    setLoading(true);
    const endpoint = role === "student" && user?.id ? `/api/fees/student/${user.id}` : "/api/fees";
    fetch(endpoint)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) {
          const mapped: FeeTransaction[] = data.map((item: any, idx: number) => ({
            id: item.transactionId || `FEE-${item.id || idx + 1}`,
            name: `${item.type ? item.type.toUpperCase() : "TUITION"} FEE (${item.studentId || "Student"})`,
            category: item.type === "library" ? "Materials" : "Tuition",
            amount: Number(item.amount) || 0,
            dueDate: item.dueDate || "N/A",
            paidDate: item.paidAt ? new Date(item.paidAt).toLocaleDateString() : undefined,
            paymentMethod: item.transactionId ? "Online Gateway" : undefined,
            referenceNumber: item.transactionId || `TXN-${item.id}`,
            status: item.status === "paid" ? "Completed" : item.status === "overdue" ? "Overdue" : "Pending",
            term: "Current Term"
          }));
          setTransactions(mapped);
        } else {
          setTransactions([]);
        }
      })
      .catch(() => setTransactions([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchFees();
  }, [user, role]);

  const totalDue = useMemo(() => transactions.reduce((acc, curr) => acc + curr.amount, 0), [transactions]);
  const paidAmount = useMemo(
    () => transactions.filter((t) => t.status === "Completed").reduce((acc, curr) => acc + curr.amount, 0),
    [transactions]
  );
  const outstandingBalance = totalDue - paidAmount;

  const studentName = profile?.displayName || user?.displayName || "Student";
  const studentId = profile?.studentId || user?.id || "—";
  const gradeLevel = profile?.gradeLevel || "N/A";
  const section = profile?.section || "N/A";

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesCategory = selectedCategory === "All" || t.category === selectedCategory;
      const matchesSearch =
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [transactions, selectedCategory, searchQuery]);

  const handleMakePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentAmount <= 0) return;

    const txnRef = `${paymentMethod.slice(0, 3).toUpperCase()}-TXN-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      const res = await fetch("/api/fees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: user?.id || studentId,
          type: "tuition",
          amount: Number(paymentAmount),
          dueDate: new Date().toISOString().split("T")[0],
          status: "paid",
          paidAt: new Date().toISOString(),
          transactionId: txnRef
        })
      });
      if (res.ok) {
        setPaymentSuccess(`Payment of ETB ${paymentAmount.toLocaleString()} recorded in MySQL via ${paymentMethod}.`);
        fetchFees();
      }
    } catch (err) {
      console.warn("Failed to persist fee to DB:", err);
    }

    setIsPayModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1">
            <span>Finance</span>
            <span>•</span>
            <span className="text-[#0088cc]">Tuition & Clearance</span>
          </div>
          <h1 className="page-title">School Fees & Bursary Clearance</h1>
          <p className="page-subtitle">
            {studentName} • ID: {studentId}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button onClick={() => setIsPayModalOpen(true)} className="btn-primary">
            <CreditCard size={15} />
            <span>Record / Pay Fee</span>
          </button>
        </div>
      </div>

      {paymentSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
            <span>{paymentSuccess}</span>
          </div>
          <button onClick={() => setPaymentSuccess(null)} className="text-emerald-600 hover:text-emerald-900 font-bold px-1">✕</button>
        </div>
      )}

      {/* Real DB Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="page-card flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Billed</span>
            <h3 className="text-2xl font-black text-slate-900 mt-1">ETB {totalDue.toLocaleString()}</h3>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-3 border-t border-slate-100 pt-2">
            {transactions.length} Fee Record(s) in MySQL
          </p>
        </div>

        <div className="page-card flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">Paid to Date</span>
            <h3 className="text-2xl font-black text-emerald-600 mt-1">ETB {paidAmount.toLocaleString()}</h3>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-3 border-t border-slate-100 pt-2 flex items-center gap-1.5">
            <CheckCircle2 size={13} className="text-emerald-500" />
            <span>{transactions.filter((t) => t.status === "Completed").length} Paid Receipt(s)</span>
          </p>
        </div>

        <div className="page-card flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600">Pending Balance</span>
            <h3 className="text-2xl font-black text-rose-600 mt-1">ETB {outstandingBalance.toLocaleString()}</h3>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-3 border-t border-slate-100 pt-2 flex items-center gap-1.5">
            <Clock size={13} className="text-amber-500" />
            <span>{transactions.filter((t) => t.status !== "Completed").length} Pending Invoice(s)</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 items-start">
        <div className="col-span-12 lg:col-span-8 page-card !p-0 overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">Payment Ledger & Receipts</h3>
              <p className="text-xs text-slate-400">Live fee records from MySQL</p>
            </div>
            <div className="relative w-full sm:w-60">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search invoices..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200/80 text-xs text-slate-800"
              />
            </div>
          </div>

          <div className="px-5 py-2 bg-slate-50/70 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto text-xs font-semibold">
            {["All", "Tuition", "Registration", "Materials", "Transport"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-3 py-1 rounded-lg transition cursor-pointer whitespace-nowrap text-xs",
                  selectedCategory === cat ? "bg-[#0088cc] text-white font-bold" : "text-slate-600 hover:bg-slate-200/50"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="p-10 text-center text-xs text-slate-400">Loading fee records...</div>
          ) : filteredTransactions.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {filteredTransactions.map((item) => (
                <div
                  key={item.id}
                  onClick={() => item.status === "Completed" && setSelectedReceipt(item)}
                  className={cn(
                    "p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors",
                    item.status === "Completed" ? "hover:bg-slate-50 cursor-pointer group" : "bg-white"
                  )}
                >
                  <div className="flex items-start gap-3.5">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                      item.status === "Completed" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                    )}>
                      <Receipt size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{item.name}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Invoice: <span className="font-mono">{item.id}</span>
                        {item.paidDate ? ` • Paid: ${item.paidDate}` : ` • Due: ${item.dueDate}`}
                      </p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="text-sm font-bold text-slate-900 block">ETB {item.amount.toLocaleString()}</span>
                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full inline-block mt-0.5",
                      item.status === "Completed" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                    )}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-14 text-center text-xs text-slate-400">
              No fee transactions recorded in the database yet.
            </div>
          )}
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-4">
          <div className="page-card space-y-4">
            <div className="w-10 h-10 bg-sky-50 text-[#0088cc] border border-sky-100 rounded-xl flex items-center justify-center">
              <CreditCard size={20} />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900">Record Fee Payment</h4>
              <p className="text-xs text-slate-500 mt-1">Payments are saved directly into the MySQL Fees table.</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-xs space-y-1.5">
              <div className="flex justify-between"><span className="text-slate-400">Account:</span><span className="font-bold">{studentName}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Outstanding:</span><span className="font-bold text-rose-600">ETB {outstandingBalance.toLocaleString()}</span></div>
            </div>
            <button onClick={() => setIsPayModalOpen(true)} className="btn-primary w-full justify-center py-2.5">
              Make Payment
            </button>
          </div>

          <div className="page-card !bg-amber-50/50 !border-amber-200/80 space-y-2">
            <div className="flex items-center gap-2">
              <AlertCircle size={15} className="text-amber-600" />
              <h5 className="text-xs font-bold uppercase tracking-wider text-amber-800">Clearance Rule</h5>
            </div>
            <p className="text-xs text-amber-900 leading-relaxed">
              Current balance: <strong>ETB {outstandingBalance.toLocaleString()}</strong> ({transactions.length === 0 ? "No pending fees billed" : outstandingBalance === 0 ? "Cleared" : "Payment pending"}).
            </p>
          </div>
        </div>
      </div>

      {isPayModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden border border-slate-100">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-sm font-bold text-slate-900">Pay School Fees</h3>
              <button onClick={() => setIsPayModalOpen(false)} className="p-1.5 hover:bg-slate-200/60 rounded-lg cursor-pointer">
                <X size={16} className="text-slate-400" />
              </button>
            </div>
            <form onSubmit={handleMakePayment} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {(["Telebirr", "CBE Birr", "Chapa", "Bank Transfer"] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={cn(
                      "p-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 cursor-pointer",
                      paymentMethod === method ? "border-[#0088cc] bg-sky-50 text-[#0088cc]" : "border-slate-200 text-slate-700"
                    )}
                  >
                    <Smartphone size={14} /> <span>{method}</span>
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Amount (ETB)</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Payer Phone / Reference</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 0911..."
                  value={payerPhone}
                  onChange={(e) => setPayerPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsPayModalOpen(false)} className="btn-secondary text-xs">Cancel</button>
                <button type="submit" className="btn-primary text-xs">Confirm & Pay ETB {paymentAmount.toLocaleString()}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <OfficialFeeReceiptModal
        receipt={
          selectedReceipt
            ? {
                ...selectedReceipt,
                paidDate: selectedReceipt.paidDate || selectedReceipt.dueDate || "-",
                paymentMethod: selectedReceipt.paymentMethod || "N/A",
                referenceNumber: selectedReceipt.referenceNumber || "N/A",
              }
            : null
        }
        onClose={() => setSelectedReceipt(null)}
        studentName={studentName}
        studentId={studentId}
        gradeLevel={gradeLevel}
        section={section}
      />
    </div>
  );
}
