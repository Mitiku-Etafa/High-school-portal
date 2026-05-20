import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { GraduationCap, Mail, Lock, User, Users, Shield, Check, Eye, EyeOff, UserCheck, ChevronDown } from "lucide-react";
import { useAuth } from "../context/AuthContext";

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
  const [mathPuzzleAnswer, setMathPuzzleAnswer] = useState("");
  const [mathPuzzle, setMathPuzzle] = useState({ num1: 0, num2: 0 });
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

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (role === "student") {
      if (password !== confirmPassword) {
        setError("Passwords do not match");
        setLoading(false);
        return;
      }
      if (!consentChecked) {
        setError("Please agree to the terms");
        setLoading(false);
        return;
      }
      if (parseInt(mathPuzzleAnswer) !== mathPuzzle.num1 + mathPuzzle.num2) {
        setError("Incorrect math puzzle answer");
        generateMathPuzzle();
        setLoading(false);
        return;
      }
    }

    if (role === "parent") {
      if (password !== confirmPassword) {
        setError("Passwords do not match");
        setLoading(false);
        return;
      }
      if (!consentChecked) {
        setError("Please agree to the terms");
        setLoading(false);
        return;
      }
      if (!relationship) {
        setError("Please select your relationship to the student");
        setLoading(false);
        return;
      }
    }

    try {
      await register(email, password, role, fullName, studentId, emergencyContact);
      navigate("/");
    } catch (err: any) {
      setError(err.response?.data?.error || "Registration failed. Try again.");
    } finally {
      setLoading(false);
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
          <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-full mb-8 shadow-2xl shadow-purple-200/70">
            <div className="text-6xl">{role === "student" ? "👨‍🎓" : "👨‍👩‍👧‍👦"}</div>
          </div>
          <h1 className="text-5xl font-black tracking-tight text-indigo-600 mb-4">
            {role === "student" ? "Student Registration" : "Parent Registration"}
          </h1>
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

          <form onSubmit={handleRegister} className="space-y-8">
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
                password={password} setPassword={setPassword}
                confirmPassword={confirmPassword} setConfirmPassword={setConfirmPassword}
                showPassword={showPassword} setShowPassword={setShowPassword}
                showConfirmPassword={showConfirmPassword} setShowConfirmPassword={setShowConfirmPassword}
                passwordStrength={passwordStrength} getStrengthColor={getStrengthColor}
                studentId={studentId} setStudentId={setStudentId}
                relationship={relationship} setRelationship={setRelationship}
                relationships={relationships}
                consentChecked={consentChecked} setConsentChecked={setConsentChecked}
              />
            )}

            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-red-50 text-red-700 p-6 rounded-2xl text-xl font-medium border border-red-200 flex items-center gap-4"
                >
                  <div className="w-4 h-4 bg-red-600 rounded-full animate-pulse" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-600 text-white rounded-3xl py-6 font-black text-3xl shadow-2xl shadow-purple-300 hover:shadow-3xl hover:shadow-purple-400 active:scale-[0.98] transition-all flex items-center justify-center gap-4 group disabled:opacity-70"
            >
              {loading ? (
                <div className="w-7 h-7 border-3 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                `Register as ${role.charAt(0).toUpperCase() + role.slice(1)}`
              )}
            </button>
          </form>

          <div className="mt-10 text-center space-y-4">
            <p className="text-2xl text-slate-500 font-medium">
              Already have an account?{" "}
              <Link to="/login" className="text-indigo-600 font-bold hover:underline underline-offset-4">Login here</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function PasswordStrengthBar({ passwordStrength, getStrengthColor }: any) {
  const filledSegments = Math.round(passwordStrength / 10);

  return (
    <div className="grid grid-cols-10 gap-1" aria-hidden="true">
      {Array.from({ length: 10 }, (_, index) => (
        <div
          key={index}
          className={`h-3 rounded-full transition-all duration-300 ${
            index < filledSegments ? getStrengthColor() : "bg-slate-200"
          }`}
        />
      ))}
    </div>
  );
}

function StudentForm({ fullName, setFullName, studentId, setStudentId, email, setEmail, emergencyContact, setEmergencyContact, password, setPassword, confirmPassword, setConfirmPassword, showPassword, setShowPassword, showConfirmPassword, setShowConfirmPassword, passwordStrength, getStrengthColor, mathPuzzle, mathPuzzleAnswer, setMathPuzzleAnswer, generateMathPuzzle, consentChecked, setConsentChecked }: any) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <label className="text-2xl font-semibold text-slate-800">Full Name *</label>
          <div className="relative group">
            <User className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={28} />
            <input 
              type="text" 
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Abebe Kebede"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-16 pr-6 py-5 text-xl font-semibold focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all outline-none"
              required
            />
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-2xl font-semibold text-slate-800">Student ID *</label>
          <div className="relative group">
            <UserCheck className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={28} />
            <input 
              type="text" 
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="UGR/1234/14"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-16 pr-6 py-5 text-xl font-semibold focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all outline-none"
              required
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <label className="text-2xl font-semibold text-slate-800">Email *</label>
          <div className="relative group">
            <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={28} />
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-16 pr-6 py-5 text-xl font-semibold focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all outline-none"
              required
            />
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-2xl font-semibold text-slate-800">Emergency Contact *</label>
          <div className="relative group">
            <Shield className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={28} />
            <input 
              type="tel" 
              value={emergencyContact}
              onChange={(e) => setEmergencyContact(e.target.value)}
              placeholder="+251 911 223344"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-16 pr-6 py-5 text-xl font-semibold focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all outline-none"
              required
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <label className="text-2xl font-semibold text-slate-800">Password *</label>
          <div className="relative group">
            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={28} />
            <input 
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-16 pr-16 py-5 text-xl font-semibold focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all outline-none"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showPassword ? <EyeOff size={28} /> : <Eye size={28} />}
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-2xl font-semibold text-slate-800">Confirm Password *</label>
          <div className="relative group">
            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={28} />
            <input 
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-16 pr-16 py-5 text-xl font-semibold focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all outline-none"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showConfirmPassword ? <EyeOff size={28} /> : <Eye size={28} />}
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <label className="text-xl font-semibold text-slate-600">Password Strength: <span className={`font-black text-2xl ${passwordStrength < 50 ? 'text-red-500' : passwordStrength <75 ? 'text-amber-500' : 'text-emerald-500'}`}>({passwordStrength}%)</span></label>
        <PasswordStrengthBar passwordStrength={passwordStrength} getStrengthColor={getStrengthColor} />
      </div>

      <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 mt-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-semibold text-slate-800">Human Verification</h3>
          <button 
            type="button"
            onClick={generateMathPuzzle}
            className="bg-indigo-600 text-white px-5 py-2 rounded-xl font-bold text-xl hover:bg-indigo-700 transition-all"
          >
            ROBOT CHECK
          </button>
        </div>
        <p className="text-xl text-slate-500 mb-6">Solve this simple math puzzle to prove you are human:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-300 rounded-2xl p-6 flex items-center justify-center text-4xl font-black text-slate-800">
            {mathPuzzle.num1} + {mathPuzzle.num2} = ?
          </div>
          <div className="relative group">
            <input 
              type="number"
              value={mathPuzzleAnswer}
              onChange={(e) => setMathPuzzleAnswer(e.target.value)}
              placeholder="Answer?"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5 text-2xl font-semibold text-center focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all outline-none"
              required
            />
          </div>
        </div>
      </div>

      <div className="flex items-start gap-4 py-4">
        <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={consentChecked}
          onChange={(e) => setConsentChecked(e.target.checked)}
          className="mt-2 w-7 h-7 accent-indigo-600"
        />
        <label className="text-xl text-slate-500 font-medium leading-relaxed">
          I agree to share my academic information with registered parents/guardians and receive notifications about my academic progress.
        </label>
        </label>
      </div>
    </>
  );
}

function ParentForm({ fullName, setFullName, email, setEmail, password, setPassword, confirmPassword, setConfirmPassword, showPassword, setShowPassword, showConfirmPassword, setShowConfirmPassword, passwordStrength, getStrengthColor, studentId, setStudentId, relationship, setRelationship, relationships, consentChecked, setConsentChecked }: any) {
  return (
    <>
      <div className="space-y-3">
        <label className="text-2xl font-semibold text-slate-800">Your Full Name *</label>
        <div className="relative group">
          <User className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors" size={28} />
          <input 
            type="text" 
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Abebe Kebede"
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-16 pr-6 py-5 text-xl font-semibold focus:bg-white focus:border-green-400 focus:ring-4 focus:ring-green-100 transition-all outline-none"
            required
          />
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-2xl font-semibold text-slate-800">Your Email (Optional)</label>
        <div className="relative group">
          <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors" size={28} />
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="parent@example.com"
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-16 pr-6 py-5 text-xl font-semibold focus:bg-white focus:border-green-400 focus:ring-4 focus:ring-green-100 transition-all outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <label className="text-2xl font-semibold text-slate-800">Password *</label>
          <div className="relative group">
            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors" size={28} />
            <input 
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-16 pr-16 py-5 text-xl font-semibold focus:bg-white focus:border-green-400 focus:ring-4 focus:ring-green-100 transition-all outline-none"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showPassword ? <EyeOff size={28} /> : <Eye size={28} />}
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-2xl font-semibold text-slate-800">Confirm Password *</label>
          <div className="relative group">
            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors" size={28} />
            <input 
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-16 pr-16 py-5 text-xl font-semibold focus:bg-white focus:border-green-400 focus:ring-4 focus:ring-green-100 transition-all outline-none"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showConfirmPassword ? <EyeOff size={28} /> : <Eye size={28} />}
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <label className="text-xl font-semibold text-slate-600">Password Strength: <span className={`font-black text-2xl ${passwordStrength < 50 ? 'text-red-500' : passwordStrength <75 ? 'text-amber-500' : 'text-emerald-500'}`}>({passwordStrength}%)</span></label>
        <PasswordStrengthBar passwordStrength={passwordStrength} getStrengthColor={getStrengthColor} />
      </div>

      <div className="space-y-3 pt-4">
        <label className="text-2xl font-semibold text-slate-800">Child's Student ID *</label>
        <div className="flex gap-4">
          <div className="relative group flex-1">
            <UserCheck className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors" size={28} />
            <input 
              type="text" 
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="UGR/1234/14"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-16 pr-6 py-5 text-xl font-semibold focus:bg-white focus:border-green-400 focus:ring-4 focus:ring-green-100 transition-all outline-none"
              required
            />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-2xl font-semibold text-slate-800">Relationship to Student *</label>
        <div className="relative group">
          <select
          title="select relationship"
            value={relationship}
            onChange={(e) => setRelationship(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5 text-2xl font-semibold focus:bg-white focus:border-green-400 focus:ring-4 focus:ring-green-100 transition-all outline-none appearance-none"
            required
          >
            <option value="">Select Relationship</option>
            {relationships.map((rel: string) => (
              <option key={rel} value={rel}>{rel}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={32} />
        </div>
      </div>

      <div className="flex items-start gap-4 py-4">
        <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={consentChecked}
          onChange={(e) => setConsentChecked(e.target.checked)}
          className="mt-2 w-7 h-7 accent-green-600"
        />
        <label className="text-xl text-slate-500 font-medium leading-relaxed">
          I confirm that I am the parent/guardian of the student mentioned above and agree to receive notifications about their academic progress.
        </label>
        </label>
      </div>
    </>
  );
}
