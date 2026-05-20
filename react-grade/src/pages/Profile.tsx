import React from "react";
import { motion } from "motion/react";
import { useAuth } from "../context/AuthContext";
import { User, Mail, Shield, Smartphone, Key, PhoneCall } from "lucide-react";

export default function Profile() {
  const { user, profile, role } = useAuth();

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-8">
      {/* Bio Section */}
      <section className="flex flex-col md:flex-row gap-12 items-center md:items-start border-b border-[#141414] pb-12">
        <div className="relative group">
          <div className="w-32 h-32 md:w-48 md:h-48 bg-zinc-200 border-2 border-[#141414] overflow-hidden flex items-center justify-center">
            {user?.photoURL ? (
              <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover grayscale" />
            ) : (
              <User size={80} className="text-[#141414] opacity-20" />
            )}
          </div>
          <div className="absolute -bottom-4 -right-4 bg-[#141414] text-[#E4E3E0] p-4 shadow-[4px_4px_0px_rgba(39,39,42,0.3)]">
            <Shield size={24} />
          </div>
        </div>

        <div className="flex-1 space-y-6 text-center md:text-left">
          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-1">High School Profile</h2>
            <h3 className="font-serif text-5xl italic leading-none">{profile?.displayName || "High School User"}</h3>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4 font-mono text-[10px] uppercase">
            <InfoChip label="Role" value={role || "Undefined"} />
            <InfoChip label="Grade Level" value="10" />
            <InfoChip label="Member Since" value="2023" />
          </div>

          <p className="font-serif italic text-lg leading-relaxed text-zinc-600 max-w-xl">
            High school student dedicated to academic excellence. 
            Working hard to achieve good grades and prepare for future opportunities.
          </p>
        </div>
      </section>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <h4 className="font-mono text-[12px] font-bold uppercase tracking-widest border-b border-[#141414] pb-2">Academic Information</h4>
          <div className="space-y-4">
            <ProfileRow label="Student ID" value="HS-2023-1042" />
            <ProfileRow label="Grade Level" value="Grade 10" />
            <ProfileRow label="Homeroom Teacher" value="Mr. John Smith" />
            <ProfileRow label="Expected Graduation" value="June 2026" />
          </div>
        </div>

        <div className="space-y-8">
          <h4 className="font-mono text-[12px] font-bold uppercase tracking-widest border-b border-[#141414] pb-2">Account Security</h4>
          <div className="space-y-4">
            <div className="flex items-center gap-4 group">
              <div className="p-3 bg-zinc-100 border border-[#141414] group-hover:bg-[#141414] group-hover:text-[#E4E3E0] transition-all">
                <Mail size={18} />
              </div>
              <div className="flex-1">
                <p className="font-mono text-[9px] uppercase opacity-50">Email Address</p>
                <p className="font-sans text-sm font-bold">{user?.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="p-3 bg-zinc-100 border border-[#141414] group-hover:bg-[#141414] group-hover:text-[#E4E3E0] transition-all">
                <Smartphone size={18} />
              </div>
              <div className="flex-1">
                <p className="font-mono text-[9px] uppercase opacity-50">Phone Verification</p>
                <p className="font-sans text-sm font-bold text-amber-600 uppercase">Pending Verification</p>
              </div>
            </div>
            
            {role === "student" && profile?.emergencyContact && (
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-zinc-100 border border-[#141414] group-hover:bg-[#141414] group-hover:text-[#E4E3E0] transition-all">
                  <PhoneCall size={18} />
                </div>
                <div className="flex-1">
                  <p className="font-mono text-[9px] uppercase opacity-50">Emergency Contact</p>
                  <p className="font-sans text-sm font-bold">{profile.emergencyContact}</p>
                </div>
              </div>
            )}
            <button className="w-full flex items-center justify-between px-6 py-4 border border-[#141414] font-mono text-[10px] uppercase tracking-widest hover:bg-[#141414] hover:text-[#E4E3E0] transition-all">
              Change Security Password
              <Key size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoChip({ label, value }: { label: string, value: string }) {
  return (
    <div className="border border-[#141414] px-3 py-1 flex gap-2">
      <span className="opacity-40">{label}:</span>
      <span className="font-bold">{value}</span>
    </div>
  );
}

function ProfileRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between border-b border-[#141414]/10 pb-2">
      <span className="font-mono text-[10px] uppercase opacity-50">{label}</span>
      <span className="font-serif italic text-sm">{value}</span>
    </div>
  );
}
