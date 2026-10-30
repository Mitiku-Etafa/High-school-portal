import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CreditCard,
  Receipt,
  FileText,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Download,
  Printer,
  Search,
  Filter,
  ArrowLeft,
  DollarSign,
  Building,
  Smartphone,
  ShieldCheck,
  X,
  Clock,
  Sparkles
} from "lucide-react";
import { cn } from "../lib/utils";
import { useAuth } from "../context/AuthContext";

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
    name: "Tuition Fee - Installment 1 (Term I)",
    category: "Tuition",
    amount: 6000,
    paidDate: "Oct 15, 2026 • 02:15 PM",
    paymentMethod: "Telebirr",
    referenceNumber: "TB-PAY-991204",
    status: "Completed",
    term: "Semester I"
  },
  {
    id: "2026-FEE-003",
    name: "Tuition Fee - Installment 2 (Term II)",
    category: "Tuition",
    amount: 4000,
    dueDate: "Nov 15, 2026",
    status: "Pending",
    term: "Semester II"
  },
  {
    id: "2026-FEE-004",
    name: "Science Laboratory & Practical Materials",
    category: "Materials",
    amount: 1500,
    paidDate: "Oct 20, 2026 • 11:00 AM",
    paymentMethod: "Cash Voucher",
    referenceNumber: "VCH-2026-042",
    status: "Completed",
    term: "Semester I"
  },
  {
    id: "2026-FEE-005",
    name: "School Bus Transportation (Route 12)",
    category: "Transport",
    amount: 1500,
    dueDate: "Nov 10, 2026",
    status: "Pending",
    term: "Semester II"
  }
];

export default function FeeManagement() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();

  const [transactions, setTransactions] = useState<FeeTransaction[]>(INITIAL_TRANSACTIONS);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReceipt, setSelectedReceipt] = useState<FeeTransaction | null>(null);

  // Payment Modal State
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState<number>(4000);
  const [paymentMethod, setPaymentMethod] = useState<"Telebirr" | "CBE Birr" | "Chapa" | "Bank Transfer">("Telebirr");
  const [payerPhone, setPayerPhone] = useState("+251-911-000-000");
  const [paymentSuccess, setPaymentSuccess] = useState<string | null>(null);

  const studentName = user?.displayName || profile?.displayName || "Jane Doe";
  const studentId = profile?.studentId || "STU-2024-001";
  const gradeLevel = profile?.gradeLevel || 10;
  const section = profile?.section || "10A";

  // Financial Computations
  const totalDue = useMemo(() => {
    return transactions.reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  const paidAmount = useMemo(() => {
    return transactions
      .filter((t) => t.status === "Completed")
      .reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  const outstandingBalance = totalDue - paidAmount;

  // Filtered transactions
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

    // Find first pending item to clear or create payment record
    const pendingItem = transactions.find((t) => t.status === "Pending");
    const txnRef = `${paymentMethod.slice(0, 3).toUpperCase()}-TXN-${Math.floor(100000 + Math.random() * 900000)}`;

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
      // Add a custom paid tuition record
      const newTxn: FeeTransaction = {
        id: `2026-FEE-${Math.floor(100 + Math.random() * 900)}`,
        name: `Supplementary Tuition Payment`,
        category: "Tuition",
        amount: Number(paymentAmount),
        paidDate: "Just now",
        paymentMethod,
        referenceNumber: txnRef,
        status: "Completed",
        term: "Semester II"
      };
      setTransactions((prev) => [newTxn, ...prev]);
    }

    setPaymentSuccess(`Payment of ETB ${paymentAmount.toLocaleString()} via ${paymentMethod} verified! Reference: ${txnRef}`);
    setIsPayModalOpen(false);
    setTimeout(() => setPaymentSuccess(null), 5000);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto p-4 sm:p-6 md:p-8 font-sans">
      {/* 1. HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <button
            onClick={() => navigate("/dashboard")}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 transition mb-2 cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to Student Dashboard</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
              <CreditCard size={22} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                School Fees & Bursary Clearance
              </h1>
              <p className="text-slate-500 font-medium text-xs sm:text-sm mt-0.5">
                {studentName} • ID: {studentId} • Grade {gradeLevel} ({section})
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsPayModalOpen(true)}
            className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs sm:text-sm shadow-lg shadow-indigo-500/25 transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
          >
            <CreditCard size={16} />
            <span>Pay Tuition Online</span>
          </button>
        </div>
      </div>

      {/* Notification Banner */}
      {paymentSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-600" />
            <span>{paymentSuccess}</span>
          </div>
          <button onClick={() => setPaymentSuccess(null)} className="text-emerald-600 hover:text-emerald-900 font-bold">
            ✕
          </button>
        </div>
      )}

      {/* 2. THREE PRIMARY FINANCIAL METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Total Academic Due</span>
            <h3 className="text-3xl font-black text-slate-900 mt-1">ETB {totalDue.toLocaleString()}</h3>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-3 border-t border-slate-100 pt-2 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-slate-400" />
            <span>Full Academic Year 2018 E.C.</span>
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600">Paid So Far</span>
            <h3 className="text-3xl font-black text-emerald-600 mt-1">ETB {paidAmount.toLocaleString()}</h3>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-3 border-t border-slate-100 pt-2 flex items-center gap-1.5">
            <CheckCircle2 size={13} className="text-emerald-500" />
            <span>{transactions.filter(t => t.status === "Completed").length} Verified Receipts Issued</span>
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-rose-600">Pending Balance</span>
            <h3 className="text-3xl font-black text-rose-600 mt-1">ETB {outstandingBalance.toLocaleString()}</h3>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-3 border-t border-slate-100 pt-2 flex items-center gap-1.5">
            <Clock size={13} className="text-amber-500" />
            <span>Installment 2 Due Nov 15th</span>
          </p>
        </div>
      </div>

      {/* 3. MAIN CONTENT: TRANSACTION LEDGER & PAYMENT INFO */}
      <div className="grid grid-cols-12 gap-7 items-start">
        {/* Left (8 cols): Transaction Ledger */}
        <div className="col-span-12 lg:col-span-8 bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">Payment Ledger & Receipts</h3>
              <p className="text-xs text-slate-500">Official fee invoice history and receipt statements</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative w-full sm:w-48">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Filter fees..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="px-6 py-2.5 bg-slate-50/70 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto text-xs font-bold">
            {["All", "Tuition", "Registration", "Materials", "Transport"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-3 py-1 rounded-xl transition cursor-pointer whitespace-nowrap",
                  selectedCategory === cat
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-slate-500 hover:text-slate-900"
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
                  "p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors",
                  item.status === "Completed" ? "hover:bg-slate-50/80 cursor-pointer group" : "bg-white"
                )}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm shrink-0",
                      item.status === "Completed"
                        ? "bg-emerald-50 text-emerald-600 border border-emerald-200/80"
                        : "bg-amber-50 text-amber-600 border border-amber-200/80"
                    )}
                  >
                    <Receipt size={20} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-bold text-sm text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {item.name}
                      </h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                        {item.term}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 mt-1">
                      Invoice ID: <span className="font-mono text-slate-700">{item.id}</span>
                      {item.paidDate && ` • Paid: ${item.paidDate} via ${item.paymentMethod}`}
                      {item.dueDate && ` • Due by ${item.dueDate}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 pl-16 sm:pl-0">
                  <div className="text-left sm:text-right">
                    <span className="text-base font-black text-slate-900 block">
                      ETB {item.amount.toLocaleString()}
                    </span>
                    <span
                      className={cn(
                        "text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full inline-block mt-0.5",
                        item.status === "Completed"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      )}
                    >
                      {item.status}
                    </span>
                  </div>

                  {item.status === "Completed" ? (
                    <button
                      className="px-3 py-1.5 rounded-xl border border-slate-200 group-hover:border-indigo-300 group-hover:bg-white text-xs font-bold text-indigo-600 flex items-center gap-1 shadow-2xs"
                    >
                      <span>Receipt</span>
                      <ChevronRight size={13} />
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setPaymentAmount(item.amount);
                        setIsPayModalOpen(true);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs cursor-pointer"
                    >
                      Pay
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right (4 cols): Quick Pay & Clearance Status */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-slate-950 p-6 sm:p-7 rounded-3xl text-white shadow-xl relative overflow-hidden border border-slate-800">
            <div className="absolute top-0 right-0 w-44 h-44 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-4">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-indigo-300">
                <CreditCard size={24} />
              </div>

              <div>
                <h4 className="text-xl font-black text-white tracking-tight">Pay Fees Instantly</h4>
                <p className="text-xs text-slate-300 leading-relaxed mt-1">
                  Supports instant clearance via Telebirr, CBE Birr, or Bank Transfer. Receipts are generated immediately.
                </p>
              </div>

              <div className="bg-white/5 rounded-2xl p-3 border border-white/10 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-400">Student Account:</span>
                  <span className="font-bold text-white">{studentName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Current Balance:</span>
                  <span className="font-bold text-rose-400">ETB {outstandingBalance.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => setIsPayModalOpen(true)}
                className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-indigo-600/30 cursor-pointer active:scale-95"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>

          <div className="bg-amber-50 rounded-3xl border border-amber-200/80 p-5 space-y-2">
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="text-amber-600" />
              <h5 className="text-xs font-bold uppercase tracking-wider text-amber-800">Exam Hall Ticket Clearance</h5>
            </div>
            <p className="text-xs text-amber-900 leading-relaxed">
              Full examination admission tickets require at least 50% semester tuition clearance. Your current standing: <strong className="text-emerald-700">Eligible for Midterm Exams</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* 4. MODAL: MAKE PAYMENT */}
      {isPayModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden border border-slate-100 animate-fadeIn">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <CreditCard size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight">Pay School Fees</h3>
                  <p className="text-xs text-slate-500">Student: {studentName} ({studentId})</p>
                </div>
              </div>
              <button
                onClick={() => setIsPayModalOpen(false)}
                className="p-2 hover:bg-slate-200/60 rounded-xl transition cursor-pointer"
              >
                <X size={18} className="text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleMakePayment} className="p-6 space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Select Payment Gateway
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {(["Telebirr", "CBE Birr", "Chapa", "Bank Transfer"] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={cn(
                        "p-3 rounded-2xl border text-xs font-bold transition flex items-center gap-2 cursor-pointer",
                        paymentMethod === method
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-2xs"
                          : "border-slate-200 hover:bg-slate-50 text-slate-700"
                      )}
                    >
                      <Smartphone size={14} className="text-indigo-600" />
                      <span>{method}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Payment Amount (ETB)
                </label>
                <input
                  type="number"
                  min="100"
                  step="100"
                  required
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-900 text-sm focus:border-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Payer Phone Number / Account
                </label>
                <input
                  type="text"
                  required
                  value={payerPhone}
                  onChange={(e) => setPayerPhone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-medium text-slate-700 text-xs focus:border-indigo-500 outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsPayModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black shadow-md shadow-indigo-500/20 transition cursor-pointer active:scale-95"
                >
                  Confirm & Pay ETB {paymentAmount.toLocaleString()}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. MODAL: OFFICIAL RECEIPT VIEWER */}
      {selectedReceipt && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden border border-slate-100 animate-fadeIn">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-2">
                <Receipt size={18} className="text-emerald-600" />
                <h3 className="font-black text-slate-900 text-base">Official Payment Receipt</h3>
              </div>
              <button
                onClick={() => setSelectedReceipt(null)}
                className="p-1.5 hover:bg-slate-200/60 rounded-xl transition cursor-pointer"
              >
                <X size={16} className="text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs font-sans">
              <div className="text-center pb-3 border-b border-slate-100">
                <h4 className="font-black text-base text-slate-900">HIGH SCHOOL PORTAL</h4>
                <p className="text-[10px] text-slate-400">Finance & Bursary Office • Addis Ababa</p>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase mt-1.5">
                  Verified Payment Cleared
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Student Full Name:</span>
                  <span className="font-bold text-slate-900">{studentName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Student ID / Grade:</span>
                  <span className="font-bold text-slate-900">{studentId} • Grade {gradeLevel} ({section})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Item Description:</span>
                  <span className="font-bold text-slate-900">{selectedReceipt.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Date Paid:</span>
                  <span className="font-medium text-slate-700">{selectedReceipt.paidDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Payment Gateway:</span>
                  <span className="font-bold text-indigo-600">{selectedReceipt.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Transaction Ref:</span>
                  <span className="font-mono text-slate-800 font-bold">{selectedReceipt.referenceNumber}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-between items-baseline">
                <span className="font-bold text-slate-700 text-sm">Total Paid:</span>
                <span className="text-xl font-black text-emerald-600">
                  ETB {selectedReceipt.amount.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <button
                onClick={handlePrintReceipt}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition cursor-pointer"
              >
                <Printer size={14} />
                <span>Print Receipt</span>
              </button>

              <button
                onClick={() => setSelectedReceipt(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-white transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
