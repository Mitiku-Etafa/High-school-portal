import React, { useState } from "react";
import {
  QrCode,
  X,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Camera,
  Search,
  UserCheck,
  Bus,
  Clock,
  Sparkles,
  RefreshCw,
  MapPin
} from "lucide-react";
import { cn } from "../lib/utils";

export interface PassengerRecord {
  id: string;
  token: string;
  studentName: string;
  gradeLevel: number;
  section: string;
  routeName: string;
  routeId: string;
  stopName: string;
  feePaid: boolean;
  status: "Boarded" | "Waiting";
  boardedAt?: string;
}

const DEMO_MANIFEST: PassengerRecord[] = [
  {
    id: "p1",
    token: "PASS-ST-2024-8842",
    studentName: "Abebe Mekonnen Haile",
    gradeLevel: 10,
    section: "10B",
    routeName: "Route 12 - Bole / CMC Express",
    routeId: "1",
    stopName: "Bole Medhanealem (Edna Mall)",
    feePaid: true,
    status: "Waiting",
  },
  {
    id: "p2",
    token: "PASS-ST-2024-8843",
    studentName: "Helen Tesfaye Bekele",
    gradeLevel: 11,
    section: "11B",
    routeName: "Route 12 - Bole / CMC Express",
    routeId: "1",
    stopName: "CMC Michael Terminal",
    feePaid: true,
    status: "Boarded",
    boardedAt: "06:34 AM",
  },
  {
    id: "p3",
    token: "PASS-ST-2024-8844",
    studentName: "Yared Tadesse",
    gradeLevel: 12,
    section: "12A",
    routeName: "Route 12 - Bole / CMC Express",
    routeId: "1",
    stopName: "Megenagna Square",
    feePaid: false,
    status: "Waiting",
  },
  {
    id: "p4",
    token: "PASS-ST-2024-8845",
    studentName: "Kaleb Solomon",
    gradeLevel: 9,
    section: "9A",
    routeName: "Route 08 - Mekanisa Line",
    routeId: "2",
    stopName: "Mekanisa Abo",
    feePaid: true,
    status: "Waiting",
  },
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
  currentRouteName?: string;
}

export default function DriverBoardingScannerModal({
  isOpen,
  onClose,
  currentRouteName = "Route 12 - Bole / CMC Express",
}: Props) {
  const [manifest, setManifest] = useState<PassengerRecord[]>(DEMO_MANIFEST);
  const [scanInput, setScanInput] = useState("");
  const [lastScanResult, setLastScanResult] = useState<{
    status: "success" | "warning" | "error";
    title: string;
    message: string;
    passenger?: PassengerRecord;
  } | null>(null);
  const [isScanning, setIsScanning] = useState(true);

  if (!isOpen) return null;

  const handleVerifyToken = (tokenToVerify: string) => {
    const cleanToken = tokenToVerify.trim().toUpperCase();
    if (!cleanToken) return;

    const found = manifest.find(
      (p) =>
        p.token.toUpperCase() === cleanToken ||
        p.id.toUpperCase() === cleanToken ||
        p.studentName.toLowerCase().includes(cleanToken.toLowerCase())
    );

    if (!found) {
      setLastScanResult({
        status: "error",
        title: "BOARDING PASS REJECTED",
        message: `Token "${cleanToken}" not found in institutional transport roster.`,
      });
      return;
    }

    if (found.routeId !== "1" && !found.routeName.includes("Route 12")) {
      setLastScanResult({
        status: "error",
        title: "WRONG ROUTE ASSIGNMENT",
        message: `${found.studentName} is registered for ${found.routeName}, not this bus!`,
        passenger: found,
      });
      return;
    }

    // Mark as boarded
    const nowTime = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    setManifest((prev) =>
      prev.map((p) =>
        p.id === found.id
          ? { ...p, status: "Boarded", boardedAt: nowTime }
          : p
      )
    );

    if (!found.feePaid) {
      setLastScanResult({
        status: "warning",
        title: "BOARDED (FEE PENDING)",
        message: `${found.studentName} boarded at ${found.stopName}. Tuition / Bus fee pending confirmation.`,
        passenger: { ...found, status: "Boarded", boardedAt: nowTime },
      });
    } else {
      setLastScanResult({
        status: "success",
        title: "PASSENGER CLEARED",
        message: `${found.studentName} verified. Stop: ${found.stopName}. Term II Cleared.`,
        passenger: { ...found, status: "Boarded", boardedAt: nowTime },
      });
    }

    setScanInput("");
  };

  const boardedCount = manifest.filter((p) => p.status === "Boarded").length;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
              <Bus size={20} />
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight text-white flex items-center gap-2">
                <span>Driver & Gate Boarding Scanner</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold uppercase">
                  Live Terminal
                </span>
              </h3>
              <p className="text-xs text-slate-400">{currentRouteName}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition cursor-pointer"
            aria-label="Close scanner"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* CAMERA / SCANNER VIEWPORT SIMULATOR */}
          <div className="relative rounded-3xl overflow-hidden bg-slate-950 p-6 text-center text-white border-2 border-slate-800 shadow-inner">
            <div className="max-w-xs mx-auto border-2 border-dashed border-emerald-400/70 rounded-2xl p-6 relative">
              {/* Animated Laser Scanning Line */}
              <div className="absolute left-2 right-2 h-0.5 bg-emerald-400 shadow-[0_0_12px_#34d399] animate-pulse top-1/2 -translate-y-1/2" />

              <div className="w-16 h-16 rounded-2xl bg-white/10 mx-auto flex items-center justify-center text-emerald-400 mb-3">
                <QrCode size={36} />
              </div>
              <p className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                Align Student ID QR / Token
              </p>
              <p className="text-[10px] text-slate-400 mt-1">
                Auto-validates route corridor & fee clearance
              </p>
            </div>

            {/* Quick Demo Token Triggers */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-center gap-2 flex-wrap text-xs">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Tap Demo Pass:</span>
              <button
                onClick={() => handleVerifyToken("PASS-ST-2024-8842")}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-emerald-300 font-mono text-[11px] font-bold cursor-pointer"
              >
                Abebe (Paid)
              </button>
              <button
                onClick={() => handleVerifyToken("PASS-ST-2024-8844")}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 font-mono text-[11px] font-bold cursor-pointer"
              >
                Yared (Fee Due)
              </button>
              <button
                onClick={() => handleVerifyToken("PASS-ST-2024-8845")}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-rose-300 font-mono text-[11px] font-bold cursor-pointer"
              >
                Kaleb (Wrong Bus)
              </button>
            </div>
          </div>

          {/* MANUAL TOKEN INPUT FORM */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleVerifyToken(scanInput);
            }}
            className="flex gap-2"
          >
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Scan or enter token (e.g., PASS-ST-2024-8842 or Student Name)..."
                value={scanInput}
                onChange={(e) => setScanInput(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              Verify Pass
            </button>
          </form>

          {/* SCAN RESULT BANNER */}
          {lastScanResult && (
            <div
              className={cn(
                "p-4 rounded-2xl border flex items-start gap-3 animate-fadeIn",
                lastScanResult.status === "success" && "bg-emerald-50 border-emerald-200 text-emerald-900",
                lastScanResult.status === "warning" && "bg-amber-50 border-amber-200 text-amber-900",
                lastScanResult.status === "error" && "bg-rose-50 border-rose-200 text-rose-900"
              )}
            >
              {lastScanResult.status === "success" && <CheckCircle2 size={20} className="text-emerald-600 shrink-0 mt-0.5" />}
              {lastScanResult.status === "warning" && <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />}
              {lastScanResult.status === "error" && <XCircle size={20} className="text-rose-600 shrink-0 mt-0.5" />}

              <div className="flex-1">
                <p className="font-black text-xs uppercase tracking-wide">{lastScanResult.title}</p>
                <p className="text-xs mt-0.5 leading-relaxed">{lastScanResult.message}</p>
              </div>

              <button
                onClick={() => setLastScanResult(null)}
                className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>
          )}

          {/* PASSENGER BOARDING CHECKLIST */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-black text-slate-900 text-xs uppercase tracking-wider">
                  Passenger Manifest Checklist
                </h4>
                <p className="text-[11px] text-slate-500">Today's assigned riders for this run</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-black bg-blue-50 text-blue-700 border border-blue-200">
                Boarded: {boardedCount} / {manifest.length}
              </span>
            </div>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden max-h-52 overflow-y-auto">
              {manifest.map((p) => (
                <div
                  key={p.id}
                  className="p-3 flex items-center justify-between text-xs hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0",
                        p.status === "Boarded"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-100 text-slate-500"
                      )}
                    >
                      {p.status === "Boarded" ? "✓" : "○"}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{p.studentName}</p>
                      <p className="text-[10px] text-slate-500">
                        {p.stopName} • {p.section}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {p.status === "Boarded" ? (
                      <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                        Boarded at {p.boardedAt}
                      </span>
                    ) : (
                      <button
                        onClick={() => handleVerifyToken(p.token)}
                        className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-[10px] cursor-pointer"
                      >
                        Check In
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <p className="text-[11px] text-slate-500 font-medium">
            Emergency Dispatcher Hotline: <span className="font-bold text-slate-800">+251-911-000-888</span>
          </p>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase tracking-wider cursor-pointer hover:bg-slate-800"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

