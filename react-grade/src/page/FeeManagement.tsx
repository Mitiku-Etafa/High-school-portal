import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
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
  dueDate?: string;
  paidDate?: string;
  paymentMethod?: string;
  referenceNumber?: string;
  status: "Completed" | "Pending" | "Overdue";
  term: string;
}

const INITIAL_TRANSACTIONS: FeeTransaction[] = [
  {
    id: "2026-FEE-001",
    name: "Annual Registration & Matriculation Fee",
    category: "Registration",
    amount: 2000,
    paidDate: "Oct 10, 2026 • 10:30 AM",
    paymentMethod: "CBE Birr",
    referenceNumber: "CBE-TXN-884192",
    status: "Completed",
    term: "Semester I"
  },
  {
    id: "2026-FEE-002",
    name: "Semester I Tuition - Installment 1",
    category: "Tuition",
    amount: 4500,
    paidDate: "Oct 12, 2026 • 02:15 PM",
    paymentMethod: "Telebirr",
    referenceNumber: "TB-PAY-991204",
    status: "Completed",
    term: "Semester I"
  },
  {
    id: "2026-FEE-003",
    name: "Laboratory & STEM Materials Fee",
    category: "Materials",
    amount: 1200,
    paidDate: "Oct 15, 2026 • 09:00 AM",
    paymentMethod: "Telebirr",
    referenceNumber: "TB-PAY-441092",
    status: "Completed",
    term: "Semester I"
  },
  {
    id: "2026-FEE-004",
    name: "Semester I Tuition - Installment 2",
    category: "Tuition",
    amount: 4500,
    dueDate: "Nov 15, 2026",
    status: "Pending",
    term: "Semester I"
  },
  {
    id: "2026-FEE-005",
    name: "National Examination Registration Fee",
    category: "Examination",
    amount: 800,
    dueDate: "Dec 01, 2026",
    status: "Pending",
    term: "Semester I"
  }
];

export default function FeeManagement() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();

  const [transactions, setTransactions] = useState<FeeTransaction[]>(INITIAL_TRANSACTIONS);
  const [selectedReceipt, setSelectedReceipt] = useState<FeeTransaction | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isPayModalOpen, setIsPayModalOpen] = useState<boolean>(false);
  const [paymentAmount, setPaymentAmount] = useState<number>(4500);
  const [paymentMethod, setPaymentMethod] = useState<"Telebirr" | "CBE Birr" | "Chapa" | "Bank Transfer">("Telebirr");
  const [payerPhone, setPayerPhone] = useState<string>("0911223344");
  const [paymentSuccess, setPaymentSuccess] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/fees")
      .then((res) => {
        if (!res.ok) throw new Error("Network error fetching fees");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const mapped: FeeTransaction[] = data.map((item: any, idx: number) => ({
            id: item.transactionId || `2026-FEE-DB-${idx + 1}`,
            name: `${item.type ? item.type.toUpperCase() : "ACADEMIC"} FEE - ${item.status || "Pending"}`,
            category: "Tuition",
            amount: Number(item.amount) || 0,
            dueDate: item.dueDate || undefined,
            paidDate: item.paidAt ? new Date(item.paidAt).toLocaleDateString() : undefined,
            paymentMethod: "Online Gateway",
            referenceNumber: item.transactionId || `TXN-${item.id}`,
            status: item.status === "paid" ? "Completed" : "Pending",
            term: "Semester I"
          }));
          setTransactions((prev) => {
            const existingIds = new Set(mapped.map((m) => m.id));
            const uniquePrev = prev.filter((p) => !existingIds.has(p.id));
            return [...mapped, ...uniquePrev];
          });
        }
      })
      .catch((err) => {
        console.warn("Using default simulated fee schedule:", err);
      });
  }, []);

  const totalDue = useMemo(() => {
    return transactions.reduce((acc, curr) => acc + curr.amount, 0);
  }, [transactions]);

  const paidAmount = useMemo(() => {
    return transactions
      .filter((t) => t.status === "Completed")
      .reduce((acc, curr) => acc + curr.amount, 0);
  }, [transactions]);

  const outstandingBalance = totalDue - paidAmount;

  const studentName = profile?.displayName || user?.displayName || "Student User";
  const studentId = "HS-2023-1042";
  const gradeLevel = profile?.gradeLevel || 10;
  const section = profile?.section || "10A";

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

  const handleMakePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentAmount <= 0) return;

    const pendingItem = transactions.find((t) => t.status === "Pending");
    const txnRef = `${paymentMethod.slice(0, 3).toUpperCase()}-TXN-${Math.floor(100000 + Math.random() * 900000)}`;

    fetch("/api/fees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentId: user?.id || "student-1",
        type: "tuition",
        amount: Number(paymentAmount),
        dueDate: new Date().toISOString().split("T")[0],
        status: "paid",
        paidAt: new Date().toISOString(),
        transactionId: txnRef
      })
    }).catch((err) => console.warn("Failed to persist fee to DB:", err));

    if (pendingItem) {
      setTransactions((prev) =>
        prev.map((t) =>
          t.id === pendingItem.id
            ? {
                ...t,
                status: "Completed",
                paidDate: "Just now",
                paymentMethod,
                referenceNumber: txnRef
              }
            : t
        )
      );
    } else {
      const newTxn: FeeTransaction = {
        id: `2026-FEE-${Math.floor(100 + Math.random() * 900)}`,
        name: `Supplementary Tuition Payment`,
        category: "Tuition",
        amount: Number(paymentAmount),
        paidDate: "Just now",
        paymentMethod,
        referenceNumber: txnRef,
        status: "Completed",
        term: "Semester I"
      };
      setTransactions((prev) => [newTxn, ...prev]);
    }

    setPaymentSuccess(`Payment of ETB ${paymentAmount.toLocaleString()} completed successfully via ${paymentMethod}! Receipt is ready.`);
    setIsPayModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Clean Page Header (No Welcome Box) */}
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1">
            <span>Finance</span>
            <span>•</span>
            <span className="text-[#0088cc]">Tuition & Clearance</span>
          </div>
          <h1 className="page-title">School Fees & Bursary Clearance</h1>
          <p className="page-subtitle">
            {studentName} • ID: {studentId} • Grade {gradeLevel} ({section})
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsPayModalOpen(true)}
            className="btn-primary"
          >
            <CreditCard size={15} />
            <span>Pay Tuition Online</span>
          </button>
        </div>
      </div>

      {paymentSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
            <span>{paymentSuccess}</span>
          </div>
          <button onClick={() => setPaymentSuccess(null)} className="text-emerald-600 hover:text-emerald-900 font-bold px-1">
            ✕
          </button>
        </div>
      )}

      {/* Financial Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="page-card flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Academic Due</span>
            <h3 className="text-2xl font-black text-slate-900 mt-1">ETB {totalDue.toLocaleString()}</h3>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-3 border-t border-slate-100 pt-2 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-slate-400" />
            <span>Full Academic Year 2018 E.C.</span>
          </p>
        </div>

        <div className="page-card flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">Paid to Date</span>
            <h3 className="text-2xl font-black text-emerald-600 mt-1">ETB {paidAmount.toLocaleString()}</h3>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-3 border-t border-slate-100 pt-2 flex items-center gap-1.5">
            <CheckCircle2 size={13} className="text-emerald-500" />
            <span>{transactions.filter(t => t.status === "Completed").length} Verified Receipts Issued</span>
          </p>
        </div>

        <div className="page-card flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600">Pending Balance</span>
            <h3 className="text-2xl font-black text-rose-600 mt-1">ETB {outstandingBalance.toLocaleString()}</h3>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-3 border-t border-slate-100 pt-2 flex items-center gap-1.5">
            <Clock size={13} className="text-amber-500" />
            <span>Next Installment Due Nov 15th</span>
          </p>
        </div>
      </div>

      {/* Main Ledger Content */}
      <div className="grid grid-cols-12 gap-6 items-start">
        {/* Transaction Ledger Table */}
        <div className="col-span-12 lg:col-span-8 page-card !p-0 overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">Payment Ledger & Receipts</h3>
              <p className="text-xs text-slate-400">Official fee invoice history and receipts</p>
            </div>

            <div className="relative w-full sm:w-60">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search invoices..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200/80 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0088cc]/20 focus:border-[#0088cc]"
              />
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="px-5 py-2 bg-slate-50/70 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto text-xs font-semibold">
            {["All", "Tuition", "Registration", "Materials", "Transport"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-3 py-1 rounded-lg transition cursor-pointer whitespace-nowrap text-xs",
                  selectedCategory === cat
                    ? "bg-[#0088cc] text-white shadow-xs font-bold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Transactions List */}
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
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0",
                      item.status === "Completed"
                        ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                        : "bg-amber-50 text-amber-600 border border-amber-100"
                    )}
                  >
                    <Receipt size={18} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-bold text-sm text-slate-900 group-hover:text-[#0088cc] transition-colors">
                        {item.name}
                      </h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                        {item.term}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 mt-0.5">
                      Invoice: <span className="font-mono text-slate-700">{item.id}</span>
                      {item.paidDate && ` • Paid: ${item.paidDate} via ${item.paymentMethod}`}
                      {item.dueDate && ` • Due by ${item.dueDate}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 pl-14 sm:pl-0">
                  <div className="text-left sm:text-right">
                    <span className="text-sm font-bold text-slate-900 block">
                      ETB {item.amount.toLocaleString()}
                    </span>
                    <span
                      className={cn(
                        "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full inline-block mt-0.5",
                        item.status === "Completed"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                          : "bg-amber-50 text-amber-700 border border-amber-100"
                      )}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right (4 cols): Quick Pay Info Card */}
        <div className="col-span-12 lg:col-span-4 space-y-4">
          <div className="page-card space-y-4">
            <div className="w-10 h-10 bg-sky-50 text-[#0088cc] border border-sky-100 rounded-xl flex items-center justify-center">
              <CreditCard size={20} />
            </div>

            <div>
              <h4 className="text-base font-bold text-slate-900">Instant Online Payment</h4>
              <p className="text-xs text-slate-500 leading-relaxed mt-1">
                Direct settlement via Telebirr, CBE Birr, or Bank Transfer. Verified receipt generated instantly.
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Student Account:</span>
                <span className="font-bold text-slate-800">{studentName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Outstanding:</span>
                <span className="font-bold text-rose-600">ETB {outstandingBalance.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => setIsPayModalOpen(true)}
              className="btn-primary w-full justify-center py-2.5"
            >
              Proceed to Pay
            </button>
          </div>

          <div className="page-card !bg-amber-50/50 !border-amber-200/80 space-y-2">
            <div className="flex items-center gap-2">
              <AlertCircle size={15} className="text-amber-600" />
              <h5 className="text-xs font-bold uppercase tracking-wider text-amber-800">Exam Hall Ticket Clearance</h5>
            </div>
            <p className="text-xs text-amber-900 leading-relaxed">
              Examination hall tickets require at least 50% tuition clearance. Your current status: <strong className="text-emerald-700 font-bold">Eligible for Midterms</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {isPayModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl overflow-hidden border border-slate-100">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-[#0088cc] border border-sky-100 flex items-center justify-center font-bold">
                  <CreditCard size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Pay School Fees</h3>
                  <p className="text-[11px] text-slate-400">{studentName} ({studentId})</p>
                </div>
              </div>
              <button
                onClick={() => setIsPayModalOpen(false)}
                className="p-1.5 hover:bg-slate-200/60 rounded-lg transition cursor-pointer"
              >
                <X size={16} className="text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleMakePayment} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Select Payment Gateway
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(["Telebirr", "CBE Birr", "Chapa", "Bank Transfer"] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={cn(
                        "p-2.5 rounded-xl border text-xs font-bold transition flex items-center gap-2 cursor-pointer",
                        paymentMethod === method
                          ? "border-[#0088cc] bg-sky-50 text-[#0088cc] shadow-xs"
                          : "border-slate-200 hover:bg-slate-50 text-slate-700"
                      )}
                    >
                      <Smartphone size={14} className="text-[#0088cc]" />
                      <span>{method}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Payment Amount (ETB)
                </label>
                <input
                  type="number"
                  min="100"
                  step="100"
                  required
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 focus:border-[#0088cc] focus:ring-2 focus:ring-[#0088cc]/20 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Payer Phone Number / Account
                </label>
                <input
                  type="text"
                  required
                  value={payerPhone}
                  onChange={(e) => setPayerPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:border-[#0088cc] focus:ring-2 focus:ring-[#0088cc]/20 outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsPayModalOpen(false)}
                  className="btn-secondary text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary text-xs"
                >
                  Confirm & Pay ETB {paymentAmount.toLocaleString()}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Official Receipt Viewer Modal */}
      <OfficialFeeReceiptModal
        receipt={selectedReceipt}
        onClose={() => setSelectedReceipt(null)}
        studentName={studentName}
        studentId={studentId}
        gradeLevel={gradeLevel}
        section={section}
      />
    </div>
  );
}
