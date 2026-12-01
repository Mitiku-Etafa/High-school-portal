import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { User, Users, UserCheck, Download, Search, Filter, School, Calendar } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminAdvisorAssignment() {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [selectedTeacher, setSelectedTeacher] = useState<string>("");
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [selectedSemester, setSelectedSemester] = useState<string>("1");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const years = ["9", "10", "11", "12"];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token || token === "null" || token === "undefined") return;
      const [teachersRes, studentsRes] = await Promise.all([
        axios.get("/api/auth/teachers", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get("/api/auth/students", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      setTeachers(teachersRes.data.teachers || []);
      setStudents(studentsRes.data.students || []);
    } catch (err) {
      console.error("Load data error:", err);
    }
  };

  const assignAdvisor = async () => {
    if (!selectedTeacher || !selectedYear || !selectedSemester) {
      setError("Please select teacher, year, and semester");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "/api/auth/assign-advisor",
        {
          teacherId: selectedTeacher,
          year: selectedYear,
          semester: selectedSemester,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setSuccess(true);
      loadData();
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to assign advisor");
    } finally {
      setLoading(false);
    }
  };

  const downloadCredentials = async (teacher: any) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `/api/auth/advisor-credentials/${teacher.userId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          responseType: "blob",
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `advisor-${teacher.displayName}-credentials.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error("Download error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200/50">
            <Users size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Advisor Assignment</h1>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">Assign Teachers as Student Advisors</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[36px] border border-slate-100 shadow-xl shadow-slate-200/40">
              <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
                <School size={20} className="text-emerald-600" />
                Assignment Form
              </h3>

              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-700 uppercase tracking-wider">Select Teacher *</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors" size={18} />
                    <select
                    title="select teacher"
                      value={selectedTeacher}
                      onChange={(e) => setSelectedTeacher(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 py-4 text-sm font-semibold focus:bg-white focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all outline-none appearance-none"
                    >
                      <option value="">Select Teacher</option>
                      {teachers.map((teacher) => (
                        <option key={teacher.userId} value={teacher.userId}>
                          {teacher.displayName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-700 uppercase tracking-wider">Grade Level *</label>
                  <div className="relative group">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors" size={18} />
                    <select
                    title="select grade level"
                      value={selectedYear}
                      onChange={(e) => setSelectedYear(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 py-4 text-sm font-semibold focus:bg-white focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all outline-none appearance-none"
                    >
                      <option value="">Select Grade</option>
                      {years.map((year) => (
                        <option key={year} value={year}>
                          Grade {year}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-black text-slate-700 uppercase tracking-wider">Semester *</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedSemester("1")}
                      className={`py-4 px-4 rounded-2xl font-black text-sm transition-all ${
                        selectedSemester === "1"
                          ? "bg-emerald-600 text-white shadow-lg shadow-emerald-200"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      Semester 1
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedSemester("2")}
                      className={`py-4 px-4 rounded-2xl font-black text-sm transition-all ${
                        selectedSemester === "2"
                          ? "bg-emerald-600 text-white shadow-lg shadow-emerald-200"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      Semester 2
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 p-4 rounded-2xl">
                    <p className="text-red-700 text-sm font-bold">{error}</p>
                  </div>
                )}

                {success && (
                  <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl">
                    <p className="text-emerald-700 text-sm font-bold">Advisor assigned successfully!</p>
                  </div>
                )}

                <button 
                  onClick={assignAdvisor}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 text-white rounded-2xl py-5 font-black text-lg shadow-xl shadow-emerald-300 hover:shadow-2xl hover:shadow-emerald-400 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <UserCheck size={20} />
                      Assign Advisor
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-[36px] border border-slate-100 shadow-xl shadow-slate-200/40">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                  <Users size={20} className="text-indigo-600" />
                  Advisor List
                </h3>
                <button 
                  onClick={loadData}
                  className="text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-2"
                >
                  Refresh
                </button>
              </div>

              <div className="space-y-4">
                {teachers.length === 0 ? (
                  <div className="text-center py-12 text-slate-500">
                    <p className="font-bold">No teachers found</p>
                    <p className="text-sm mt-2">Create a teacher account first</p>
                  </div>
                ) : (
                  teachers.map((teacher) => {
                    const advisorStudents = students.filter((s) => s.advisorId === teacher.userId);
                    return (
                      <div key={teacher.userId} className="bg-slate-50 border border-slate-200 p-6 rounded-3xl hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-100 transition-all">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center font-black text-indigo-600 text-lg">
                              {teacher.displayName?.charAt(0) || "T"}
                            </div>
                            <div>
                              <h4 className="text-lg font-black text-slate-900">{teacher.displayName}</h4>
                              <p className="text-xs text-slate-500 font-medium">{advisorStudents.length} students</p>
                            </div>
                          </div>
                          {advisorStudents.length > 0 && (
                            <button 
                              onClick={() => downloadCredentials(teacher)}
                              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all"
                            >
                              <Download size={16} />
                              Download
                            </button>
                          )}
                        </div>
                        {advisorStudents.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-slate-200">
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Students:</p>
                            <div className="flex flex-wrap gap-2">
                              {advisorStudents.slice(0, 5).map((student: any) => (
                                <span key={student.userId} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-700">
                                  {student.studentId}
                                </span>
                              ))}
                              {advisorStudents.length > 5 && (
                                <span className="px-3 py-1 bg-slate-200 rounded-full text-xs font-bold text-slate-600">
                                  +{advisorStudents.length - 5} more
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
