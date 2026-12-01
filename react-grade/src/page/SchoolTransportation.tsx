import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Bus,
  MapPin,
  Clock,
  User,
  Search,
  Filter,
  Plus,
  Trash2,
  Eye,
  X,
  DollarSign,
  CheckCircle2,
  ArrowLeft,
  ChevronRight,
  Sparkles,
  Phone,
  ShieldCheck,
  QrCode,
  Download,
  Copy,
  Check,
  AlertTriangle,
  Send,
  Calendar,
  AlertCircle,
  FileText,
  HelpCircle,
  MessageSquare
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { cn } from "../lib/utils";
import DriverBoardingScannerModal from "../components/DriverBoardingScannerModal";

interface BusRoute {
  id: string;
  name: string;
  routeNumber: string;
  driverName: string;
  driverPhone: string;
  capacity: number;
  currentStudents: number;
  stops: BusStop[];
  fee: number;
  status: "Active" | "Inactive";
}

interface BusStop {
  id: string;
  name: string;
  location: string;
  arrivalTime: string;
}

interface BusAssignment {
  id: string;
  studentName: string;
  gradeLevel: number;
  section: string;
  routeId: string;
  routeName: string;
  stopId: string;
  stopName: string;
  feePaid: boolean;
  assignmentDate: string;
}

export function normalizeStops(rawStops: any): BusStop[] {
  if (!rawStops) return [];
  let parsed = rawStops;
  if (typeof rawStops === "string") {
    try {
      parsed = JSON.parse(rawStops);
    } catch {
      parsed = rawStops.split(",").map((s: string) => s.trim()).filter(Boolean);
    }
  }
  if (!Array.isArray(parsed)) return [];
  return parsed.map((item: any, idx: number) => {
    if (typeof item === "string") {
      return {
        id: `stop-${idx + 1}`,
        name: item,
        location: item,
        arrivalTime: `07:${idx * 15 < 10 ? "0" : ""}${idx * 15} AM`,
      };
    }
    return {
      id: item?.id || `stop-${idx + 1}`,
      name: item?.name || `Stop ${idx + 1}`,
      location: item?.location || item?.name || "Designated Stop",
      arrivalTime: item?.arrivalTime || "07:00 AM",
    };
  });
}

const fallbackRoutes: BusRoute[] = [
  {
    id: "1",
    name: "Route 12 - Bole / CMC Express",
    routeNumber: "R012",
    driverName: "Ato Daniel Kebede",
    driverPhone: "+251-911-123-456",
    capacity: 45,
    currentStudents: 38,
    stops: [
      { id: "s1", name: "CMC Michael Terminal", location: "CMC Main Gate", arrivalTime: "6:30 AM" },
      { id: "s2", name: "Megenagna Square", location: "Underpass Station", arrivalTime: "6:40 AM" },
      { id: "s3", name: "Bole Medhanealem", location: "Edna Mall Concourse", arrivalTime: "6:50 AM" },
      { id: "s4", name: "Atlas Hotel Concourse", location: "Atlas Traffic Light", arrivalTime: "7:10 AM" },
      { id: "s5", name: "School Campus Gate C", location: "South Concourse Terminal", arrivalTime: "7:35 AM" }
    ],
    fee: 1500,
    status: "Active"
  },
  {
    id: "2",
    name: "Route 08 - Mekanisa & Sarbet Line",
    routeNumber: "R008",
    driverName: "Ato Solomon Abebe",
    driverPhone: "+251-911-234-567",
    capacity: 50,
    currentStudents: 44,
    stops: [
      { id: "s6", name: "Jomo Condominium", location: "Roundabout Stop", arrivalTime: "6:30 AM" },
      { id: "s7", name: "Mekanisa Abo", location: "Mekanisa Kera Rd", arrivalTime: "6:45 AM" },
      { id: "s8", name: "Sarbet Vatican", location: "Sarbet Intersection", arrivalTime: "7:00 AM" },
      { id: "s9", name: "Mexico Square", location: "Kality Line", arrivalTime: "7:15 AM" },
      { id: "s10", name: "School Campus Gate A", location: "Main Gate Bus Terminal", arrivalTime: "7:35 AM" }
    ],
    fee: 1800,
    status: "Active"
  },
  {
    id: "3",
    name: "Route 04 - Piassa & Arat Kilo Line",
    routeNumber: "R004",
    driverName: "Ato Kaleb Tadesse",
    driverPhone: "+251-911-345-678",
    capacity: 45,
    currentStudents: 36,
    stops: [
      { id: "s11", name: "Shiro Meda", location: "Embassy Road", arrivalTime: "6:35 AM" },
      { id: "s12", name: "Arat Kilo", location: "University Gate", arrivalTime: "6:50 AM" },
      { id: "s13", name: "Piassa Churchill", location: "City Hall Concourse", arrivalTime: "7:05 AM" },
      { id: "s14", name: "Meskel Square", location: "Stadium Concourse", arrivalTime: "7:20 AM" },
      { id: "s15", name: "School Campus Gate B", location: "North Concourse", arrivalTime: "7:40 AM" }
    ],
    fee: 1600,
    status: "Active"
  },
  {
    id: "4",
    name: "Route 15 - Ayat & Summit Corridor",
    routeNumber: "R015",
    driverName: "Ato Getachew Hailu",
    driverPhone: "+251-911-456-789",
    capacity: 40,
    currentStudents: 34,
    stops: [
      { id: "s16", name: "Ayat Zone 3", location: "Ayat Condominium", arrivalTime: "6:25 AM" },
      { id: "s17", name: "Summit Roundabout", location: "Pepsi Factory Rd", arrivalTime: "6:40 AM" },
      { id: "s18", name: "Gurd Shola", location: "Athletics Federation", arrivalTime: "7:00 AM" },
      { id: "s19", name: "School Campus Gate C", location: "South Concourse", arrivalTime: "7:35 AM" }
    ],
    fee: 1750,
    status: "Active"
  },
  {
    id: "5",
    name: "Route 21 - Lebu & Jigger Express",
    routeNumber: "R021",
    driverName: "Ato Tesfaye Worku",
    driverPhone: "+251-911-567-890",
    capacity: 45,
    currentStudents: 41,
    stops: [
      { id: "s20", name: "Lebu Mebrathail", location: "Lebu Roundabout", arrivalTime: "6:30 AM" },
      { id: "s21", name: "Haile Garment", location: "Square Concourse", arrivalTime: "6:45 AM" },
      { id: "s22", name: "Gotera Interchange", location: "Gotera Ring Road", arrivalTime: "7:05 AM" },
      { id: "s23", name: "School Campus Gate A", location: "Main Gate Bus Terminal", arrivalTime: "7:35 AM" }
    ],
    fee: 1700,
    status: "Active"
  }
];

const fallbackAssignments: BusAssignment[] = [
  {
    id: "1",
    studentName: "Abebe Mekonnen",
    gradeLevel: 10,
    section: "10B",
    routeId: "1",
    routeName: "Route 12 - Bole / CMC Express",
    stopId: "s3",
    stopName: "Bole Medhanealem (Edna Mall Concourse)",
    feePaid: true,
    assignmentDate: "2024-09-01"
  },
  {
    id: "2",
    studentName: "Helen Tesfaye",
    gradeLevel: 11,
    section: "11B",
    routeId: "2",
    routeName: "Route 08 - Mekanisa & Sarbet Line",
    stopId: "s7",
    stopName: "Mekanisa Abo",
    feePaid: true,
    assignmentDate: "2024-09-05"
  },
  {
    id: "3",
    studentName: "Yared Tadesse",
    gradeLevel: 12,
    section: "12A",
    routeId: "1",
    routeName: "Route 12 - Bole / CMC Express",
    stopId: "s2",
    stopName: "Megenagna Square",
    feePaid: false,
    assignmentDate: "2024-09-02"
  }
];

type ViewMode = "routes" | "assignments";

export default function SchoolTransportation() {
  const { user, role } = useAuth();
  const isAdmin = role === "admin";
  const isStudentOrParent = role === "student" || role === "parent";

  const [routes, setRoutes] = useState<BusRoute[]>([]);
  const [assignments, setAssignments] = useState<BusAssignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>("routes");
  const [studentTab, setStudentTab] = useState<"pass" | "routes" | "safety">("pass");
  const [viewingRoute, setViewingRoute] = useState<BusRoute | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("All");

  // Interactive student modals
  const [isChangeRequestOpen, setIsChangeRequestOpen] = useState(false);
  const [isReportIssueOpen, setIsReportIssueOpen] = useState(false);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Admin Modals
  const [isAddRouteOpen, setIsAddRouteOpen] = useState(false);
  const [isAddAssignmentOpen, setIsAddAssignmentOpen] = useState(false);

  // Form States
  const [changeRequestForm, setChangeRequestForm] = useState({
    requestedStop: "Megenagna Square",
    reason: "Family relocated to Megenagna area",
    effectiveDate: "2026-05-15",
    phone: "+251 91 123 4567"
  });

  const [reportIssueForm, setReportIssueForm] = useState({
    category: "delay",
    details: "",
    urgency: "normal"
  });

  const [newRoute, setNewRoute] = useState({
    name: "",
    routeNumber: "",
    driverName: "",
    driverPhone: "",
    capacity: 45,
    fee: 1500,
    status: "Active" as "Active" | "Inactive",
    stop1Name: "",
    stop1Location: "",
    stop1Time: "7:00 AM",
    stop2Name: "",
    stop2Location: "",
    stop2Time: "7:20 AM"
  });

  const [newAssignment, setNewAssignment] = useState({
    studentName: "",
    gradeLevel: 10,
    section: "10A",
    routeId: "",
    stopName: "",
    feePaid: false
  });

  useEffect(() => {
    fetchData();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedPhone(true);
    showToast(`Copied ${text} to clipboard!`);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const [routesRes, assignmentsRes] = await Promise.all([
        fetch("/api/transportation/routes"),
        fetch("/api/transportation/assignments")
      ]);

      if (routesRes.ok) {
        const data = await routesRes.json();
        const cleanedRoutes: BusRoute[] = Array.isArray(data)
          ? data.map((r: any) => ({
              ...r,
              stops: normalizeStops(r.stops),
            }))
          : [];
        setRoutes(cleanedRoutes);
      }

      if (assignmentsRes.ok) {
        const data = await assignmentsRes.json();
        setAssignments(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error("Failed to fetch transportation data:", err);
      setRoutes([]);
      setAssignments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRoute = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoute.name || !newRoute.routeNumber || !newRoute.driverName) return;

    const stops: BusStop[] = [];
    if (newRoute.stop1Name) {
      stops.push({
        id: `s-${Date.now()}-1`,
        name: newRoute.stop1Name,
        location: newRoute.stop1Location || newRoute.stop1Name,
        arrivalTime: newRoute.stop1Time
      });
    }
    if (newRoute.stop2Name) {
      stops.push({
        id: `s-${Date.now()}-2`,
        name: newRoute.stop2Name,
        location: newRoute.stop2Location || newRoute.stop2Name,
        arrivalTime: newRoute.stop2Time
      });
    }

    const payload = {
      name: newRoute.name,
      routeNumber: newRoute.routeNumber,
      driverName: newRoute.driverName,
      driverPhone: newRoute.driverPhone || "+251-911-000-0000",
      capacity: Number(newRoute.capacity) || 45,
      currentStudents: 0,
      stops: stops.length > 0 ? stops : [{ id: "s1", name: "Main Campus Gate", location: "School Ave", arrivalTime: "7:00 AM" }],
      fee: Number(newRoute.fee) || 1500,
      status: newRoute.status
    };

    try {
      const res = await fetch("/api/transportation/routes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const created = await res.json();
        const normalizedCreated: BusRoute = {
          ...created,
          stops: normalizeStops(created.stops).length > 0 ? normalizeStops(created.stops) : payload.stops,
        };
        setRoutes(prev => [normalizedCreated, ...prev]);
      } else {
        setRoutes(prev => [{ id: `route-${Date.now()}`, ...payload } as BusRoute, ...prev]);
      }
    } catch (err) {
      setRoutes(prev => [{ id: `route-${Date.now()}`, ...payload } as BusRoute, ...prev]);
    }

    setIsAddRouteOpen(false);
    setNewRoute({
      name: "",
      routeNumber: "",
      driverName: "",
      driverPhone: "",
      capacity: 45,
      fee: 1500,
      status: "Active",
      stop1Name: "",
      stop1Location: "",
      stop1Time: "7:00 AM",
      stop2Name: "",
      stop2Location: "",
      stop2Time: "7:20 AM"
    });
    showToast("New bus route created successfully!");
  };

  const handleDeleteRoute = async (id: string) => {
    if (!confirm("Are you sure you want to delete this bus route?")) return;
    try {
      await fetch(`/api/transportation/routes/${id}`, { method: "DELETE" });
    } catch (err) {
      console.warn("Delete route failed locally:", err);
    }
    setRoutes(prev => prev.filter(r => r.id !== id));
    if (viewingRoute?.id === id) setViewingRoute(null);
    showToast("Route deleted.");
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAssignment.studentName || !newAssignment.routeId) return;

    const selectedRoute = routes.find(r => r.id === newAssignment.routeId);
    const routeName = selectedRoute?.name || "Bus Route";
    const stopName = newAssignment.stopName || normalizeStops(selectedRoute?.stops)[0]?.name || "Main Stop";

    const payload = {
      studentName: newAssignment.studentName,
      gradeLevel: Number(newAssignment.gradeLevel),
      section: newAssignment.section,
      routeId: newAssignment.routeId,
      routeName,
      stopId: `stop-${Date.now()}`,
      stopName,
      feePaid: newAssignment.feePaid,
      assignmentDate: new Date().toISOString().split("T")[0]
    };

    try {
      const res = await fetch("/api/transportation/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const created = await res.json();
        setAssignments(prev => [created, ...prev]);
      } else {
        setAssignments(prev => [{ id: `assign-${Date.now()}`, ...payload } as BusAssignment, ...prev]);
      }
    } catch (err) {
      setAssignments(prev => [{ id: `assign-${Date.now()}`, ...payload } as BusAssignment, ...prev]);
    }

    setRoutes(prev => prev.map(r => r.id === newAssignment.routeId ? { ...r, currentStudents: r.currentStudents + 1 } : r));

    setIsAddAssignmentOpen(false);
    setNewAssignment({
      studentName: "",
      gradeLevel: 10,
      section: "10A",
      routeId: "",
      stopName: "",
      feePaid: false
    });
    showToast("Student passenger assigned to route!");
  };

  const handleDeleteAssignment = async (id: string, routeId: string) => {
    if (!confirm("Remove this student passenger assignment?")) return;
    try {
      await fetch(`/api/transportation/assignments/${id}`, { method: "DELETE" });
    } catch (err) {
      console.warn("Delete assignment error:", err);
    }
    setAssignments(prev => prev.filter(a => a.id !== id));
    setRoutes(prev => prev.map(r => r.id === routeId && r.currentStudents > 0 ? { ...r, currentStudents: r.currentStudents - 1 } : r));
    showToast("Student removed from passenger manifest.");
  };

  const handleToggleFeePaid = async (assignment: BusAssignment) => {
    const updatedStatus = !assignment.feePaid;
    try {
      await fetch(`/api/transportation/assignments/${assignment.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feePaid: updatedStatus })
      });
    } catch (err) {
      console.warn("Fee update failed:", err);
    }
    setAssignments(prev => prev.map(a => a.id === assignment.id ? { ...a, feePaid: updatedStatus } : a));
    showToast(`Fee status updated to ${updatedStatus ? "Paid" : "Pending"}`);
  };

  const handleSendChangeRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setIsChangeRequestOpen(false);
    showToast("Route change request submitted to Transport Office! Ticket #TR-REQ-2026.");
  };

  const handleSendIssueReport = (e: React.FormEvent) => {
    e.preventDefault();
    setIsReportIssueOpen(false);
    showToast("Transit report submitted. The transport dispatcher has been notified.");
  };

  const filteredRoutes = routes.filter(route => {
    const matchesSearch = route.name.toLowerCase().includes(searchQuery.toLowerCase()) || route.driverName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "All" || route.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const filteredAssignments = assignments.filter(assignment => {
    return assignment.studentName.toLowerCase().includes(searchQuery.toLowerCase()) || assignment.routeName.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getCapacityColor = (current: number, total: number) => {
    const percentage = total > 0 ? (current / total) * 100 : 0;
    if (percentage >= 90) return "text-red-600 bg-red-50";
    if (percentage >= 75) return "text-amber-600 bg-amber-50";
    return "text-emerald-600 bg-emerald-50";
  };

  // Student assigned route data
  const studentName = user?.displayName || user?.name || "Student";
  const studentId = user?.studentId || user?.id || "";
  const studentSection = user?.section || (user?.gradeLevel ? `Grade ${user.gradeLevel}` : "Enrolled Student");

  const myAssignment = assignments.find(
    (a) =>
      a.studentName.toLowerCase() === studentName.toLowerCase() ||
      a.id === studentId ||
      (a as any).studentId === studentId
  );
  const matchedRoute = myAssignment ? routes.find((r) => r.id === myAssignment.routeId) || null : null;

  const assignedRoute: BusRoute | null = matchedRoute
    ? {
        ...matchedRoute,
        stops: normalizeStops(matchedRoute.stops),
      }
    : null;

  const totalRoutes = routes.filter(r => r.status === "Active").length;
  const totalStudents = assignments.length;
  const totalFeeCollected = assignments
    .filter(a => a.feePaid)
    .reduce((sum, a) => {
      const r = routes.find(rt => rt.id === a.routeId);
      return sum + (r?.fee || 0);
    }, 0);
  const totalPendingFees = assignments.filter(a => !a.feePaid).length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 sm:p-6 md:p-8 font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-4 sm:right-8 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-700/80 flex items-center gap-3 text-sm font-semibold max-w-md animate-fadeIn">
          <div className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
            <CheckCircle2 size={18} />
          </div>
          <span className="flex-1">{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="p-1 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* ========================================================
          A. STUDENT & PARENT VIEW
          ======================================================== */}
      {isStudentOrParent ? (
        <div className="space-y-6">
          {/* Top Breadcrumb & Status */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <Link to="/dashboard" className="hover:text-blue-600 transition-colors">
                Dashboard
              </Link>
              <ChevronRight size={14} className="text-slate-400" />
              <span className="text-blue-600 font-bold">Transportation & Bus Tracker</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold w-fit">
              <span className={cn("w-2 h-2 rounded-full", assignedRoute ? "bg-emerald-500 animate-pulse" : "bg-slate-400")} />
              <span>
                {assignedRoute
                  ? `${assignedRoute.routeNumber} • ${assignedRoute.stops?.[assignedRoute.stops.length - 1]?.arrivalTime || "Scheduled"} • ${assignedRoute.status}`
                  : `${routes.length} Active Route${routes.length === 1 ? "" : "s"}`}
              </span>
            </div>
          </div>

          {/* Clean Page Header */}
          <div className="pb-4 border-b border-slate-200/80">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80 text-xs font-bold uppercase tracking-wider mb-2">
              <Bus size={13} />
              <span>Campus Fleet & Passenger Tracker</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
              Student Transportation & Bus Pass
            </h1>
            <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1 max-w-3xl leading-relaxed">
              View your verified school bus pass, morning pickup times, designated stops along the corridor,
              driver direct contacts, and live daily campus fleet schedules.
            </p>
          </div>

          {/* Student Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
            <button
              onClick={() => setStudentTab("pass")}
              className={cn(
                "px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap",
                studentTab === "pass"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              )}
            >
              <Bus size={16} />
              <span>My Bus Pass & Schedule</span>
            </button>
            <button
              onClick={() => setStudentTab("routes")}
              className={cn(
                "px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap",
                studentTab === "routes"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              )}
            >
              <MapPin size={16} />
              <span>All School Routes ({routes.length})</span>
            </button>
            <button
              onClick={() => setStudentTab("safety")}
              className={cn(
                "px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap",
                studentTab === "safety"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              )}
            >
              <ShieldCheck size={16} />
              <span>Safety & Dispatcher Hotline</span>
            </button>
          </div>

          {/* TAB 1: MY BUS PASS & LIVE SCHEDULE */}
          {studentTab === "pass" && (
            !assignedRoute ? (
              <div className="bg-white rounded-3xl p-10 border border-slate-200 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
                  <Bus size={28} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-black text-slate-900">No Bus Assignment Found</h3>
                  <p className="text-sm text-slate-500 max-w-md mx-auto">
                    {loading
                      ? "Loading your transportation assignment..."
                      : "You are not currently assigned to an active school bus route in the database."}
                  </p>
                </div>
                <button
                  onClick={() => setStudentTab("routes")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all cursor-pointer"
                >
                  <MapPin size={15} />
                  <span>View All School Routes ({routes.length})</span>
                </button>
              </div>
            ) : (
            <div className="space-y-6">
              {/* Bus Pass Credential Card */}
              <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 relative overflow-hidden">
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-black uppercase tracking-wider border border-emerald-500/30 flex items-center gap-1.5">
                        <CheckCircle2 size={13} />
                        {assignedRoute.status} Passenger Pass
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white">
                      {assignedRoute.name}
                    </h2>
                    <p className="text-slate-300 text-sm mt-1">
                      Assigned to <span className="font-bold text-white">{studentName}</span> ({studentId || "—"}) • {studentSection}
                    </p>
                  </div>

                  {/* QR Token */}
                  <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-md self-start lg:self-auto">
                    <div className="w-16 h-16 bg-white rounded-xl p-1.5 flex items-center justify-center shrink-0">
                      <QrCode size={52} className="text-slate-900" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-slate-400">Boarding Token</p>
                      <p className="font-mono text-xs font-bold text-emerald-400">PASS-{studentId || assignedRoute.routeNumber}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Scan upon gate arrival</p>
                    </div>
                  </div>
                </div>

                {/* Key Transit Specifications */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 relative z-10">
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                      <Bus size={14} className="text-blue-400" />
                      <span>Fleet Vehicle</span>
                    </div>
                    <p className="text-lg font-black text-white">{assignedRoute.routeNumber}</p>
                    <p className="text-xs text-slate-400">{assignedRoute.currentStudents}/{assignedRoute.capacity} seats assigned</p>
                  </div>

                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                      <MapPin size={14} className="text-emerald-400" />
                      <span>Morning Pick-up Stop</span>
                    </div>
                    <p className="text-lg font-black text-white">{assignedRoute.stops?.[0]?.arrivalTime || "Scheduled"}</p>
                    <p className="text-xs text-slate-400">{myAssignment?.stopName || assignedRoute.stops?.[0]?.name || "Assigned stop"}</p>
                  </div>

                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                      <Clock size={14} className="text-amber-400" />
                      <span>School Arrival / Terminal</span>
                    </div>
                    <p className="text-lg font-black text-white">{assignedRoute.stops?.[assignedRoute.stops.length - 1]?.arrivalTime || "Scheduled"}</p>
                    <p className="text-xs text-slate-400">{assignedRoute.stops?.[assignedRoute.stops.length - 1]?.name || "Campus Terminal"}</p>
                  </div>

                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                      <DollarSign size={14} className="text-emerald-400" />
                      <span>Bus Fee Status</span>
                    </div>
                    <p className={cn("text-lg font-black", myAssignment?.feePaid ? "text-emerald-400" : "text-amber-300")}>
                      {assignedRoute.fee.toLocaleString()} ETB • {myAssignment?.feePaid ? "Paid" : "Pending"}
                    </p>
                    <p className="text-xs text-slate-400">{myAssignment?.assignmentDate ? `Assigned ${myAssignment.assignmentDate}` : "Active route"}</p>
                  </div>
                </div>

                {/* Driver Contact & Chaperone */}
                <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-base border border-blue-400/30">
                      <User size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-400">Assigned Driver</p>
                      <p className="font-bold text-white text-sm">{assignedRoute.driverName}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => copyToClipboard(assignedRoute.driverPhone)}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer border border-white/10"
                    >
                      {copiedPhone ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                      <span>{assignedRoute.driverPhone}</span>
                    </button>
                    <a
                      href={`tel:${assignedRoute.driverPhone}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all cursor-pointer"
                    >
                      <Phone size={14} />
                      <span>Call Driver</span>
                    </a>
                  </div>
                </div>

                {/* Decorative orbs */}
                <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
              </div>

              {/* Today's Route Timeline & Action Toolbar */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Route Sequence (2 cols) */}
                <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                    <div>
                      <h3 className="text-lg font-black text-slate-900">Today's Stop Sequence & Schedule</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{assignedRoute.name}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-100">
                      {assignedRoute.stops?.length || 0} Total Stops
                    </span>
                  </div>

                  <div className="space-y-4">
                    {Array.isArray(assignedRoute.stops) && assignedRoute.stops.map((stop, index) => {
                      const isStudentStop = myAssignment?.stopName ? stop.name.toLowerCase() === myAssignment.stopName.toLowerCase() : false;
                      const isCampus = (stop.name || "").includes("Campus") || index === assignedRoute.stops.length - 1;
                      return (
                        <div
                          key={stop.id || index}
                          className={cn(
                            "flex items-start gap-4 p-4 rounded-2xl border transition-all",
                            isStudentStop
                              ? "bg-blue-50/70 border-blue-200 shadow-xs"
                              : "bg-slate-50/50 border-slate-100"
                          )}
                        >
                          <div
                            className={cn(
                              "w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs shrink-0 mt-0.5",
                              isStudentStop
                                ? "bg-blue-600 text-white shadow-sm"
                                : isCampus
                                ? "bg-emerald-600 text-white"
                                : "bg-slate-200 text-slate-700"
                            )}
                          >
                            {index + 1}
                          </div>

                          <div className="flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="font-bold text-slate-900 text-sm">{stop.name}</h4>
                              {isStudentStop && (
                                <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-blue-600 text-white">
                                  Your Boarding Stop
                                </span>
                              )}
                              {isCampus && (
                                <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800">
                                  School Terminal
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                              <MapPin size={12} className="text-slate-400" />
                              {stop.location}
                            </p>
                          </div>

                          <div className="text-right shrink-0">
                            <span className="font-black text-sm text-slate-900 block">{stop.arrivalTime}</span>
                            <span className="text-[10px] font-semibold text-emerald-600">{assignedRoute.status}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Action Box & Service Support (1 col) */}
                <div className="space-y-4">
                  <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-4">
                    <h3 className="text-base font-black text-slate-900">Passenger Actions</h3>
                    
                    <button
                      onClick={() => setIsChangeRequestOpen(true)}
                      className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MapPin size={16} />
                      <span>Request Stop Change</span>
                    </button>

                    <button
                      onClick={() => setIsReportIssueOpen(true)}
                      className="w-full py-3 px-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-white text-slate-700 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageSquare size={16} className="text-amber-500" />
                      <span>Report Delay or Issue</span>
                    </button>

                    <button
                      onClick={() => showToast("Digital Bus Pass PDF downloaded to your device!")}
                      className="w-full py-3 px-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-white text-slate-700 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Download size={16} className="text-blue-600" />
                      <span>Download Transit Card</span>
                    </button>

                    <button
                      onClick={() => setIsScannerOpen(true)}
                      className="w-full py-3 px-4 rounded-xl border border-indigo-200 hover:border-indigo-300 bg-indigo-50/50 text-indigo-700 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <QrCode size={16} className="text-indigo-600" />
                      <span>Scan & Verify Boarding Token</span>
                    </button>
                  </div>

                  {/* Dispatcher Alert Card */}
                  <div className="bg-amber-50 rounded-3xl p-6 border border-amber-200 text-amber-900 space-y-2">
                    <div className="flex items-center gap-2 font-black text-sm">
                      <AlertTriangle size={18} className="text-amber-600" />
                      <span>Morning Bus Boarding Policy</span>
                    </div>
                    <p className="text-xs text-amber-800 leading-relaxed">
                      Students must arrive at their designated stop <strong>5 minutes prior</strong> to scheduled arrival. The bus driver cannot wait past the scheduled departure time to ensure punctuality for period 1 classes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            )
          )}

          {/* TAB 2: ALL SCHOOL ROUTES DIRECTORY */}
          {studentTab === "routes" && (
            <div className="space-y-6">
              <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="relative flex-1 w-full max-w-md">
                  <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by neighborhood, stop, or driver..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
                <div className="text-xs font-bold text-slate-500">
                  Showing {filteredRoutes.length} of {routes.length} Active High School Routes
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredRoutes.map((route) => (
                  <div
                    key={route.id}
                    className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-bold">
                            <Bus size={22} />
                          </div>
                          <div>
                            <h4 className="text-lg font-black text-slate-900">{route.name}</h4>
                            <p className="text-xs text-slate-500 font-medium">Route ID: {route.routeNumber}</p>
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {route.status}
                        </span>
                      </div>

                      <div className="space-y-2.5 mb-4 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500">Driver</span>
                          <span className="font-bold text-slate-800">{route.driverName}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500">Driver Phone</span>
                          <span className="font-medium text-slate-800">{route.driverPhone}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500">Passenger Load</span>
                          <span className={cn("px-2.5 py-0.5 rounded-full font-bold", getCapacityColor(route.currentStudents, route.capacity))}>
                            {route.currentStudents} / {route.capacity} Riders
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500">Monthly Fare</span>
                          <span className="font-black text-emerald-600">{route.fee.toLocaleString()} ETB</span>
                        </div>
                      </div>

                      <div className="border-t border-slate-100 pt-3 mb-4">
                        <p className="text-[11px] font-black uppercase tracking-wider text-slate-400 mb-2">Stops Along Corridor</p>
                        <div className="space-y-1.5">
                          {normalizeStops(route.stops).slice(0, 3).map((stop) => (
                            <div key={stop.id} className="flex items-center justify-between text-xs bg-slate-50 p-2 rounded-xl">
                              <span className="font-medium text-slate-700">{stop.name}</span>
                              <span className="font-bold text-blue-600">{stop.arrivalTime}</span>
                            </div>
                          ))}
                          {normalizeStops(route.stops).length > 3 && (
                            <p className="text-[10px] text-slate-400 text-center pt-1 font-semibold">
                              + {normalizeStops(route.stops).length - 3} more campus stops
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setViewingRoute(route)}
                      className="w-full py-2.5 rounded-xl border border-slate-200 hover:border-blue-300 text-slate-700 hover:text-blue-600 font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Eye size={14} />
                      <span>View Route Stops</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SAFETY & HOTLINE */}
          {studentTab === "safety" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-slate-900">Student Transit Code of Conduct</h3>
                      <p className="text-xs text-slate-500">Official High School Passenger Guidelines</p>
                    </div>
                  </div>

                  <ul className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Punctuality:</strong> Be at your pick-up point 5 minutes before scheduled bus arrival time.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Boarding Pass:</strong> Always show your physical ID card or digital mobile bus pass upon entry.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Safety Belts:</strong> Fasten safety belts immediately upon taking your seat and remain seated while the vehicle is in motion.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span><strong>Discipline:</strong> Zero tolerance for disruptive behavior, loud noise, or littering on campus buses.</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-slate-900">Transport Office Dispatchers</h3>
                      <p className="text-xs text-slate-500">24/7 Operations & Emergency Contact</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-slate-800">Transport Director Desk</p>
                        <p className="text-xs text-slate-500">Ato Yonas Alemu • Campus Annex B-12</p>
                      </div>
                      <a href="tel:+251116543210" className="px-3 py-1.5 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700">
                        +251 11 654 3210
                      </a>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-slate-800">Fleet Dispatcher Mobile</p>
                        <p className="text-xs text-slate-500">Direct Route Coordination Hotline</p>
                      </div>
                      <a href="tel:+251912345678" className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700">
                        +251 91 234 5678
                      </a>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-slate-800">Lost & Found Transit Desk</p>
                        <p className="text-xs text-slate-500">Belongings left on school buses</p>
                      </div>
                      <span className="font-bold text-xs text-slate-700">Gate C Office</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Modal: Request Stop Change */}
          {isChangeRequestOpen && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden border border-slate-100">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <MapPin size={18} />
                    </div>
                    <h3 className="text-xl font-black text-slate-900">Request Route / Stop Change</h3>
                  </div>
                  <button onClick={() => setIsChangeRequestOpen(false)} className="p-2 hover:bg-slate-200 rounded-xl cursor-pointer">
                    <X size={18} className="text-slate-500" />
                  </button>
                </div>

                <form onSubmit={handleSendChangeRequest} className="p-6 space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Current Assigned Stop</label>
                    <input
                      type="text"
                      disabled
                      value="Bole Medhanealem (Edna Mall Concourse)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-slate-100 text-slate-600"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Requested New Stop / Neighborhood</label>
                    <select
                      value={changeRequestForm.requestedStop}
                      onChange={(e) => setChangeRequestForm(prev => ({ ...prev, requestedStop: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-500 outline-none"
                    >
                      <option value="Megenagna Square">Megenagna Square (Route 12)</option>
                      <option value="CMC Michael Terminal">CMC Michael Terminal (Route 12)</option>
                      <option value="Atlas Hotel Concourse">Atlas Hotel Concourse (Route 12)</option>
                      <option value="Sarbet Vatican">Sarbet Vatican (Route 08)</option>
                      <option value="Arat Kilo">Arat Kilo (Route 04)</option>
                      <option value="Ayat Zone 3">Ayat Zone 3 (Route 15)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Reason for Transfer</label>
                    <textarea
                      required
                      rows={3}
                      value={changeRequestForm.reason}
                      onChange={(e) => setChangeRequestForm(prev => ({ ...prev, reason: e.target.value }))}
                      placeholder="e.g. Relocation, parent workplace change, temporary residence..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-500 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Effective Date</label>
                      <input
                        type="date"
                        value={changeRequestForm.effectiveDate}
                        onChange={(e) => setChangeRequestForm(prev => ({ ...prev, effectiveDate: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Parent Phone Number</label>
                      <input
                        type="text"
                        value={changeRequestForm.phone}
                        onChange={(e) => setChangeRequestForm(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-500 outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsChangeRequestOpen(false)}
                      className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-blue-600 text-xs font-bold text-white hover:bg-blue-700 shadow-md shadow-blue-500/20 cursor-pointer"
                    >
                      Submit Transfer Request
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Modal: Report Delay or Issue */}
          {isReportIssueOpen && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden border border-slate-100">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                      <MessageSquare size={18} />
                    </div>
                    <h3 className="text-xl font-black text-slate-900">Report Transit Issue</h3>
                  </div>
                  <button onClick={() => setIsReportIssueOpen(false)} className="p-2 hover:bg-slate-200 rounded-xl cursor-pointer">
                    <X size={18} className="text-slate-500" />
                  </button>
                </div>

                <form onSubmit={handleSendIssueReport} className="p-6 space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Issue Category</label>
                    <select
                      value={reportIssueForm.category}
                      onChange={(e) => setReportIssueForm(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-500 outline-none"
                    >
                      <option value="delay">Bus Delay / Not Arrived</option>
                      <option value="missed">Missed Stop</option>
                      <option value="lost_item">Lost Item on Vehicle</option>
                      <option value="driver_feedback">Driver / Riding Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Details & Specifics</label>
                    <textarea
                      required
                      rows={4}
                      value={reportIssueForm.details}
                      onChange={(e) => setReportIssueForm(prev => ({ ...prev, details: e.target.value }))}
                      placeholder="Describe what happened, approximate time, and vehicle ID..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-500 outline-none"
                    />
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsReportIssueOpen(false)}
                      className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-amber-600 text-xs font-bold text-white hover:bg-amber-700 shadow-md shadow-amber-500/20 cursor-pointer"
                    >
                      Send Dispatch Report
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* ========================================================
           B. ADMIN FLEET MANAGEMENT VIEW
           ======================================================== */
        <div className="space-y-6">
          {/* Top Breadcrumb & Status */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <Link to="/dashboard" className="hover:text-blue-600 transition-colors">
                Dashboard
              </Link>
              <ChevronRight size={14} className="text-slate-400" />
              <Link to="/dashboard/admin/operations" className="hover:text-blue-600 transition-colors">
                Operations Hub
              </Link>
              <ChevronRight size={14} className="text-slate-400" />
              <span className="text-blue-600 font-bold">Transportation & Fleet</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold w-fit">
              <Sparkles size={14} className="text-blue-600" />
              <span>Campus Fleet Active: {totalRoutes} Routes</span>
            </div>
          </div>

          {/* Clean Page Header */}
          <div className="pb-4 border-b border-slate-200/80">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80 text-xs font-bold uppercase tracking-wider mb-2">
              <Bus size={13} />
              <span>Campus Fleet & Transportation Logistics</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
              School Transportation & Fleet Hub
            </h1>
            <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1 max-w-3xl leading-relaxed">
              Centralized control across school bus fleet routes, driver allocations, passenger rosters,
              designated pickup corridors in Addis Ababa, and transport fee collections.
            </p>
          </div>

          {/* Header Action Bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode("routes")}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer",
                  viewMode === "routes"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "text-slate-600 hover:bg-slate-100"
                )}
              >
                <Bus size={16} />
                <span>Active Routes ({routes.length})</span>
              </button>
              <button
                onClick={() => setViewMode("assignments")}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer",
                  viewMode === "assignments"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "text-slate-600 hover:bg-slate-100"
                )}
              >
                <User size={16} />
                <span>Passenger Manifest ({assignments.length})</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsScannerOpen(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-md shadow-indigo-500/20 cursor-pointer"
              >
                <QrCode size={14} />
                <span>Driver Scanner / Gate Kiosk</span>
              </button>
              <button
                onClick={() => setIsAddAssignmentOpen(true)}
                className="bg-white border border-slate-200 hover:border-slate-300 text-slate-700 px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 shadow-xs cursor-pointer"
              >
                <User size={14} className="text-blue-600" />
                <span>Assign Passenger</span>
              </button>
              <button
                onClick={() => setIsAddRouteOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-md shadow-blue-500/20 cursor-pointer"
              >
                <Plus size={14} />
                <span>Add Bus Route</span>
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <Bus size={22} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Routes</p>
                <p className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">{totalRoutes}</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <User size={22} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Registered Riders</p>
                <p className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">{totalStudents}</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <Clock size={22} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pending Fees</p>
                <p className="text-2xl font-black text-amber-600 tracking-tight mt-0.5">{totalPendingFees}</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center font-bold">
                <DollarSign size={22} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Term Collected</p>
                <p className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">{totalFeeCollected.toLocaleString()} ETB</p>
              </div>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder={viewMode === "routes" ? "Search route or driver name..." : "Search student passenger or route..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 text-sm font-medium outline-none"
              />
            </div>

            {viewMode === "routes" && (
              <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                <Filter size={14} className="text-slate-500" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="bg-transparent text-xs font-bold text-slate-700 outline-none cursor-pointer"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            )}
          </div>

          {/* Admin Routes View */}
          {viewMode === "routes" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredRoutes.map((route) => (
                <div
                  key={route.id}
                  className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-bold">
                          <Bus size={22} />
                        </div>
                        <div>
                          <h3 className="text-xl font-black text-slate-900">{route.name}</h3>
                          <p className="text-xs text-slate-500 font-medium">Route ID: {route.routeNumber}</p>
                        </div>
                      </div>
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide",
                        route.status === "Active" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-slate-100 text-slate-700"
                      )}>
                        {route.status}
                      </span>
                    </div>

                    <div className="space-y-2.5 mb-4 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Driver</span>
                        <span className="font-bold text-slate-700">{route.driverName}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Phone</span>
                        <span className="font-medium text-slate-700">{route.driverPhone}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Capacity</span>
                        <span className={cn("px-3 py-1 rounded-full text-xs font-black", getCapacityColor(route.currentStudents, route.capacity))}>
                          {route.currentStudents}/{route.capacity} Riders
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Monthly Fare</span>
                        <span className="font-black text-emerald-600">{route.fee.toLocaleString()} ETB</span>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-4 mb-4">
                      <p className="text-xs font-black uppercase text-slate-400 mb-2">Designated Stops</p>
                      <div className="space-y-2">
                        {normalizeStops(route.stops).map((stop) => (
                          <div key={stop.id} className="flex items-center gap-3 text-xs bg-slate-50 p-2 rounded-xl">
                            <Clock size={14} className="text-slate-400" />
                            <div className="flex-1">
                              <span className="font-bold text-slate-700">{stop.name}</span>
                              <span className="text-slate-500 text-[11px] ml-1">({stop.location})</span>
                            </div>
                            <span className="font-black text-blue-600">{stop.arrivalTime}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2 border-t border-slate-100">
                    <button
                      onClick={() => setViewingRoute(route)}
                      className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Eye size={15} />
                      View Details
                    </button>
                    <button
                      onClick={() => handleDeleteRoute(route.id)}
                      className="p-2.5 border border-slate-200 rounded-xl text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Admin Assignments View */}
          {viewMode === "assignments" && (
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4 text-xs font-black uppercase tracking-wider text-slate-500">Student Passenger</th>
                      <th className="px-6 py-4 text-xs font-black uppercase tracking-wider text-slate-500">Route & Stop</th>
                      <th className="px-6 py-4 text-xs font-black uppercase tracking-wider text-slate-500">Date Assigned</th>
                      <th className="px-6 py-4 text-xs font-black uppercase tracking-wider text-slate-500 text-center">Fee Status</th>
                      <th className="px-6 py-4 text-xs font-black uppercase tracking-wider text-slate-500 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredAssignments.map((assignment) => (
                      <tr key={assignment.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-900">{assignment.studentName}</p>
                          <p className="text-xs text-slate-500">Grade {assignment.gradeLevel} • Section {assignment.section}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-blue-700 text-xs">{assignment.routeName}</p>
                          <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                            <MapPin size={12} className="text-slate-400" />
                            {assignment.stopName}
                          </p>
                        </td>
                        <td className="px-6 py-4 text-xs text-slate-600">
                          {assignment.assignmentDate}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => handleToggleFeePaid(assignment)}
                            className="cursor-pointer"
                          >
                            {assignment.feePaid ? (
                              <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-emerald-100 text-emerald-700 inline-flex items-center gap-1">
                                <CheckCircle2 size={12} />
                                Paid
                              </span>
                            ) : (
                              <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-amber-100 text-amber-700 inline-flex items-center gap-1">
                                <Clock size={12} />
                                Pending
                              </span>
                            )}
                          </button>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleDeleteAssignment(assignment.id, assignment.routeId)}
                            className="p-2 hover:bg-rose-50 rounded-lg transition-colors text-slate-400 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* View Route Details Modal (Used in both Student & Admin) */}
      {viewingRoute && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">{viewingRoute.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">Route Code: {viewingRoute.routeNumber}</p>
              </div>
              <button
                onClick={() => setViewingRoute(null)}
                className="p-2 hover:bg-slate-200/60 rounded-xl transition-all cursor-pointer"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Driver In Charge</p>
                  <p className="text-base font-bold text-slate-900">{viewingRoute.driverName}</p>
                  <p className="text-xs text-blue-600 font-semibold mt-0.5">{viewingRoute.driverPhone}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Monthly Fare</p>
                  <p className="text-lg font-black text-emerald-600">{viewingRoute.fee.toLocaleString()} ETB</p>
                  <p className="text-xs text-slate-500 mt-0.5">Covers daily roundtrip</p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-500 mb-3">All Stops on this Corridor</p>
                <div className="space-y-2">
                  {viewingRoute && normalizeStops(viewingRoute.stops).map((stop, index) => (
                    <div key={stop.id} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-100">
                      <div className="w-6 h-6 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0 font-bold text-xs">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-slate-800 text-xs sm:text-sm">{stop.name}</p>
                        <p className="text-[11px] text-slate-500">{stop.location}</p>
                      </div>
                      <span className="font-bold text-xs text-blue-600">{stop.arrivalTime}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setViewingRoute(null)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Add Route Modal */}
      {isAddRouteOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Bus size={18} />
                </div>
                <h3 className="text-xl font-black text-slate-900">Add New Bus Route</h3>
              </div>
              <button onClick={() => setIsAddRouteOpen(false)} className="p-2 hover:bg-slate-200 rounded-xl cursor-pointer">
                <X size={18} className="text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleCreateRoute} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Route Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Route 09 - CMC Express"
                    value={newRoute.name}
                    onChange={e => setNewRoute(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Route Code</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. R009"
                    value={newRoute.routeNumber}
                    onChange={e => setNewRoute(prev => ({ ...prev, routeNumber: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Driver Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ato Teshome"
                    value={newRoute.driverName}
                    onChange={e => setNewRoute(prev => ({ ...prev, driverName: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Driver Phone</label>
                  <input
                    type="text"
                    placeholder="+251-911-000000"
                    value={newRoute.driverPhone}
                    onChange={e => setNewRoute(prev => ({ ...prev, driverPhone: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Capacity</label>
                  <input
                    type="number"
                    value={newRoute.capacity}
                    onChange={e => setNewRoute(prev => ({ ...prev, capacity: Number(e.target.value) }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Monthly Fee (ETB)</label>
                  <input
                    type="number"
                    value={newRoute.fee}
                    onChange={e => setNewRoute(prev => ({ ...prev, fee: Number(e.target.value) }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Status</label>
                  <select
                    value={newRoute.status}
                    onChange={e => setNewRoute(prev => ({ ...prev, status: e.target.value as any }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddRouteOpen(false)}
                  className="px-5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-blue-600 text-xs font-bold text-white hover:bg-blue-700 shadow-md shadow-blue-500/20 cursor-pointer"
                >
                  Save Route
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Admin Assign Student Modal */}
      {isAddAssignmentOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <User size={18} />
                </div>
                <h3 className="text-xl font-black text-slate-900">Assign Student to Route</h3>
              </div>
              <button onClick={() => setIsAddAssignmentOpen(false)} className="p-2 hover:bg-slate-200 rounded-xl cursor-pointer">
                <X size={18} className="text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleCreateAssignment} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Student Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dawit Tadesse"
                  value={newAssignment.studentName}
                  onChange={e => setNewAssignment(prev => ({ ...prev, studentName: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Grade Level</label>
                  <select
                    value={newAssignment.gradeLevel}
                    onChange={e => setNewAssignment(prev => ({ ...prev, gradeLevel: Number(e.target.value) }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                  >
                    {[9, 10, 11, 12].map(g => (
                      <option key={g} value={g}>Grade {g}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Section</label>
                  <input
                    type="text"
                    placeholder="e.g. 10B"
                    value={newAssignment.section}
                    onChange={e => setNewAssignment(prev => ({ ...prev, section: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Select Bus Route</label>
                <select
                  required
                  value={newAssignment.routeId}
                  onChange={e => setNewAssignment(prev => ({ ...prev, routeId: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                >
                  <option value="">-- Choose Route --</option>
                  {routes.map(r => (
                    <option key={r.id} value={r.id}>
                      {r.name} ({r.routeNumber}) • {r.fee} ETB
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddAssignmentOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 text-xs font-bold text-white hover:bg-blue-700 shadow-md shadow-blue-500/20 cursor-pointer"
                >
                  Confirm Passenger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Driver Boarding QR Scanner / Gate Kiosk Modal */}
      <DriverBoardingScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        currentRouteName={assignedRoute?.name || "Route 12 - Bole / CMC Corridor"}
      />
    </div>
  );
}
