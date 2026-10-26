import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  User,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Phone,
  AlertTriangle,
  Eye,
  X,
  Save,
  ArrowLeft
} from "lucide-react";
import { cn } from "../lib/utils";

interface HealthRecord {
  id: string;
  studentName: string;
  gradeLevel: 9 | 10 | 11 | 12;
  section: string;
  bloodType: string;
  allergies: string[];
  medicalConditions: string[];
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelationship: string;
  immunizations: string[];
  lastCheckup: string;
  notes: string;
}

const initialRecords: HealthRecord[] = [
  {
    id: "1",
    studentName: "Abebe Mekonnen",
    gradeLevel: 10,
    section: "10A",
    bloodType: "O+",
    allergies: ["Peanuts", "Dust"],
    medicalConditions: ["Asthma"],
    emergencyContactName: "Mekonnen Haile",
    emergencyContactPhone: "+251-911-123-4567",
    emergencyContactRelationship: "Father",
    immunizations: ["BCG", "Polio", "Measles", "Tetanus"],
    lastCheckup: "2024-12-15",
    notes: "Carries inhaler at all times"
  },
  {
    id: "2",
    studentName: "Helen Tesfaye",
    gradeLevel: 11,
    section: "11B",
    bloodType: "A+",
    allergies: [],
    medicalConditions: [],
    emergencyContactName: "Tesfaye Bekele",
    emergencyContactPhone: "+251-911-987-6543",
    emergencyContactRelationship: "Father",
    immunizations: ["BCG", "Polio", "Measles", "Tetanus", "Hepatitis B"],
    lastCheckup: "2025-01-20",
    notes: "No known medical issues"
  },
  {
    id: "3",
    studentName: "Solomon Haile",
    gradeLevel: 9,
    section: "9A",
    bloodType: "B+",
    allergies: ["Penicillin"],
    medicalConditions: [],
    emergencyContactName: "Haile Gebre",
    emergencyContactPhone: "+251-911-456-7890",
    emergencyContactRelationship: "Uncle",
    immunizations: ["BCG", "Polio", "Measles"],
    lastCheckup: "2024-11-10",
    notes: "Allergic to penicillin - avoid all penicillin-based medications"
  }
];

const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const commonAllergies = ["Peanuts", "Dust", "Pollen", "Penicillin", "Milk", "Eggs", "Other"];
const commonImmunizations = ["BCG", "Polio", "Measles", "Tetanus", "Hepatitis B", "MMR", "DPT"];

export default function HealthRecords() {
  const [records, setRecords] = useState<HealthRecord[]>(initialRecords);
  const [viewingRecord, setViewingRecord] = useState<HealthRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGrade, setFilterGrade] = useState<number | "all">("all");

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.studentName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = filterGrade === "all" || record.gradeLevel === filterGrade;
    return matchesSearch && matchesGrade;
  });

  const getBloodTypeBadge = (type: string) => {
    return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-rose-100 text-rose-700">{type}</span>;
  };

  const getAlertBadge = (hasAllergies: boolean, hasConditions: boolean) => {
    if (hasAllergies || hasConditions) {
      return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-amber-100 text-amber-700 flex items-center gap-1"><AlertTriangle size={12} /> Alert</span>;
    }
    return <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-emerald-100 text-emerald-700 flex items-center gap-1"><Heart size={12} /> Healthy</span>;
  };

  const totalWithAllergies = records.filter(r => r.allergies.length > 0).length;
  const totalWithConditions = records.filter(r => r.medicalConditions.length > 0).length;
  const totalRecords = records.length;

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
            <Heart className="text-rose-500" />
            <span>Health Records</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Manage student health information, allergies, and emergency contacts</p>
        </div>
        <button 
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-md shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all"
        >
          <Plus size={18} />
          Add Record
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-[28px] border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
              <User size={24} className="text-slate-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-700">{totalRecords}</p>
              <p className="text-xs font-bold text-slate-600">Total Records</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-white p-6 rounded-[28px] border border-amber-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center">
              <AlertTriangle size={24} className="text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-amber-700">{totalWithAllergies}</p>
              <p className="text-xs font-bold text-amber-600">With Allergies</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-rose-50 to-white p-6 rounded-[28px] border border-rose-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center">
              <Heart size={24} className="text-rose-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-rose-700">{totalWithConditions}</p>
              <p className="text-xs font-bold text-rose-600">With Conditions</p>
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
              placeholder="Search student name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all text-sm font-medium"
            />
          </div>
          
          <div className="flex gap-3 flex-wrap">
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl">
              <Filter size={14} className="text-slate-500" />
              <select
                aria-label="Filter by grade"
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value === "all" ? "all" : parseInt(e.target.value))}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Grades</option>
                {[9, 10, 11, 12].map(g => <option key={g} value={g}>Grade {g}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Records List */}
      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Student</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Blood Type</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Status</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Emergency Contact</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Last Checkup</th>
                <th className="text-right px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
                        <User size={18} className="text-rose-600" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{record.studentName}</p>
                        <p className="text-xs text-slate-500">Grade {record.gradeLevel} • {record.section}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    {getBloodTypeBadge(record.bloodType)}
                  </td>
                  <td className="px-8 py-5 text-center">
                    {getAlertBadge(record.allergies.length > 0, record.medicalConditions.length > 0)}
                  </td>
                  <td className="px-8 py-5 text-center">
                    <div className="space-y-1">
                      <p className="font-bold text-slate-700">{record.emergencyContactName}</p>
                      <p className="text-xs text-slate-500 flex items-center justify-center gap-1">
                        <Phone size={12} />
                        {record.emergencyContactPhone}
                      </p>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="text-sm font-medium text-slate-600">{record.lastCheckup}</span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        aria-label="View health record"
                        onClick={() => setViewingRecord(record)}
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600 hover:text-rose-600"
                      >
                        <Eye size={18} />
                      </button>
                      <button 
                        aria-label="Edit health record"
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600 hover:text-rose-600"
                      >
                        <Edit size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-8 py-16 text-center text-slate-400">
                    No health records found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Health Record Modal */}
      {viewingRecord && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-2xl shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Health Record Details</h3>
                <p className="text-sm text-slate-500 mt-1">{viewingRecord.studentName}</p>
              </div>
              <button 
                aria-label="Close details"
                onClick={() => setViewingRecord(null)} 
                className="p-2 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="p-8 space-y-6 overflow-y-auto max-h-[70vh]">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Grade & Section</p>
                  <p className="text-lg font-black text-slate-800">Grade {viewingRecord.gradeLevel} • {viewingRecord.section}</p>
                </div>
                <div className="bg-rose-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-rose-400 mb-1">Blood Type</p>
                  <p className="text-lg font-black text-rose-700">{viewingRecord.bloodType}</p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Allergies</p>
                {viewingRecord.allergies.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {viewingRecord.allergies.map((allergy, i) => (
                      <span key={i} className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-bold">
                        {allergy}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-600 italic">No known allergies</p>
                )}
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Medical Conditions</p>
                {viewingRecord.medicalConditions.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {viewingRecord.medicalConditions.map((condition, i) => (
                      <span key={i} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-bold">
                        {condition}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-600 italic">No known medical conditions</p>
                )}
              </div>

              <div className="bg-rose-50 p-4 rounded-2xl border-2 border-rose-200">
                <p className="text-xs font-black uppercase text-rose-400 mb-3 flex items-center gap-2">
                  <AlertTriangle size={16} />
                  Emergency Contact
                </p>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-rose-500">Name</p>
                    <p className="text-lg font-black text-rose-800">{viewingRecord.emergencyContactName}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-rose-500">Phone</p>
                      <p className="font-bold text-rose-700 flex items-center gap-2">
                        <Phone size={16} />
                        {viewingRecord.emergencyContactPhone}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-rose-500">Relationship</p>
                      <p className="font-bold text-rose-700">{viewingRecord.emergencyContactRelationship}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Immunizations</p>
                <div className="flex flex-wrap gap-2">
                  {viewingRecord.immunizations.map((immunization, i) => (
                    <span key={i} className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold">
                      {immunization}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Last Checkup</p>
                <p className="text-lg font-black text-slate-800">{viewingRecord.lastCheckup}</p>
              </div>

              {viewingRecord.notes && (
                <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200">
                  <p className="text-xs font-black uppercase text-amber-400 mb-2">Notes</p>
                  <p className="text-amber-800">{viewingRecord.notes}</p>
                </div>
              )}
            </div>

            <div className="p-8 border-t border-slate-100 flex gap-4 justify-end">
              <button
                onClick={() => setViewingRecord(null)}
                className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all"
              >
                Close
              </button>
              <button
                className="px-6 py-3 rounded-xl bg-rose-600 text-white font-bold hover:bg-rose-700 transition-all flex items-center gap-2"
              >
                <Edit size={18} />
                Edit Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
