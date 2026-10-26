import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Bus,
  MapPin,
  Clock,
  User,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  X,
  DollarSign,
  CheckCircle2,
  ArrowLeft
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

const initialRoutes: BusRoute[] = [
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

const initialAssignments: BusAssignment[] = [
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
  const [routes, setRoutes] = useState<BusRoute[]>(initialRoutes);
  const [assignments, setAssignments] = useState<BusAssignment[]>(initialAssignments);
  const [viewMode, setViewMode] = useState<ViewMode>("routes");
  const [viewingRoute, setViewingRoute] = useState<BusRoute | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("All");

  const filteredRoutes = routes.filter(route => {
    const matchesSearch = route.name.toLowerCase().includes(searchQuery.toLowerCase()) || route.driverName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "All" || route.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const filteredAssignments = assignments.filter(assignment => {
    return assignment.studentName.toLowerCase().includes(searchQuery.toLowerCase()) || assignment.routeName.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getCapacityColor = (current: number, total: number) => {
    const percentage = (current / total) * 100;
    if (percentage >= 90) return "text-red-600 bg-red-50";
    if (percentage >= 75) return "text-amber-600 bg-amber-50";
    return "text-emerald-600 bg-emerald-50";
  };

  const totalRoutes = routes.filter(r => r.status === "Active").length;
  const totalStudents = assignments.length;
  const totalFeeCollected = assignments.filter(a => a.feePaid).length * routes[0]?.fee || 0;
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
            <span>School Transportation</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Manage bus routes, student assignments, and transportation fees</p>
        </div>
        <button 
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-md shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all"
        >
          <Plus size={18} />
          Add Route
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-[28px] border border-indigo-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center">
              <Bus size={24} className="text-indigo-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-indigo-700">{totalRoutes}</p>
              <p className="text-xs font-bold text-indigo-600">Active Routes</p>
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
              <p className="text-xs font-bold text-emerald-600">Students</p>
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
              <p className="text-xs font-bold text-amber-600">Pending Fees</p>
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
              <p className="text-xs font-bold text-emerald-600">Fee Collected</p>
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
          Routes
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
          Assignments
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
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
            />
          </div>
          
          {viewMode === "routes" && (
            <div className="flex gap-3 flex-wrap">
              <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl">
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
              className="bg-white rounded-[28px] border border-slate-200 shadow-sm p-6 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center">
                    <Bus size={20} className="text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-900">{route.name}</h3>
                    <p className="text-xs text-slate-500 font-medium">Route {route.routeNumber}</p>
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
                    {route.currentStudents}/{route.capacity}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Monthly Fee</span>
                  <span className="font-black text-emerald-600">{route.fee.toLocaleString()} ETB</span>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 mb-4">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Stops</p>
                <div className="space-y-2">
                  {route.stops.map((stop) => (
                    <div key={stop.id} className="flex items-center gap-3 text-sm">
                      <Clock size={14} className="text-slate-400" />
                      <div className="flex-1">
                        <span className="font-bold text-slate-700">{stop.name}</span>
                        <span className="text-slate-500 text-xs ml-2">{stop.arrivalTime}</span>
                      </div>
                      <MapPin size={14} className="text-slate-400" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button 
                  aria-label="View route details"
                  onClick={() => setViewingRoute(route)}
                  className="flex-1 py-2 px-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Eye size={14} />
                  View
                </button>
                <button 
                  aria-label="Edit route"
                  className="p-2 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  <Edit size={16} />
                </button>
                <button 
                  aria-label="Delete route"
                  className="p-2 border border-slate-200 rounded-xl text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          
          {filteredRoutes.length === 0 && (
            <div className="col-span-full text-center py-16">
              <div className="text-slate-400">
                <Bus size={48} className="mx-auto mb-4 opacity-50" />
                <p className="text-lg">No routes found matching your filters.</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Assignments View */}
      {viewMode === "assignments" && (
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Student</th>
                  <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Route & Stop</th>
                  <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Assignment Date</th>
                  <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Fee Status</th>
                  <th className="text-right px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAssignments.map((assignment) => (
                  <tr key={assignment.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                          <User size={18} className="text-indigo-600" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{assignment.studentName}</p>
                          <p className="text-xs text-slate-500">Grade {assignment.gradeLevel} • {assignment.section}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <div className="space-y-1">
                        <p className="font-bold text-indigo-700">{assignment.routeName}</p>
                        <p className="text-sm text-slate-600 flex items-center justify-center gap-1">
                          <MapPin size={12} />
                          {assignment.stopName}
                        </p>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <span className="text-sm text-slate-600">{assignment.assignmentDate}</span>
                    </td>
                    <td className="px-8 py-5 text-center">
                      {assignment.feePaid ? (
                        <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-emerald-100 text-emerald-700 flex items-center justify-center gap-1">
                          <CheckCircle2 size={12} />
                          Paid
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-amber-100 text-amber-700 flex items-center justify-center gap-1">
                          <DollarSign size={12} />
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          aria-label="Edit assignment"
                          className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600 hover:text-indigo-600"
                        >
                          <Edit size={18} />
                        </button>
                        <button 
                          aria-label="Delete assignment"
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors text-slate-600 hover:text-red-600"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredAssignments.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-8 py-16 text-center text-slate-400">
                      No assignments found matching your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View Route Details Modal */}
      {viewingRoute && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-2xl shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Route Details</h3>
                <p className="text-sm text-slate-500 mt-1">{viewingRoute.name}</p>
              </div>
              <button 
                aria-label="Close details"
                onClick={() => setViewingRoute(null)} 
                className="p-2 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Route Number</p>
                  <p className="text-lg font-black text-slate-800">{viewingRoute.routeNumber}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Status</p>
                  <div className="mt-2">
                    {viewingRoute.status === "Active" ? (
                      <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-emerald-100 text-emerald-700">Active</span>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-slate-100 text-slate-700">Inactive</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-3">Driver Information</p>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-slate-500">Name</p>
                    <p className="text-lg font-black text-slate-800">{viewingRoute.driverName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Phone</p>
                    <p className="font-bold text-slate-700">{viewingRoute.driverPhone}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-2">Capacity</p>
                  <div className={cn("w-full h-12 rounded-xl flex items-center justify-center font-black text-lg", getCapacityColor(viewingRoute.currentStudents, viewingRoute.capacity))}>
                    {viewingRoute.currentStudents}/{viewingRoute.capacity}
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-2">Monthly Fee</p>
                  <p className="text-2xl font-black text-emerald-600">{viewingRoute.fee.toLocaleString()} ETB</p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-3">Bus Stops</p>
                <div className="space-y-3">
                  {viewingRoute.stops.map((stop, index) => (
                    <div key={stop.id} className="flex items-center gap-4 bg-white p-3 rounded-xl">
                      <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center shrink-0">
                        <span className="font-black text-indigo-600 text-sm">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-slate-800">{stop.name}</p>
                        <p className="text-xs text-slate-500">{stop.location}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-indigo-600">{stop.arrivalTime}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-slate-100 flex gap-4 justify-end">
              <button
                onClick={() => setViewingRoute(null)}
                className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all"
              >
                Close
              </button>
              <button
                className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-all flex items-center gap-2"
              >
                <Edit size={18} />
                Edit Route
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
