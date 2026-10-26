import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Trophy,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  Calendar,
  Clock,
  MapPin,
  Eye,
  X,
  ArrowLeft
} from "lucide-react";
import { cn } from "../lib/utils";

interface Activity {
  id: string;
  name: string;
  type: "Club" | "Sports" | "Competition";
  category: string;
  description: string;
  day: string;
  time: string;
  location: string;
  teacherInCharge: string;
  maxMembers: number;
  currentMembers: number;
  status: "Active" | "Inactive" | "Upcoming";
}

interface Competition {
  id: string;
  name: string;
  activityId: string;
  date: string;
  location: string;
  participants: string[];
  result: "Won" | "Lost" | "Participated" | "Pending";
}

const initialActivities: Activity[] = [
  {
    id: "1",
    name: "Science Club",
    type: "Club",
    category: "Academic",
    description: "Explore science experiments and projects",
    day: "Monday",
    time: "3:30 PM - 5:00 PM",
    location: "Science Lab",
    teacherInCharge: "Mr. Daniel",
    maxMembers: 30,
    currentMembers: 25,
    status: "Active"
  },
  {
    id: "2",
    name: "Football Team",
    type: "Sports",
    category: "Sports",
    description: "School football team training and matches",
    day: "Tuesday & Thursday",
    time: "4:00 PM - 5:30 PM",
    location: "School Field",
    teacherInCharge: "Mr. Solomon",
    maxMembers: 22,
    currentMembers: 20,
    status: "Active"
  },
  {
    id: "3",
    name: "Debate Club",
    type: "Club",
    category: "Academic",
    description: "Public speaking and debate competitions",
    day: "Wednesday",
    time: "3:30 PM - 4:30 PM",
    location: "Room 205",
    teacherInCharge: "Ms. Almaz",
    maxMembers: 25,
    currentMembers: 18,
    status: "Active"
  },
  {
    id: "4",
    name: "Basketball Team",
    type: "Sports",
    category: "Sports",
    description: "School basketball team",
    day: "Monday & Friday",
    time: "3:30 PM - 5:00 PM",
    location: "Basketball Court",
    teacherInCharge: "Mr. Tesfaye",
    maxMembers: 15,
    currentMembers: 12,
    status: "Active"
  }
];

const activityTypes = ["Club", "Sports", "Competition"];
const categories = ["Academic", "Sports", "Cultural", "Arts", "Social"];
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const statuses = ["Active", "Inactive", "Upcoming"];

export default function ExtracurricularActivities() {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [viewingActivity, setViewingActivity] = useState<Activity | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.name.toLowerCase().includes(searchQuery.toLowerCase()) || activity.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || activity.type === filterType;
    const matchesCategory = filterCategory === "all" || activity.category === filterCategory;
    const matchesStatus = filterStatus === "all" || activity.status === filterStatus;
    return matchesSearch && matchesType && matchesCategory && matchesStatus;
  });

  const getTypeIcon = (type: string) => {
    switch(type) {
      case "Club": return <Users size={18} />;
      case "Sports": return <Trophy size={18} />;
      case "Competition": return <Trophy size={18} />;
      default: return <Users size={18} />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "Active":
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-emerald-100 text-emerald-700 flex items-center gap-1"><CheckCircle2 size={12} /> Active</span>;
      case "Inactive":
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-slate-100 text-slate-700 flex items-center gap-1"><XCircle size={12} /> Inactive</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-blue-100 text-blue-700 flex items-center gap-1"><CheckCircle2 size={12} /> Upcoming</span>;
    }
  };

  const getTypeColor = (type: string) => {
    switch(type) {
      case "Club": return "text-indigo-600 bg-indigo-50";
      case "Sports": return "text-emerald-600 bg-emerald-50";
      case "Competition": return "text-amber-600 bg-amber-50";
      default: return "text-slate-600 bg-slate-50";
    }
  };

  const totalClubs = activities.filter(a => a.type === "Club").length;
  const totalSports = activities.filter(a => a.type === "Sports").length;
  const totalActive = activities.filter(a => a.status === "Active").length;
  const totalMembers = activities.reduce((sum, a) => sum + a.currentMembers, 0);

  return (
    <div className="space-y-6">
      {/* Back to Hub Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
        <Link to="/dashboard/admin/students" className="hover:text-blue-600 transition-colors inline-flex items-center gap-1.5">
          <ArrowLeft size={14} />
          <span>Back to Students Hub</span>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <Users className="text-blue-600" />
            <span>Extracurricular Activities</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Manage clubs, sports teams, and competitions</p>
        </div>
        <button 
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-md shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all"
        >
          <Plus size={18} />
          New Activity
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-[28px] border border-indigo-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center">
              <Users size={24} className="text-indigo-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-indigo-700">{totalClubs}</p>
              <p className="text-xs font-bold text-indigo-600">Clubs</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-white p-6 rounded-[28px] border border-emerald-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <Trophy size={24} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-emerald-700">{totalSports}</p>
              <p className="text-xs font-bold text-emerald-600">Sports Teams</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-white p-6 rounded-[28px] border border-emerald-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <CheckCircle2 size={24} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-emerald-700">{totalActive}</p>
              <p className="text-xs font-bold text-emerald-600">Active</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-white p-6 rounded-[28px] border border-amber-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center">
              <Users size={24} className="text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-amber-700">{totalMembers}</p>
              <p className="text-xs font-bold text-amber-600">Total Members</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-6 rounded-[28px] border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search activity name or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
            />
          </div>
          
          <div className="flex gap-3 flex-wrap">
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl">
              <Filter size={14} className="text-slate-500" />
              <select
                aria-label="Filter by activity type"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Types</option>
                {activityTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl">
              <select
                aria-label="Filter by category"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Categories</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl">
              <select
                aria-label="Filter by status"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Status</option>
                {statuses.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredActivities.map((activity) => (
          <div 
            key={activity.id}
            className="bg-white rounded-[28px] border border-slate-200 shadow-sm p-6 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", getTypeColor(activity.type))}>
                {getTypeIcon(activity.type)}
              </div>
              {getStatusBadge(activity.status)}
            </div>

            <h3 className="text-xl font-black text-slate-900 mb-2">{activity.name}</h3>
            <p className="text-sm text-slate-600 mb-4 line-clamp-2">{activity.description}</p>

            <div className="space-y-3 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <Calendar size={14} className="text-slate-400" />
                <span className="text-slate-600">{activity.day}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock size={14} className="text-slate-400" />
                <span className="text-slate-600">{activity.time}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin size={14} className="text-slate-400" />
                <span className="text-slate-600">{activity.location}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="text-sm">
                <span className="text-slate-500">In Charge: </span>
                <span className="font-bold text-slate-700">{activity.teacherInCharge}</span>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase text-slate-400 tracking-wide">Members</span>
                <span className="text-sm font-black text-indigo-600">{activity.currentMembers}/{activity.maxMembers}</span>
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 transition-all"
                  style={{ width: `${(activity.currentMembers / activity.maxMembers) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100">
              <button 
                aria-label="View activity details"
                onClick={() => setViewingActivity(activity)}
                className="flex-1 py-2 px-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
              >
                <Eye size={14} />
                View
              </button>
              <button 
                aria-label="Edit activity"
                className="p-2 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors"
              >
                <Edit size={16} />
              </button>
              <button 
                aria-label="Delete activity"
                className="p-2 border border-slate-200 rounded-xl text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
        
        {filteredActivities.length === 0 && (
          <div className="col-span-full text-center py-16">
            <div className="text-slate-400">
              <Users size={48} className="mx-auto mb-4 opacity-50" />
              <p className="text-lg">No activities found matching your filters.</p>
            </div>
          </div>
        )}
      </div>

      {/* View Activity Details Modal */}
      {viewingActivity && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-2xl shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Activity Details</h3>
                <p className="text-sm text-slate-500 mt-1">{viewingActivity.name}</p>
              </div>
              <button 
                aria-label="Close details"
                onClick={() => setViewingActivity(null)} 
                className="p-2 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Type & Category</p>
                  <p className="text-lg font-black text-slate-800">{viewingActivity.type} • {viewingActivity.category}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Status</p>
                  <div className="mt-2">{getStatusBadge(viewingActivity.status)}</div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Description</p>
                <p className="text-slate-700">{viewingActivity.description}</p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar size={14} className="text-slate-400" />
                    <span className="text-xs font-black uppercase text-slate-400">Day</span>
                  </div>
                  <p className="text-lg font-black text-slate-800">{viewingActivity.day}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock size={14} className="text-slate-400" />
                    <span className="text-xs font-black uppercase text-slate-400">Time</span>
                  </div>
                  <p className="text-lg font-black text-slate-800">{viewingActivity.time}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin size={14} className="text-slate-400" />
                    <span className="text-xs font-black uppercase text-slate-400">Location</span>
                  </div>
                  <p className="text-lg font-black text-slate-800">{viewingActivity.location}</p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Teacher in Charge</p>
                <p className="text-lg font-black text-slate-800">{viewingActivity.teacherInCharge}</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-3">Members</p>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-black text-slate-700">{viewingActivity.currentMembers} of {viewingActivity.maxMembers} members</span>
                </div>
                <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-indigo-500 transition-all"
                    style={{ width: `${(viewingActivity.currentMembers / viewingActivity.maxMembers) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-slate-100 flex gap-4 justify-end">
              <button
                onClick={() => setViewingActivity(null)}
                className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all"
              >
                Close
              </button>
              <button
                className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-all flex items-center gap-2"
              >
                <Edit size={18} />
                Edit Activity
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
