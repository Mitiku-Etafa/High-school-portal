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
  Loader2,
  AlertCircle
} from "lucide-react";
import { cn } from "../lib/utils";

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

const fallbackRoutes: BusRoute[] = [
  {
    id: "1",
    name: "Bole Route",
    routeNumber: "R001",
    driverName: "Mr. Tekle",
    driverPhone: "+251-911-111-1111",
    capacity: 45,
    currentStudents: 38,
    stops: [
      { id: "s1", name: "Bole Medhanealem", location: "Bole Road", arrivalTime: "7:00 AM" },
      { id: "s2", name: "Bole Airport", location: "Bole International", arrivalTime: "7:15 AM" },
      { id: "s3", name: "Bole Arabsa", location: "Bole Arabsa", arrivalTime: "7:30 AM" }
    ],
    fee: 1500,
    status: "Active"
  },
  {
    id: "2",
    name: "Mekanisa Route",
    routeNumber: "R002",
    driverName: "Mr. Abebe",
    driverPhone: "+251-911-222-2222",
    capacity: 50,
    currentStudents: 42,
    stops: [
      { id: "s4", name: "Mekanisa", location: "Mekanisa Kera", arrivalTime: "6:45 AM" },
      { id: "s5", name: "Kera", location: "Kera Road", arrivalTime: "7:00 AM" },
      { id: "s6", name: "Tafo", location: "Tafo Main", arrivalTime: "7:20 AM" }
    ],
    fee: 1800,
    status: "Active"
  }
];

const fallbackAssignments: BusAssignment[] = [
  {
    id: "1",
    studentName: "Abebe Mekonnen",
    gradeLevel: 10,
    section: "10A",
    routeId: "1",
    routeName: "Bole Route",
    stopId: "s1",
    stopName: "Bole Medhanealem",
    feePaid: true,
    assignmentDate: "2024-09-01"
  },
  {
    id: "2",
    studentName: "Helen Tesfaye",
    gradeLevel: 11,
    section: "11B",
    routeId: "2",
    routeName: "Mekanisa Route",
    stopId: "s4",
    stopName: "Mekanisa",
    feePaid: false,
    assignmentDate: "2024-09-05"
  }
];

type ViewMode = "routes" | "assignments";

export default function SchoolTransportation() {
  const [routes, setRoutes] = useState<BusRoute[]>(fallbackRoutes);
  const [assignments, setAssignments] = useState<BusAssignment[]>(fallbackAssignments);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>("routes");
  const [viewingRoute, setViewingRoute] = useState<BusRoute | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("All");

  // Modals
  const [isAddRouteOpen, setIsAddRouteOpen] = useState(false);
  const [isAddAssignmentOpen, setIsAddAssignmentOpen] = useState(false);

  // New Route Form State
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

  // New Assignment Form State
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

  const fetchData = async () => {
    try {
      setLoading(true);
      const [routesRes, assignmentsRes] = await Promise.all([
        fetch("/api/transportation/routes"),
        fetch("/api/transportation/assignments")
      ]);

      if (routesRes.ok) {
        const data = await routesRes.json();
        if (Array.isArray(data) && data.length > 0) {
          setRoutes(data);
        }
      }

      if (assignmentsRes.ok) {
        const data = await assignmentsRes.json();
        if (Array.isArray(data) && data.length > 0) {
          setAssignments(data);
        }
      }
    } catch (err) {
      console.warn("Using fallback transportation data:", err);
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
        setRoutes(prev => [created, ...prev]);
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
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAssignment.studentName || !newAssignment.routeId) return;

    const selectedRoute = routes.find(r => r.id === newAssignment.routeId);
    const routeName = selectedRoute?.name || "Bus Route";
    const stopName = newAssignment.stopName || selectedRoute?.stops[0]?.name || "Main Stop";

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

    // Update local student count on that route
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

  const totalRoutes = routes.filter(r => r.status === "Active").length;
  const totalStudents = assignments.length;
  const totalFeeCollected = assignments.filter(a => a.feePaid).length * (routes[0]?.fee || 1500);
  const totalPendingFees = assignments.filter(a => !a.feePaid).length;

  return (
    <div className="space-y-6">
      {/* Back to Hub Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
        <Link to="/dashboard/admin/operations" className="hover:text-blue-600 transition-colors inline-flex items-center gap-1.5">
          <ArrowLeft size={14} />
          <span>Back to Operations Hub</span>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <Bus className="text-blue-600" />
            <span>School Transportation & Bus Fleet</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Manage bus routes, student daily passenger manifests, and transportation fees</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsAddAssignmentOpen(true)}
            className="bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 hover:bg-slate-50 active:scale-95 transition-all shadow-sm"
          >
            <User size={16} className="text-blue-600" />
            Assign Student
          </button>
          <button 
            onClick={() => setIsAddRouteOpen(true)}
            className="bg-blue-600 text-white px-6 py-2.5 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-md shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all"
          >
            <Plus size={18} />
            Add Route
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-[28px] border border-indigo-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center">
              <Bus size={24} className="text-indigo-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-indigo-700">{totalRoutes}</p>
              <p className="text-xs font-bold text-indigo-600">Active Fleet Routes</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-white p-6 rounded-[28px] border border-emerald-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <User size={24} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-emerald-700">{totalStudents}</p>
              <p className="text-xs font-bold text-emerald-600">Registered Passengers</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-white p-6 rounded-[28px] border border-amber-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center">
              <DollarSign size={24} className="text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-amber-700">{totalPendingFees}</p>
              <p className="text-xs font-bold text-amber-600">Pending Bus Fees</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-white p-6 rounded-[28px] border border-emerald-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <DollarSign size={24} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-emerald-700">{totalFeeCollected.toLocaleString()} ETB</p>
              <p className="text-xs font-bold text-emerald-600">Fee Collected (Term)</p>
            </div>
          </div>
        </div>
      </div>

      {/* View Mode Switch */}
      <div className="bg-white p-2 rounded-[28px] border border-slate-200 shadow-sm inline-flex">
        <button
          onClick={() => setViewMode("routes")}
          className={`px-6 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 transition-all ${
            viewMode === "routes" 
              ? "bg-blue-600 text-white shadow-md shadow-blue-500/20" 
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          <Bus size={16} />
          Routes ({routes.length})
        </button>
        <button
          onClick={() => setViewMode("assignments")}
          className={`px-6 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 transition-all ${
            viewMode === "assignments" 
              ? "bg-blue-600 text-white shadow-md shadow-blue-500/20" 
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          <User size={16} />
          Passenger Manifest ({assignments.length})
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-6 rounded-[28px] border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder={viewMode === "routes" ? "Search route or driver..." : "Search student or route..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm font-medium"
            />
          </div>
          
          {viewMode === "routes" && (
            <div className="flex gap-3 flex-wrap">
              <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                <Filter size={14} className="text-slate-500" />
                <select
                  aria-label="Filter by route status"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Routes View */}
      {viewMode === "routes" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredRoutes.map((route) => (
            <div 
              key={route.id}
              className="bg-white rounded-[28px] border border-slate-200 shadow-sm p-6 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
                      <Bus size={22} className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900">{route.name}</h3>
                      <p className="text-xs text-slate-500 font-medium">Route ID: {route.routeNumber}</p>
                    </div>
                  </div>
                  {route.status === "Active" ? (
                    <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-emerald-100 text-emerald-700">Active</span>
                  ) : (
                    <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-slate-100 text-slate-700">Inactive</span>
                  )}
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Driver</span>
                    <span className="font-bold text-slate-700">{route.driverName}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Phone</span>
                    <span className="font-medium text-slate-700">{route.driverPhone}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Capacity</span>
                    <span className={cn("px-3 py-1 rounded-full text-xs font-black", getCapacityColor(route.currentStudents, route.capacity))}>
                      {route.currentStudents}/{route.capacity} Riders
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Monthly Fare</span>
                    <span className="font-black text-emerald-600">{route.fee.toLocaleString()} ETB</span>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 mb-4">
                  <p className="text-xs font-black uppercase text-slate-400 mb-2">Designated Stops</p>
                  <div className="space-y-2">
                    {route.stops && route.stops.map((stop) => (
                      <div key={stop.id} className="flex items-center gap-3 text-sm bg-slate-50/70 p-2 rounded-xl">
                        <Clock size={14} className="text-slate-400" />
                        <div className="flex-1">
                          <span className="font-bold text-slate-700">{stop.name}</span>
                          <span className="text-slate-500 text-xs ml-2">({stop.location})</span>
                        </div>
                        <span className="font-black text-xs text-blue-600">{stop.arrivalTime}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-2 border-t border-slate-100">
                <button 
                  aria-label="View route details"
                  onClick={() => setViewingRoute(route)}
                  className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Eye size={15} />
                  View Details
                </button>
                <button 
                  aria-label="Delete route"
                  onClick={() => handleDeleteRoute(route.id)}
                  className="p-2.5 border border-slate-200 rounded-xl text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          
          {filteredRoutes.length === 0 && (
            <div className="col-span-full text-center py-16 bg-white rounded-3xl border border-slate-200">
              <Bus size={48} className="mx-auto mb-3 text-slate-300" />
              <p className="text-base font-bold text-slate-600">No transportation routes found.</p>
              <button 
                onClick={() => setIsAddRouteOpen(true)}
                className="mt-3 text-xs font-bold text-blue-600 underline"
              >
                Create your first bus route
              </button>
            </div>
          )}
        </div>
      )}

      {/* Assignments View */}
      {viewMode === "assignments" && (
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="text-left px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Student Passenger</th>
                  <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Assigned Route & Stop</th>
                  <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Effective Date</th>
                  <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Bus Fee Status</th>
                  <th className="text-right px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAssignments.map((assignment) => (
                  <tr key={assignment.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-black text-sm">
                          {assignment.studentName?.charAt(0) || "S"}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{assignment.studentName}</p>
                          <p className="text-xs text-slate-500">Grade {assignment.gradeLevel} • Section {assignment.section}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <div className="space-y-1">
                        <p className="font-bold text-blue-700">{assignment.routeName}</p>
                        <p className="text-xs text-slate-600 flex items-center justify-center gap-1 font-medium">
                          <MapPin size={12} className="text-slate-400" />
                          {assignment.stopName}
                        </p>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <span className="text-xs font-medium text-slate-600">{assignment.assignmentDate}</span>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <button 
                        onClick={() => handleToggleFeePaid(assignment)}
                        className="cursor-pointer transition-transform active:scale-95"
                      >
                        {assignment.feePaid ? (
                          <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-emerald-100 text-emerald-700 inline-flex items-center gap-1 hover:bg-emerald-200">
                            <CheckCircle2 size={12} />
                            Paid
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-amber-100 text-amber-700 inline-flex items-center gap-1 hover:bg-amber-200">
                            <DollarSign size={12} />
                            Pending
                          </span>
                        )}
                      </button>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button 
                        aria-label="Delete assignment"
                        onClick={() => handleDeleteAssignment(assignment.id, assignment.routeId)}
                        className="p-2 hover:bg-rose-50 rounded-lg transition-colors text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredAssignments.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-8 py-16 text-center text-slate-400 font-medium">
                      No passenger assignments found matching your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Route Modal */}
      {isAddRouteOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Bus size={18} />
                </div>
                <h3 className="text-xl font-black text-slate-900">Add New Bus Route</h3>
              </div>
              <button 
                onClick={() => setIsAddRouteOpen(false)}
                className="p-2 hover:bg-slate-200/60 rounded-xl transition-all"
              >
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
                    placeholder="e.g. Bole Medhanealem Route" 
                    value={newRoute.name}
                    onChange={e => setNewRoute(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Route Code / Number</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. R003" 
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
                    placeholder="e.g. Mr. Kassahun" 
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
                  <label className="text-xs font-bold text-slate-700 block mb-1">Capacity (Seats)</label>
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

              <div className="border-t border-slate-100 pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Primary Stops</p>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  <input 
                    type="text" 
                    placeholder="Stop 1 Name (e.g. Atlas Hotel)" 
                    value={newRoute.stop1Name}
                    onChange={e => setNewRoute(prev => ({ ...prev, stop1Name: e.target.value }))}
                    className="col-span-2 px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-500 outline-none"
                  />
                  <input 
                    type="text" 
                    placeholder="7:00 AM" 
                    value={newRoute.stop1Time}
                    onChange={e => setNewRoute(prev => ({ ...prev, stop1Time: e.target.value }))}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-500 outline-none"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input 
                    type="text" 
                    placeholder="Stop 2 Name (e.g. Edna Mall)" 
                    value={newRoute.stop2Name}
                    onChange={e => setNewRoute(prev => ({ ...prev, stop2Name: e.target.value }))}
                    className="col-span-2 px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-500 outline-none"
                  />
                  <input 
                    type="text" 
                    placeholder="7:25 AM" 
                    value={newRoute.stop2Time}
                    onChange={e => setNewRoute(prev => ({ ...prev, stop2Time: e.target.value }))}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddRouteOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 text-xs font-bold text-white hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all"
                >
                  Save Route
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Assign Student Modal */}
      {isAddAssignmentOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-md shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <User size={18} />
                </div>
                <h3 className="text-xl font-black text-slate-900">Assign Student to Route</h3>
              </div>
              <button 
                onClick={() => setIsAddAssignmentOpen(false)}
                className="p-2 hover:bg-slate-200/60 rounded-xl transition-all"
              >
                <X size={18} className="text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleCreateAssignment} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Student Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Yared Tadesse" 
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

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Designated Pickup Stop</label>
                <input 
                  type="text" 
                  placeholder="e.g. Medhanealem Stop" 
                  value={newAssignment.stopName}
                  onChange={e => setNewAssignment(prev => ({ ...prev, stopName: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input 
                  type="checkbox" 
                  id="feePaid"
                  checked={newAssignment.feePaid}
                  onChange={e => setNewAssignment(prev => ({ ...prev, feePaid: e.target.checked }))}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <label htmlFor="feePaid" className="text-xs font-bold text-slate-700 cursor-pointer">
                  Term Transportation Fee Paid
                </label>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddAssignmentOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 text-xs font-bold text-white hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all"
                >
                  Confirm Passenger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Route Details Modal */}
      {viewingRoute && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-2xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Route Details</h3>
                <p className="text-sm text-slate-500 mt-0.5">{viewingRoute.name}</p>
              </div>
              <button 
                aria-label="Close details"
                onClick={() => setViewingRoute(null)} 
                className="p-2 hover:bg-slate-200/60 rounded-xl transition-all"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Route Number</p>
                  <p className="text-lg font-black text-slate-800">{viewingRoute.routeNumber}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Status</p>
                  <div className="mt-1">
                    {viewingRoute.status === "Active" ? (
                      <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-emerald-100 text-emerald-700">Active</span>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-slate-100 text-slate-700">Inactive</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Driver Assignment</p>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-xs text-slate-500">Name</p>
                    <p className="text-base font-bold text-slate-800">{viewingRoute.driverName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Phone</p>
                    <p className="text-base font-bold text-slate-800">{viewingRoute.driverPhone}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-2">Seating Capacity</p>
                  <div className={cn("w-full h-10 rounded-xl flex items-center justify-center font-black text-sm", getCapacityColor(viewingRoute.currentStudents, viewingRoute.capacity))}>
                    {viewingRoute.currentStudents}/{viewingRoute.capacity} Passengers Occupied
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-2">Monthly Fee</p>
                  <p className="text-xl font-black text-emerald-600">{viewingRoute.fee.toLocaleString()} ETB</p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-3">Bus Stops</p>
                <div className="space-y-2">
                  {viewingRoute.stops && viewingRoute.stops.map((stop, index) => (
                    <div key={stop.id} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-100">
                      <div className="w-7 h-7 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0 font-bold text-xs">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-slate-800 text-sm">{stop.name}</p>
                        <p className="text-xs text-slate-500">{stop.location}</p>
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
                className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all"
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
