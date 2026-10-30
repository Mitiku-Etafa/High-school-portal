import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CreditCard,
  Shield,
  Download,
  Printer,
  MapPin,
  QrCode,
  ArrowLeft,
  RotateCw,
  Sparkles,
  PhoneCall,
  Heart,
  CheckCircle2,
  Calendar,
  Layers,
  GraduationCap,
  ShieldCheck,
  AlertTriangle
} from "lucide-react";
import { cn } from "../lib/utils";
import { useAuth } from "../context/AuthContext";

export default function IdentityCard() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();

  const [cardSide, setCardSide] = useState<"front" | "back">("front");
  const [nfcScanning, setNfcScanning] = useState(false);
  const [nfcSuccess, setNfcSuccess] = useState(false);

  const studentName = user?.displayName || profile?.displayName || "Jane Doe";
  const studentId = profile?.studentId || "STU-2024-001";
  const gradeLevel = profile?.gradeLevel || 10;
  const section = profile?.section || "10A";
  const stream = profile?.stream || (Number(gradeLevel) >= 11 ? "Natural Science Track" : "General Secondary Track");
  const emergencyPhone = profile?.emergencyContact || "+251-911-234-567";
  const advisor = profile?.advisorName || "Mr. John Smith";

  const handlePrint = () => {
    window.print();
  };

  const handleSimulateGateScan = () => {
    setNfcScanning(true);
    setTimeout(() => {
      setNfcScanning(false);
      setNfcSuccess(true);
      setTimeout(() => setNfcSuccess(false), 4000);
    }, 1200);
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
                Digital Student Identification
              </h1>
              <p className="text-slate-500 font-medium text-xs sm:text-sm mt-0.5">
                Official MOE Smart ID Card • Academic Year 2018 E.C. (2025/2026)
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setCardSide((prev) => (prev === "front" ? "back" : "front"))}
            className="px-4 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white font-bold text-xs text-slate-700 transition flex items-center gap-2 shadow-2xs hover:bg-slate-50 active:scale-95 cursor-pointer"
          >
            <RotateCw size={15} className="text-indigo-600" />
            <span>Flip to {cardSide === "front" ? "Back View" : "Front View"}</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition flex items-center gap-2 active:scale-95 cursor-pointer"
          >
            <Printer size={15} />
            <span>Print Official ID Slip</span>
          </button>
        </div>
      </div>

      {/* Gate Pass Verification Notice */}
      {nfcSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-emerald-600" />
            <span>Campus Gate Sensor: Active Student Identity Verified! Gate Access Granted.</span>
          </div>
          <button onClick={() => setNfcSuccess(false)} className="text-emerald-600 font-bold">✕</button>
        </div>
      )}

      {/* 2. CARD DISPLAY ARENA */}
      <div className="flex flex-col items-center justify-center py-6 sm:py-10">
        <div className="relative w-full max-w-[480px]">
          {/* Card Container */}
          <div
            className={cn(
              "w-full aspect-[1.6/1] rounded-[36px] shadow-2xl relative overflow-hidden text-white flex flex-col justify-between p-7 sm:p-8 transition-all duration-500 border border-slate-700/60 select-none",
              cardSide === "front"
                ? "bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950"
                : "bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950"
            )}
          >
            {/* Holographic Security Diagonal Stripe */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-500/10 skew-x-[-22deg] translate-x-24 pointer-events-none" />
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 right-12 w-48 h-48 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

            {/* FRONT SIDE */}
            {cardSide === "front" ? (
              <>
                {/* Card Top Strip */}
                <div className="flex justify-between items-start relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-blue-500 flex items-center justify-center text-white shadow-md">
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <h4 className="text-xs font-black tracking-wider uppercase text-white">HIGH SCHOOL PORTAL</h4>
                      <p className="text-[9px] font-bold text-indigo-300 uppercase tracking-widest">
                        Ministry of Education • Ethiopia
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[9px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-emerald-300 border border-emerald-400/30">
                      Active 2026
                    </span>
                  </div>
                </div>

                {/* Middle: Student Picture & Info */}
                <div className="flex items-center gap-6 relative z-10 my-auto">
                  {/* Photo Avatar */}
                  <div className="w-24 h-28 rounded-2xl bg-slate-800 border-2 border-indigo-400/40 p-1 shrink-0 shadow-lg relative">
                    <div className="w-full h-full bg-gradient-to-br from-indigo-700 to-slate-800 rounded-xl flex items-center justify-center font-black text-3xl text-white">
                      {studentName.charAt(0)}
                    </div>
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center text-[10px] text-white">
                      ✓
                    </span>
                  </div>

                  {/* Student Details */}
                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-tight">
                      {studentName}
                    </h3>
                    <p className="text-xs font-bold text-indigo-200">
                      Grade {gradeLevel} • Section {section}
                    </p>
                    <p className="text-[11px] text-slate-300 font-medium">
                      {stream}
                    </p>
                    <div className="pt-2 flex items-center gap-2">
                      <span className="text-[9px] font-bold text-slate-400 uppercase">ID NO:</span>
                      <span className="font-mono text-sm font-black text-white tracking-wider bg-white/10 px-2 py-0.5 rounded border border-white/10">
                        {studentId}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Bar: QR Code & Valid Tag */}
                <div className="flex justify-between items-end relative z-10 pt-2 border-t border-white/10">
                  <div className="space-y-0.5">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <MapPin size={10} className="text-indigo-400" /> Addis Ababa Main Campus
                    </p>
                    <p className="text-[9px] text-slate-400 font-medium">Advisor: {advisor}</p>
                  </div>

                  <div className="w-11 h-11 bg-white rounded-xl p-1 shadow-md shrink-0">
                    <QrCode className="w-full h-full text-slate-900" />
                  </div>
                </div>
              </>
            ) : (
              /* BACK SIDE */
              <>
                <div className="flex justify-between items-center relative z-10 pb-2 border-b border-white/10">
                  <span className="text-[10px] font-black uppercase tracking-wider text-indigo-300">
                    Emergency & Medical Profile
                  </span>
                  <span className="text-[9px] font-mono text-slate-400">Card S/N: 2026-ETH-{studentId.replace(/[^0-9]/g, "")}</span>
                </div>

                <div className="space-y-2.5 relative z-10 my-auto text-xs">
                  <div className="bg-white/5 p-3 rounded-2xl border border-white/10 space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-slate-400 font-medium">Blood Group:</span>
                      <span className="font-black text-rose-300 bg-rose-500/20 px-2 py-0.5 rounded">O+ Positive</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400 font-medium">Guardian Contact:</span>
                      <span className="font-mono font-bold text-white">{emergencyPhone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400 font-medium">Sports Clearance:</span>
                      <span className="font-bold text-emerald-300">Full Clearance Certified</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-[10px] text-slate-300 leading-relaxed">
                    This card remains property of the High School. Must be presented upon request for examinations, library borrowing, and transportation boarding. If found, please return to Registrar Office.
                  </div>
                </div>

                <div className="flex justify-between items-center relative z-10 pt-2 border-t border-white/10 text-[9px] text-slate-400">
                  <span>Registrar Office Seal Verified</span>
                  <span className="font-mono text-indigo-300 font-bold">Expires: July 2027</span>
                </div>
              </>
            )}
          </div>

          {/* Quick Flip Button Below Card */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <button
              onClick={() => setCardSide((prev) => (prev === "front" ? "back" : "front"))}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition flex items-center gap-1 cursor-pointer"
            >
              <RotateCw size={13} />
              <span>Tap card to view {cardSide === "front" ? "reverse side (emergency info)" : "front side (photo & barcode)"}</span>
            </button>
          </div>
        </div>

        {/* 3. CARD ACTION BUTTONS */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg w-full">
          <button
            onClick={handleSimulateGateScan}
            disabled={nfcScanning}
            className="p-4 rounded-2xl border border-slate-200/90 bg-white hover:bg-slate-50 transition-all flex items-center justify-between group shadow-xs cursor-pointer disabled:opacity-50"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                <QrCode size={18} />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-sm text-slate-900">Scan at Campus Gate</h4>
                <p className="text-[11px] text-slate-400">Test barcode & gate reader</p>
              </div>
            </div>
            <span className="text-xs font-bold text-indigo-600 group-hover:translate-x-0.5 transition-transform">
              {nfcScanning ? "Scanning..." : "Scan"}
            </span>
          </button>

          <button
            onClick={handlePrint}
            className="p-4 rounded-2xl border border-slate-200/90 bg-white hover:bg-slate-50 transition-all flex items-center justify-between group shadow-xs cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <Download size={18} />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-sm text-slate-900">Download Printable ID</h4>
                <p className="text-[11px] text-slate-400">Export high-res PDF badge</p>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-600 group-hover:translate-x-0.5 transition-transform">
              Print
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
