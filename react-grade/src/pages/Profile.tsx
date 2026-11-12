import React from "react";
import { useAuth } from "../context/AuthContext";
import { User, Mail, Shield, Smartphone, Key, PhoneCall, GraduationCap, Building, Calendar, CheckCircle2 } from "lucide-react";

export default function Profile() {
  const { user, profile, role } = useAuth();

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Clean Page Header (No Welcome Box) */}
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1">
            <span>Account</span>
            <span>•</span>
            <span className="text-[#0088cc]">Personal Information</span>
          </div>
          <h1 className="page-title">My Profile & Account</h1>
          <p className="page-subtitle">
            Manage your personal profile, academic credentials, and security preferences.
          </p>
        </div>
      </div>

      {/* Main Profile Identity Card */}
      <div className="page-card relative overflow-hidden">
        {/* Subtle decorative top accent */}
        <div className="h-28 -mx-6 -mt-6 bg-gradient-to-r from-[#0088cc] to-[#00a6f4]" />

        <div className="relative flex flex-col md:flex-row items-center md:items-end gap-6 -mt-14 pb-4 border-b border-slate-100">
          <div className="relative">
            <div className="w-28 h-28 rounded-2xl bg-white p-1 shadow-md">
              <div className="w-full h-full rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User size={52} className="text-[#0088cc]/50" />
                )}
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-xl bg-[#0088cc] text-white flex items-center justify-center shadow-md">
              <Shield size={16} />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left space-y-1">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                {profile?.displayName || user?.displayName || user?.email?.split("@")[0] || "High School User"}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-sky-50 text-[#0088cc] border border-sky-100">
                {role || "Student"}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">
                <CheckCircle2 size={12} /> Active
              </span>
            </div>
            <p className="text-slate-500 text-sm">{user?.email}</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-600">
              Grade 10
            </div>
            <div className="px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-600">
              Class of 2026
            </div>
          </div>
        </div>

        {/* Bio Note */}
        <div className="pt-6">
          <p className="text-slate-600 text-sm leading-relaxed max-w-3xl">
            High school student dedicated to academic excellence. Registered in the National Secondary Education Curriculum, maintaining active enrollment in STEM and Social Science streams.
          </p>
        </div>
      </div>

      {/* Two Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Academic Details Card */}
        <div className="page-card space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-[#0088cc] flex items-center justify-center font-bold">
              <GraduationCap size={18} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Academic Information</h3>
              <p className="text-xs text-slate-400">Official institutional record</p>
            </div>
          </div>

          <div className="divide-y divide-slate-100 space-y-1">
            <DetailRow icon={Building} label="Student ID" value="HS-2023-1042" />
            <DetailRow icon={GraduationCap} label="Grade Level" value="Grade 10 • Section A" />
            <DetailRow icon={User} label="Homeroom Advisor" value="Mr. John Smith" />
            <DetailRow icon={Calendar} label="Expected Graduation" value="June 2026" />
          </div>
        </div>

        {/* Security & Access Card */}
        <div className="page-card space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Shield size={18} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Account Security</h3>
              <p className="text-xs text-slate-400">Authentication and contact access</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white text-slate-600 flex items-center justify-center shadow-xs">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Primary Email</p>
                  <p className="text-sm font-semibold text-slate-800">{user?.email}</p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                Verified
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white text-slate-600 flex items-center justify-center shadow-xs">
                  <Smartphone size={16} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Phone Verification</p>
                  <p className="text-sm font-semibold text-slate-800">+251 91 123 4567</p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-100">
                Pending
              </span>
            </div>

            {role === "student" && profile?.emergencyContact && (
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white text-slate-600 flex items-center justify-center shadow-xs">
                    <PhoneCall size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Emergency Contact</p>
                    <p className="text-sm font-semibold text-slate-800">{profile.emergencyContact}</p>
                  </div>
                </div>
              </div>
            )}

            <button className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:border-[#0088cc] hover:text-[#0088cc] hover:bg-sky-50/50 transition-all cursor-pointer">
              <Key size={14} />
              <span>Change Security Password</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <div className="flex items-center gap-2 text-slate-500">
        <Icon size={14} className="text-slate-400" />
        <span className="text-xs font-medium">{label}</span>
      </div>
      <span className="text-sm font-semibold text-slate-800">{value}</span>
    </div>
  );
}
