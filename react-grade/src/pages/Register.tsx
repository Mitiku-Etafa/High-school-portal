import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  GraduationCap,
  Mail,
  Lock,
  User,
  Users,
  Shield,
  Check,
  Eye,
  EyeOff,
  UserCheck,
  ChevronDown,
  KeyRound,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  X,
  ArrowRight
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

type Role = "student" | "parent";

export default function Register() {
  const [role, setRole] = useState<Role>("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");
  const [relationship, setRelationship] = useState("");
  const [consentChecked, setConsentChecked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  // Math CAPTCHA
  const [mathPuzzleAnswer, setMathPuzzleAnswer] = useState("");
  const [mathPuzzle, setMathPuzzle] = useState({ num1: 0, num2: 0 });

  // Email Verification State
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [sendingCode, setSendingCode] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [devCode, setDevCode] = useState<string | null>(null);
  const [resendTimer, setResendTimer] = useState(0);

  const navigate = useNavigate();
  const { register } = useAuth();

  const relationships = [
    "Father",
    "Mother",
    "Guardian",
    "Grandfather",
    "Grandmother",
    "Uncle",
    "Aunt",
    "Other"
  ];

  useEffect(() => {
    generateMathPuzzle();
  }, []);

  useEffect(() => {
    let interval: any;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const generateMathPuzzle = () => {
    setMathPuzzle({
      num1: Math.floor(Math.random() * 10) + 1,
      num2: Math.floor(Math.random() * 10) + 1
    });
    setMathPuzzleAnswer("");
  };

  const checkPasswordStrength = (pwd: string) => {
    let strength = 0;
    if (pwd.length >= 8) strength += 25;
    if (/[a-z]/.test(pwd)) strength += 25;
    if (/[A-Z]/.test(pwd)) strength += 25;
    if (/[0-9]/.test(pwd)) strength += 25;
    if (/[^a-zA-Z0-9]/.test(pwd)) strength += 25;
    return Math.min(strength, 100);
  };

  const passwordStrength = checkPasswordStrength(password);

  const getStrengthColor = () => {
    if (passwordStrength === 0) return "bg-slate-200";
    if (passwordStrength < 50) return "bg-red-500";
    if (passwordStrength < 75) return "bg-amber-500";
    return "bg-emerald-500";
  };

  // Step 1: Send Verification Code to Email
  const handleInitiateRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !email.includes("@")) {
      setError("Please provide a valid email address.");
      return;
    }
    if (!fullName) {
      setError("Please enter your full name.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (passwordStrength < 50) {
      setError("Please choose a stronger password.");
      return;
    }

    if (role === "student") {
      if (!consentChecked) {
        setError("Please agree to the terms.");
        return;
      }
      if (parseInt(mathPuzzleAnswer) !== mathPuzzle.num1 + mathPuzzle.num2) {
        setError("Incorrect math puzzle answer. Please try again.");
        generateMathPuzzle();
        return;
      }
    }

    if (role === "parent") {
      if (!consentChecked) {
        setError("Please agree to the terms.");
        return;
      }
      if (!relationship) {
        setError("Please select your relationship to the student.");
        return;
      }
    }

    setSendingCode(true);
    try {
      const response = await axios.post("/api/auth/send-verification-code", {
        email,
        displayName: fullName,
      });

      if (response.data.devCode) {
        setDevCode(response.data.devCode);
      } else {
        setDevCode(null);
      }

      setIsVerificationModalOpen(true);
      setResendTimer(60);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to send confirmation code to your email. Please try again.");
    } finally {
      setSendingCode(false);
    }
  };

  // Resend code handler
  const handleResendCode = async () => {
    if (resendTimer > 0) return;
    setError("");
    setSendingCode(true);
    try {
      const response = await axios.post("/api/auth/send-verification-code", {
        email,
        displayName: fullName,
      });
      if (response.data.devCode) {
        setDevCode(response.data.devCode);
      }
      setResendTimer(60);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to resend confirmation code.");
    } finally {
      setSendingCode(false);
    }
  };

  // Step 2: Confirm Verification Code & Complete Registration
  const handleCompleteRegistration = async () => {
    if (!verificationCode || verificationCode.length < 6) {
      setError("Please enter the 6-digit confirmation code sent to your email.");
      return;
    }

    setVerifying(true);
    setError("");

    try {
      await register(
        email,
        password,
        role,
        fullName,
        studentId,
        emergencyContact,
        verificationCode.trim()
      );
      setIsVerificationModalOpen(false);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.error || "Invalid confirmation code or registration failed.");
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-5xl"
      >
        <div className="text-center mb-12">
          <Link to="/" className="inline-block group">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-full mb-8 shadow-2xl shadow-purple-200/70 group-hover:scale-105 transition-transform">
              <div className="text-6xl">{role === "student" ? "👨‍🎓" : "👨‍👩‍👧‍👦"}</div>
            </div>
            <h1 className="text-5xl font-black tracking-tight text-indigo-600 mb-4 group-hover:text-indigo-800 transition-colors">
              {role === "student" ? "Student Registration" : "Parent Registration"}
            </h1>
          </Link>
          <p className="text-2xl text-slate-500 font-medium">
            {role === "student" 
              ? "Register as a student to access your academic portal" 
              : "Register as a parent to monitor your child's academic progress"}
          </p>
        </div>

        <div className="bg-white p-12 rounded-[48px] border border-slate-100 shadow-2xl shadow-slate-300/40">
          <div className="flex p-1.5 bg-slate-100 rounded-2xl mb-12">
            {(["student", "parent"] as Role[]).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`flex-1 py-3 rounded-xl text-sm font-black uppercase tracking-widest transition-all ${
                  role === r 
                    ? "bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-600 text-white shadow-md" 
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <form onSubmit={handleInitiateRegister} className="space-y-8">
            {role === "student" ? (
              <StudentForm 
                fullName={fullName} setFullName={setFullName}
                studentId={studentId} setStudentId={setStudentId}
                email={email} setEmail={setEmail}
                emergencyContact={emergencyContact} setEmergencyContact={setEmergencyContact}
                password={password} setPassword={setPassword}
                confirmPassword={confirmPassword} setConfirmPassword={setConfirmPassword}
                showPassword={showPassword} setShowPassword={setShowPassword}
                showConfirmPassword={showConfirmPassword} setShowConfirmPassword={setShowConfirmPassword}
                passwordStrength={passwordStrength} getStrengthColor={getStrengthColor}
                mathPuzzle={mathPuzzle} mathPuzzleAnswer={mathPuzzleAnswer}
                setMathPuzzleAnswer={setMathPuzzleAnswer} generateMathPuzzle={generateMathPuzzle}
                consentChecked={consentChecked} setConsentChecked={setConsentChecked}
              />
            ) : (
              <ParentForm 
                fullName={fullName} setFullName={setFullName}
                email={email} setEmail={setEmail}
                studentId={studentId} setStudentId={setStudentId}
                relationship={relationship} setRelationship={setRelationship}
                relationships={relationships}
                password={password} setPassword={setPassword}
                confirmPassword={confirmPassword} setConfirmPassword={setConfirmPassword}
                showPassword={showPassword} setShowPassword={setShowPassword}
                showConfirmPassword={showConfirmPassword} setShowConfirmPassword={setShowConfirmPassword}
                passwordStrength={passwordStrength} getStrengthColor={getStrengthColor}
                consentChecked={consentChecked} setConsentChecked={setConsentChecked}
              />
            )}

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-2xl text-sm font-bold flex items-center gap-3">
                <Shield size={20} className="shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={sendingCode}
              className="w-full py-5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-3xl font-black text-xl tracking-wide shadow-xl shadow-purple-200 hover:shadow-2xl transition-all disabled:opacity-50 flex items-center justify-center gap-3"
            >
              {sendingCode ? (
                <>
                  <RefreshCw className="animate-spin" size={24} /> Sending Confirmation Code to Email...
                </>
              ) : (
                <>
                  <Mail size={24} /> Send Confirmation Code to Email
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-500 font-medium">
              Already have an account?{" "}
              <Link to="/login" className="text-indigo-600 font-black hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Email Verification Modal */}
      <AnimatePresence>
        {isVerificationModalOpen && (
          <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[40px] max-w-lg w-full p-8 md:p-10 shadow-2xl border border-slate-100 relative overflow-hidden"
            >
              {/* Header Icon */}
              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-3xl flex items-center justify-center shadow-inner">
                  <KeyRound size={32} />
                </div>
                <button
                  onClick={() => setIsVerificationModalOpen(false)}
                  className="p-2.5 rounded-2xl text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-2">
                Check Your Email
              </h3>

              <p className="text-slate-600 text-sm font-medium leading-relaxed mb-6">
                We sent a 6-digit confirmation code to{" "}
                <span className="font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-lg border border-indigo-100">
                  {email}
                </span>
                . Enter the code below to verify your email address and complete registration.
              </p>

              {devCode && (
                <div className="mb-6 p-3.5 bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl text-xs font-bold flex items-center justify-between">
                  <span>🛠️ Dev Mode Auto-Code:</span>
                  <span className="font-mono text-base font-black tracking-widest text-amber-900 bg-amber-200/60 px-3 py-1 rounded-xl">
                    {devCode}
                  </span>
                </div>
              )}

              {/* 6-Digit Code Input */}
              <div className="space-y-4 mb-6">
                <label className="block text-xs font-black text-slate-500 uppercase tracking-widest text-center">
                  6-Digit Confirmation Code
                </label>

                <input
                  type="text"
                  maxLength={6}
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/[^0-9]/g, ""))}
                  placeholder="e.g. 849201"
                  className="w-full text-center text-3xl font-black font-mono tracking-[12px] py-4 rounded-2xl border-2 border-indigo-200 bg-slate-50 focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-indigo-900 placeholder:tracking-normal placeholder:font-sans placeholder:text-base placeholder:text-slate-400"
                  autoFocus
                />
              </div>

              {error && (
                <div className="mb-6 p-4 bg-rose-50 border border-rose-200 text-rose-600 rounded-2xl text-xs font-bold flex items-center gap-2">
                  <Shield size={16} className="shrink-0" />
                  {error}
                </div>
              )}

              {/* Actions */}
              <div className="space-y-3">
                <button
                  onClick={handleCompleteRegistration}
                  disabled={verifying || verificationCode.length < 6}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-base shadow-lg shadow-indigo-100 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {verifying ? (
                    <>
                      <RefreshCw className="animate-spin" size={18} /> Verifying Code...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={20} /> Verify & Complete Registration
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => setIsVerificationModalOpen(false)}
                    className="text-xs font-bold text-slate-400 hover:text-slate-600 transition-all"
                  >
                    Change Email
                  </button>

                  <button
                    onClick={handleResendCode}
                    disabled={resendTimer > 0 || sendingCode}
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-800 disabled:text-slate-400 transition-all flex items-center gap-1.5"
                  >
                    <RefreshCw size={14} className={sendingCode ? "animate-spin" : ""} />
                    {resendTimer > 0 ? `Resend Code in ${resendTimer}s` : "Resend Confirmation Code"}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Student Form Component
function StudentForm({
  fullName, setFullName,
  studentId, setStudentId,
  email, setEmail,
  emergencyContact, setEmergencyContact,
  password, setPassword,
  confirmPassword, setConfirmPassword,
  showPassword, setShowPassword,
  showConfirmPassword, setShowConfirmPassword,
  passwordStrength, getStrengthColor,
  mathPuzzle, mathPuzzleAnswer, setMathPuzzleAnswer, generateMathPuzzle,
  consentChecked, setConsentChecked
}: any) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-2">
          Full Name
        </label>
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="John Doe"
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none font-medium transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-2">
          Student ID Number
        </label>
        <div className="relative">
          <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="STU-2026-001 (Optional)"
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none font-medium transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-2">
          Email Address
        </label>
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@school.edu"
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none font-medium transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-2">
          Emergency Phone Contact
        </label>
        <div className="relative">
          <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="tel"
            value={emergencyContact}
            onChange={(e) => setEmergencyContact(e.target.value)}
            placeholder="+251 911 234 567"
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none font-medium transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-2">
          Password
        </label>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type={showPassword ? "text" : "password"}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full pl-12 pr-12 py-4 rounded-2xl border border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none font-medium transition-all"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className={`h-full transition-all duration-300 ${getStrengthColor()}`} style={{ width: `${passwordStrength}%` }}></div>
          </div>
          <span className="text-xs font-bold text-slate-400">{passwordStrength}%</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-2">
          Confirm Password
        </label>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type={showConfirmPassword ? "text" : "password"}
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full pl-12 pr-12 py-4 rounded-2xl border border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none font-medium transition-all"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      <div className="md:col-span-2 bg-slate-50 p-6 rounded-3xl border border-slate-200">
        <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-3">
          Anti-Bot Security Challenge: Solve {mathPuzzle.num1} + {mathPuzzle.num2} = ?
        </label>
        <div className="flex gap-4">
          <input
            type="number"
            required
            value={mathPuzzleAnswer}
            onChange={(e) => setMathPuzzleAnswer(e.target.value)}
            placeholder="Your answer"
            className="flex-1 px-4 py-3 rounded-2xl border border-slate-200 focus:border-indigo-600 outline-none font-bold text-lg"
          />
          <button
            type="button"
            onClick={generateMathPuzzle}
            className="px-4 py-3 bg-slate-200 rounded-2xl text-slate-600 hover:bg-slate-300 font-bold"
          >
            Refresh
          </button>
        </div>
      </div>

      <div className="md:col-span-2">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={consentChecked}
            onChange={(e) => setConsentChecked(e.target.checked)}
            className="w-5 h-5 rounded-lg border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          <span className="text-sm font-medium text-slate-600">
            I agree to the School Code of Conduct and Terms of Service
          </span>
        </label>
      </div>
    </div>
  );
}

// Parent Form Component
function ParentForm({
  fullName, setFullName,
  email, setEmail,
  studentId, setStudentId,
  relationship, setRelationship, relationships,
  password, setPassword,
  confirmPassword, setConfirmPassword,
  showPassword, setShowPassword,
  showConfirmPassword, setShowConfirmPassword,
  passwordStrength, getStrengthColor,
  consentChecked, setConsentChecked
}: any) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-2">
          Full Name
        </label>
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Jane Doe"
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none font-medium transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-2">
          Email Address
        </label>
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="parent@example.com"
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none font-medium transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-2">
          Child's Student ID Number
        </label>
        <div className="relative">
          <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="e.g. STU-2024-001"
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none font-medium transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-2">
          Relationship to Student
        </label>
        <div className="relative">
          <UserCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <select
            value={relationship}
            onChange={(e) => setRelationship(e.target.value)}
            className="w-full pl-12 pr-10 py-4 rounded-2xl border border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none font-medium transition-all appearance-none bg-white"
          >
            <option value="">Select Relationship</option>
            {relationships.map((r: string) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
        </div>
      </div>

      <div>
        <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-2">
          Password
        </label>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type={showPassword ? "text" : "password"}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full pl-12 pr-12 py-4 rounded-2xl border border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none font-medium transition-all"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className={`h-full transition-all duration-300 ${getStrengthColor()}`} style={{ width: `${passwordStrength}%` }}></div>
          </div>
          <span className="text-xs font-bold text-slate-400">{passwordStrength}%</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-black text-slate-700 uppercase tracking-wider mb-2">
          Confirm Password
        </label>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type={showConfirmPassword ? "text" : "password"}
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full pl-12 pr-12 py-4 rounded-2xl border border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 outline-none font-medium transition-all"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </div>

      <div className="md:col-span-2">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={consentChecked}
            onChange={(e) => setConsentChecked(e.target.checked)}
            className="w-5 h-5 rounded-lg border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          <span className="text-sm font-medium text-slate-600">
            I agree to the School Code of Conduct and Parent Portal Terms of Service
          </span>
        </label>
      </div>
    </div>
  );
}
