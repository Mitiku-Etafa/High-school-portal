import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  User,
  Search,
  Filter,
  Plus,
  Trash2,
  Phone,
  AlertTriangle,
  Eye,
  X,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Stethoscope,
  Activity
} from "lucide-react";
import { cn } from "../lib/utils";

interface HealthRecord {
  id: string;
  studentName: string;
  gradeLevel: number;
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

const fallbackRecords: HealthRecord[] = [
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
const commonAllergies = ["Peanuts", "Dust", "Pollen", "Penicillin", "Milk", "Eggs", "Seafood"];
const commonImmunizations = ["BCG", "Polio", "Measles", "Tetanus", "Hepatitis B", "MMR"];

export default function HealthRecords() {
  const [records, setRecords] = useState<HealthRecord[]>(fallbackRecords);
  const [loading, setLoading] = useState(true);
  const [viewingRecord, setViewingRecord] = useState<HealthRecord | null>(null);
  const [isAddRecordOpen, setIsAddRecordOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterGrade, setFilterGrade] = useState<number | "all">("all");

  // New Record Form State
  const [newRecord, setNewRecord] = useState({
    studentName: "",
    gradeLevel: 9,
    section: "9A",
    bloodType: "O+",
    allergiesInput: "",
    medicalConditionsInput: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    emergencyContactRelationship: "Parent",
    immunizationsInput: "BCG, Polio, Measles",
    notes: ""
  });

  useEffect(() => {
    fetchHealthRecords();
  }, []);

  const fetchHealthRecords = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/health-records");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setRecords(data);
        }
      }
    } catch (err) {
      console.warn("Using fallback health records:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRecord.studentName) return;

    const allergies = newRecord.allergiesInput
      ? newRecord.allergiesInput.split(",").map(s => s.trim()).filter(Boolean)
      : [];
    const medicalConditions = newRecord.medicalConditionsInput
      ? newRecord.medicalConditionsInput.split(",").map(s => s.trim()).filter(Boolean)
      : [];
    const immunizations = newRecord.immunizationsInput
      ? newRecord.immunizationsInput.split(",").map(s => s.trim()).filter(Boolean)
      : [];

    const payload = {
      studentName: newRecord.studentName,
      gradeLevel: Number(newRecord.gradeLevel),
      section: newRecord.section,
      bloodType: newRecord.bloodType,
      allergies,
      medicalConditions,
      emergencyContactName: newRecord.emergencyContactName || "Guardian",
      emergencyContactPhone: newRecord.emergencyContactPhone || "+251-911-000000",
      emergencyContactRelationship: newRecord.emergencyContactRelationship,
      immunizations,
      lastCheckup: new Date().toISOString().split("T")[0],
      notes: newRecord.notes
    };

    try {
      const res = await fetch("/api/health-records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const created = await res.json();
        setRecords(prev => [created, ...prev]);
      } else {
        setRecords(prev => [{ id: `health-${Date.now()}`, ...payload } as HealthRecord, ...prev]);
      }
    } catch (err) {
      setRecords(prev => [{ id: `health-${Date.now()}`, ...payload } as HealthRecord, ...prev]);
    }

    setIsAddRecordOpen(false);
    setNewRecord({
      studentName: "",
      gradeLevel: 9,
      section: "9A",
      bloodType: "O+",
      allergiesInput: "",
      medicalConditionsInput: "",
      emergencyContactName: "",
      emergencyContactPhone: "",
      emergencyContactRelationship: "Parent",
      immunizationsInput: "BCG, Polio, Measles",
      notes: ""
    });
  };

  const handleDeleteRecord = async (id: string) => {
    if (!confirm("Delete this student health and clinic record?")) return;
    try {
      await fetch(`/api/health-records/${id}`, { method: "DELETE" });
    } catch (err) {
      console.warn("Delete health record error:", err);
    }
    setRecords(prev => prev.filter(r => r.id !== id));
    if (viewingRecord?.id === id) setViewingRecord(null);
  };

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.studentName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = filterGrade === "all" || record.gradeLevel === filterGrade;
    return matchesSearch && matchesGrade;
  });

  const getBloodTypeBadge = (type: string) => {
    return (
      <span className="px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wide bg-rose-50 text-rose-700 border border-rose-200">
        {type}
      </span>
    );
  };

  const getAlertBadge = (hasAllergies: boolean, hasConditions: boolean) => {
    if (hasAllergies || hasConditions) {
      return (
        <span className="px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-amber-50 text-amber-700 border border-amber-200 inline-flex items-center gap-1">
          <AlertTriangle size={12} /> Special Care
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1">
        <CheckCircle2 size={12} /> Cleared
      </span>
    );
  };

  const totalWithAllergies = records.filter(r => r.allergies && r.allergies.length > 0).length;
  const totalWithConditions = records.filter(r => r.medicalConditions && r.medicalConditions.length > 0).length;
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
            <span>Clinic & Health Records</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Confidential medical alerts, chronic conditions, immunizations, and emergency contacts</p>
        </div>
        <button 
          onClick={() => setIsAddRecordOpen(true)}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-md shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all"
        >
          <Plus size={18} />
          Add Health Profile
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-[28px] border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <User size={24} />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">{totalRecords}</p>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Health Profiles</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-50/60 to-white p-6 rounded-[28px] border border-amber-200/80 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center">
              <AlertTriangle size={24} />
            </div>
            <div>
              <p className="text-2xl font-black text-amber-800">{totalWithAllergies}</p>
              <p className="text-xs font-bold text-amber-700 uppercase tracking-wider">Allergy Alert Profiles</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-rose-50/60 to-white p-6 rounded-[28px] border border-rose-200/80 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center">
              <Activity size={24} />
            </div>
            <div>
              <p className="text-2xl font-black text-rose-800">{totalWithConditions}</p>
              <p className="text-xs font-bold text-rose-700 uppercase tracking-wider">Chronic Care Profiles</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-5 rounded-[28px] border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search student by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm font-medium"
            />
          </div>
          
          <div className="flex gap-3 flex-wrap">
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
              <Filter size={14} className="text-slate-500" />
              <select
                aria-label="Filter by grade"
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value === "all" ? "all" : parseInt(e.target.value))}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Grades (9–12)</option>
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
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="text-left px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Student Profile</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Blood Group</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Health Triage</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Emergency Contact</th>
                <th className="text-center px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Last Clinical Check</th>
                <th className="text-right px-8 py-5 text-xs font-black uppercase tracking-widest text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center font-black text-sm">
                        {record.studentName?.charAt(0) || "S"}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{record.studentName}</p>
                        <p className="text-xs text-slate-500">Grade {record.gradeLevel} • Section {record.section}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    {getBloodTypeBadge(record.bloodType)}
                  </td>
                  <td className="px-8 py-5 text-center">
                    {getAlertBadge(
                      Boolean(record.allergies && record.allergies.length > 0),
                      Boolean(record.medicalConditions && record.medicalConditions.length > 0)
                    )}
                  </td>
                  <td className="px-8 py-5 text-center">
                    <div className="space-y-0.5">
                      <p className="font-bold text-slate-800 text-xs">{record.emergencyContactName} ({record.emergencyContactRelationship})</p>
                      <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1 font-mono">
                        <Phone size={11} className="text-slate-400" />
                        {record.emergencyContactPhone}
                      </p>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="text-xs font-medium text-slate-600 font-mono">{record.lastCheckup}</span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        aria-label="View health record"
                        onClick={() => setViewingRecord(record)}
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600 hover:text-blue-600"
                      >
                        <Eye size={17} />
                      </button>
                      <button 
                        aria-label="Delete health record"
                        onClick={() => handleDeleteRecord(record.id)}
                        className="p-2 hover:bg-rose-50 rounded-lg transition-colors text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-8 py-16 text-center text-slate-400 font-medium">
                    No student health records found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Health Profile Modal */}
      {isAddRecordOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <Heart size={18} />
                </div>
                <h3 className="text-xl font-black text-slate-900">Add Student Health Profile</h3>
              </div>
              <button 
                onClick={() => setIsAddRecordOpen(false)}
                className="p-2 hover:bg-slate-200/60 rounded-xl transition-all"
              >
                <X size={18} className="text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleCreateRecord} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Student Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Bethlehem Haile" 
                  value={newRecord.studentName}
                  onChange={e => setNewRecord(prev => ({ ...prev, studentName: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Grade</label>
                  <select 
                    value={newRecord.gradeLevel}
                    onChange={e => setNewRecord(prev => ({ ...prev, gradeLevel: Number(e.target.value) }))}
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
                    placeholder="e.g. 9B" 
                    value={newRecord.section}
                    onChange={e => setNewRecord(prev => ({ ...prev, section: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Blood Type</label>
                  <select 
                    value={newRecord.bloodType}
                    onChange={e => setNewRecord(prev => ({ ...prev, bloodType: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                  >
                    {bloodTypes.map(bt => (
                      <option key={bt} value={bt}>{bt}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Known Allergies (Comma separated)</label>
                <input 
                  type="text" 
                  placeholder="e.g. Peanuts, Penicillin, Dust" 
                  value={newRecord.allergiesInput}
                  onChange={e => setNewRecord(prev => ({ ...prev, allergiesInput: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Chronic Conditions / Medical Alerts</label>
                <input 
                  type="text" 
                  placeholder="e.g. Asthma, Diabetes, Epipen required" 
                  value={newRecord.medicalConditionsInput}
                  onChange={e => setNewRecord(prev => ({ ...prev, medicalConditionsInput: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Emergency Contact Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Haile Wolde" 
                    value={newRecord.emergencyContactName}
                    onChange={e => setNewRecord(prev => ({ ...prev, emergencyContactName: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Emergency Phone</label>
                  <input 
                    type="text" 
                    required
                    placeholder="+251-911-000000" 
                    value={newRecord.emergencyContactPhone}
                    onChange={e => setNewRecord(prev => ({ ...prev, emergencyContactPhone: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Clinical Observations & Care Notes</label>
                <textarea 
                  rows={2}
                  placeholder="Notes regarding medical management or infirmary protocol..."
                  value={newRecord.notes}
                  onChange={e => setNewRecord(prev => ({ ...prev, notes: e.target.value }))}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium focus:border-blue-500 outline-none"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddRecordOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 text-xs font-bold text-white hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all"
                >
                  Save Health Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Health Record Modal */}
      {viewingRecord && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-2xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Clinical Health Profile</h3>
                <p className="text-sm text-slate-500 mt-0.5">{viewingRecord.studentName} • Grade {viewingRecord.gradeLevel} ({viewingRecord.section})</p>
              </div>
              <button 
                aria-label="Close details"
                onClick={() => setViewingRecord(null)} 
                className="p-2 hover:bg-slate-200/60 rounded-xl transition-all"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto max-h-[70vh]">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-slate-400 mb-1">Academic Section</p>
                  <p className="text-base font-black text-slate-800">Grade {viewingRecord.gradeLevel} • Section {viewingRecord.section}</p>
                </div>
                <div className="bg-rose-50 p-4 rounded-2xl">
                  <p className="text-xs font-black uppercase text-rose-500 mb-1">Blood Type</p>
                  <p className="text-base font-black text-rose-700">{viewingRecord.bloodType}</p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Documented Allergies</p>
                {viewingRecord.allergies && viewingRecord.allergies.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {viewingRecord.allergies.map((allergy, i) => (
                      <span key={i} className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold border border-amber-200">
                        {allergy}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">No allergies documented.</p>
                )}
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Medical Conditions & Alerts</p>
                {viewingRecord.medicalConditions && viewingRecord.medicalConditions.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {viewingRecord.medicalConditions.map((condition, i) => (
                      <span key={i} className="px-3 py-1 bg-rose-100 text-rose-800 rounded-full text-xs font-bold border border-rose-200">
                        {condition}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">No chronic medical conditions recorded.</p>
                )}
              </div>

              <div className="bg-rose-50/70 p-4 rounded-2xl border border-rose-200">
                <p className="text-xs font-black uppercase text-rose-600 mb-2 flex items-center gap-1.5">
                  <AlertTriangle size={14} />
                  Emergency Contact Authority
                </p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-xs text-rose-500 font-semibold">Name & Relation</p>
                    <p className="font-bold text-slate-900">{viewingRecord.emergencyContactName} ({viewingRecord.emergencyContactRelationship})</p>
                  </div>
                  <div>
                    <p className="text-xs text-rose-500 font-semibold">Emergency Phone</p>
                    <p className="font-bold text-slate-900 flex items-center gap-1">
                      <Phone size={13} className="text-rose-600" />
                      {viewingRecord.emergencyContactPhone}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <p className="text-xs font-black uppercase text-slate-400 mb-2">Immunization Records</p>
                <div className="flex flex-wrap gap-1.5">
                  {viewingRecord.immunizations && viewingRecord.immunizations.length > 0 ? (
                    viewingRecord.immunizations.map((imm, i) => (
                      <span key={i} className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-bold border border-emerald-200">
                        {imm}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500">Standard ministry vaccines</span>
                  )}
                </div>
              </div>

              {viewingRecord.notes && (
                <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200">
                  <p className="text-xs font-black uppercase text-amber-700 mb-1">Infirmary Notes</p>
                  <p className="text-xs text-amber-900 font-medium leading-relaxed">{viewingRecord.notes}</p>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setViewingRecord(null)}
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
