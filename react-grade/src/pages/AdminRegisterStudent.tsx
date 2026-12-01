import React, { useState } from "react";
import { motion } from "motion/react";
import { UserRound, Mail, Lock, IdCard, Eye, EyeOff, CheckCircle2, ArrowLeft } from "lucide-react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function AdminRegisterStudent() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [studentId, setStudentId] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");
  const [year, setYear] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const years = ["9", "10", "11", "12"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !studentId || !displayName || !year) {
      setError("Please fill all required fields");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);
    setSuccessMessage("");

    try {
      const token = localStorage.getItem("token");
      if (!token || token === "null" || token === "undefined") {
        setError("Your admin session is missing or expired. Please sign out and sign in again.");
        setLoading(false);
        return;
      }
      const res = await axios.post(
        "/api/auth/admin/register-student",
        {
          email,
          password,
          studentId,
          displayName,
          emergencyContact,
          year,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setSuccess(true);
      setSuccessMessage(res.data?.message || "Student registered! Redirecting to User Management...");
      setTimeout(() => {
        navigate("/dashboard/users");
      }, 2500);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to register student");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-2 space-y-6">
      {/* Back to Hub Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
        <Link to="/dashboard/admin/registration" className="hover:text-blue-600 transition-colors inline-flex items-center gap-1.5">
          <ArrowLeft size={14} />
          <span>Back to Registration Hub</span>
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-sm"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 border border-blue-100 rounded-xl flex items-center justify-center">
            <UserRound size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Register New Student</h1>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">Enrolling for Academic Year 2026/27</p>
          </div>
        </div>

        {success && (
          <div className="mb-8 bg-emerald-50 border border-emerald-200 p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle2 size={24} className="text-emerald-600" />
              <h3 className="text-xl font-black text-emerald-700">Student Registered!</h3>
            </div>
            <p className="text-emerald-600 text-sm">{successMessage || "Redirecting to User Management..."}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-black text-slate-700 uppercase tracking-wider">Full Name *</label>
            <div className="relative group">
              <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 py-4 text-sm font-semibold focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                placeholder="Enter student's full name"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-black text-slate-700 uppercase tracking-wider">Email Address *</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 py-4 text-sm font-semibold focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                placeholder="student@example.com"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-black text-slate-700 uppercase tracking-wider">Student ID *</label>
            <div className="relative group">
              <IdCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 py-4 text-sm font-semibold focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                placeholder="e.g. STU-2025-001"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-black text-slate-700 uppercase tracking-wider">Grade Level *</label>
            <select
              title="select grade level"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-4 text-sm font-semibold focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all outline-none appearance-none"
            >
              <option value="">Select Grade</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  Grade {y}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-black text-slate-700 uppercase tracking-wider">Emergency Contact</label>
            <div className="relative group">
              <IdCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input
                type="tel"
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 py-4 text-sm font-semibold focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                placeholder="Emergency contact phone number"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-black text-slate-700 uppercase tracking-wider">Temporary Password *</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-12 py-4 text-sm font-semibold focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                placeholder="Enter temporary password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 p-4 rounded-2xl">
              <p className="text-red-700 text-sm font-bold">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3.5 font-bold text-base shadow-md shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 disabled:opacity-70 cursor-pointer"
          >
            {loading ? (
              <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <UserRound size={20} />
                Register Student
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
