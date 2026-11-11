import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GraduationCap, ArrowRight, Mail, Lock, Eye, EyeOff, Shield } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email.trim(), password);
      navigate("/dashboard");
    } catch (err: any) {
      const rawError =
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message ||
        "Invalid credentials. Please verify your email or Student ID.";
      const errorText =
        typeof rawError === "string"
          ? rawError
          : rawError?.message || JSON.stringify(rawError);
      setError(errorText);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center p-4 sm:p-6 font-sans">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-slate-300/50 p-6 sm:p-8 border border-slate-100">
        <div className="text-center mb-7">
          <Link to="/" className="inline-block group">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl mb-4 sm:mb-5 shadow-lg shadow-purple-300/50 group-hover:scale-105 transition-transform">
              <GraduationCap className="text-white" size={36} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">
              High School Portal
            </h1>
          </Link>
          <p className="text-slate-500 text-xs sm:text-sm font-medium mt-1">
            Sign in with your institutional Email or Student ID
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider">
              Email or Student ID
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. name@school.edu or STU-2024-001"
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                required
                autoComplete="username"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-11 pr-11 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-slate-400 font-medium flex items-center gap-1">
              <Shield size={12} className="text-indigo-500" /> Admin-provisioned accounts
            </span>
            <Link to="/forgot-password" className="text-indigo-600 font-semibold hover:text-indigo-700 hover:underline">
              Forgot password?
            </Link>
          </div>

          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-xs font-medium">
              {typeof error === "string" ? error : (error as any)?.message || JSON.stringify(error)}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/40 active:scale-[0.98] transition-all disabled:opacity-70 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="text-sm font-black tracking-wider uppercase">
              {loading ? "Authenticating..." : "Sign In to Portal"}
            </span>
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-7 text-center space-y-2 border-t border-slate-100 pt-4">
          <p className="text-slate-400 text-xs flex items-center justify-center gap-1.5 font-medium">
            <Shield size={13} className="text-emerald-500" />
            AES-256 Encrypted Academic Session
          </p>
          <p className="text-slate-500 text-xs">
            Official Ministry of Education High School Management System
          </p>
        </div>
      </div>
    </div>
  );
}
