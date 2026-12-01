import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FileText,
  Clock,
  ShieldCheck,
  AlertCircle,
  Play,
  ChevronRight,
  ArrowLeft,
  Calendar,
  MapPin,
  User,
  CheckCircle2,
  Printer,
  Download,
  QrCode,
  X,
  FileCheck
} from "lucide-react";
import { cn } from "../lib/utils";
import { useAuth } from "../context/AuthContext";

interface ExamPaper {
  id: string;
  courseCode: string;
  courseTitle: string;
  examType: "Midterm" | "Final";
  date: string;
  time: string;
  room: string;
  seatNumber: string;
  proctor: string;
  materials: string[];
  status: "Upcoming" | "Completed" | "In Progress";
}

export default function StudentExams() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [selectedType, setSelectedType] = useState<"Midterm" | "Final">("Midterm");
  const [isHallSlipOpen, setIsHallSlipOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState<ExamPaper | null>(null);
  const [exams, setExams] = useState<ExamPaper[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadExams = async () => {
      try {
        const res = await fetch("/api/exams");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) {
            setExams(
              data.map((e: any) => {
                const title = String(e.title || e.courseId || "Examination");
                const isFinal = title.toLowerCase().includes("final");
                return {
                  id: String(e.id),
                  courseCode: String(e.courseId || "EXAM"),
                  courseTitle: title,
                  examType: isFinal ? "Final" : "Midterm",
                  date: e.date || "TBD",
                  time: e.durationMinutes ? `${e.durationMinutes} min` : "Scheduled",
                  room: "Assigned Hall",
                  seatNumber: "Assigned Seat",
                  proctor: "Faculty Proctor",
                  materials: ["Student ID Card", `Total Marks: ${e.totalMarks ?? 100}`],
                  status: "Upcoming",
                };
              })
            );
          } else {
            setExams([]);
          }
        } else {
          setExams([]);
        }
      } catch (err) {
        console.error("Failed to fetch exams:", err);
        setExams([]);
      } finally {
        setLoading(false);
      }
    };
    loadExams();
  }, []);

  const filteredExams = exams.filter(e => e.examType === selectedType);

  const studentName = user?.displayName || profile?.displayName || "Student";
  const studentId = profile?.studentId || user?.studentId || user?.id || "—";
  const gradeLevel = profile?.gradeLevel || user?.gradeLevel || "—";
  const section = profile?.section || "—";

  return (
    <div className="space-y-7 p-4 sm:p-6 md:p-8 max-w-7xl mx-auto font-sans">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
        <Link to="/dashboard" className="hover:text-blue-600 transition-colors inline-flex items-center gap-1.5">
          <ArrowLeft size={14} />
          <span>Back to Student Dashboard</span>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-200/80 pb-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Examinations & Hall Slips
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
              Clearance Verified
            </span>
          </div>
          <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">
            Midterm and final examination schedules, room allocations, and verified digital admission slips
          </p>
        </div>

        <button
          onClick={() => setIsHallSlipOpen(true)}
          className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-500/20 transition-all flex items-center gap-2 active:scale-95"
        >
          <FileCheck size={16} />
          <span>View Exam Hall Slip</span>
        </button>
      </div>

      {/* Exam Type Toggle & Status Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
        <div className="inline-flex bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setSelectedType("Midterm")}
            className={cn(
              "px-5 py-2 rounded-lg font-bold text-xs transition-all",
              selectedType === "Midterm"
                ? "bg-white text-indigo-700 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            Midterm Examinations ({exams.filter(e => e.examType === "Midterm").length})
          </button>
          <button
            onClick={() => setSelectedType("Final")}
            className={cn(
              "px-5 py-2 rounded-lg font-bold text-xs transition-all",
              selectedType === "Final"
                ? "bg-white text-indigo-700 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            Final Semester Examinations ({exams.filter(e => e.examType === "Final").length})
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Clock size={14} className="text-indigo-600" />
          <span>All papers strictly require Student ID card check at entrance</span>
        </div>
      </div>

      {/* Exam Cards Grid */}
      {loading ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center text-slate-500 text-sm font-semibold">
          Loading scheduled examinations...
        </div>
      ) : filteredExams.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-2">
          <FileText size={28} className="mx-auto text-slate-400" />
          <h3 className="text-lg font-black text-slate-900">No {selectedType} Examinations Scheduled</h3>
          <p className="text-sm text-slate-500">There are currently no {selectedType.toLowerCase()} exam records in the database.</p>
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredExams.map((exam) => (
          <div
            key={exam.id}
            onClick={() => setSelectedExam(exam)}
            className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-black text-sm border border-indigo-100 group-hover:scale-105 transition-transform">
                    {exam.courseCode.split("-")[0]}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                      {exam.courseCode} • {exam.examType}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {exam.courseTitle}
                    </h3>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {exam.status}
                </span>
              </div>

              {/* Time & Room Details */}
              <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100 space-y-2 mb-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center gap-1.5 font-medium">
                    <Calendar size={13} className="text-slate-400" /> Date
                  </span>
                  <span className="font-bold text-slate-800">{exam.date}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center gap-1.5 font-medium">
                    <Clock size={13} className="text-slate-400" /> Time Slot
                  </span>
                  <span className="font-bold text-indigo-600">{exam.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center gap-1.5 font-medium">
                    <MapPin size={13} className="text-slate-400" /> Hall & Seat
                  </span>
                  <span className="font-bold text-slate-800">{exam.room} • {exam.seatNumber}</span>
                </div>
              </div>

              {/* Allowed Materials */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mr-1">Materials:</span>
                {exam.materials.map((m, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-semibold">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">
                Chief Proctor: <strong className="text-slate-700">{exam.proctor}</strong>
              </span>

              <span className="font-bold text-indigo-600 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                Paper Details <ChevronRight size={14} />
              </span>
            </div>
          </div>
        ))}
      </div>
      )}

      {/* Examination Conduct Guidelines */}
      <div className="bg-amber-50/70 p-6 sm:p-7 rounded-3xl border border-amber-200/80 flex flex-col sm:flex-row items-start gap-4">
        <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center shrink-0 font-bold">
          <AlertCircle size={24} />
        </div>
        <div className="space-y-1 text-xs text-amber-900 leading-relaxed">
          <h4 className="font-bold text-sm text-amber-950">High School Examination Rules & Conduct</h4>
          <p>
            1. Students must arrive at their designated examination hall <strong>at least 15 minutes prior</strong> to the scheduled time slot.
          </p>
          <p>
            2. Valid Student ID cards must be placed visibly on the upper-right corner of each desk.
          </p>
          <p>
            3. Mobile phones, smartwatches, and unauthorized notes are strictly prohibited inside the testing hall.
          </p>
        </div>
      </div>

      {/* Official Digital Exam Hall Slip Modal */}
      {isHallSlipOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h3 className="text-xl font-black text-slate-900">Official Exam Admission Slip</h3>
                <p className="text-xs text-slate-500">Ministry of Education Standard • Academic Year 2018 E.C.</p>
              </div>
              <button
                onClick={() => setIsHallSlipOpen(false)}
                className="p-2 hover:bg-slate-200/60 rounded-xl transition-all"
              >
                <X size={18} className="text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              {/* Slip Card */}
              <div className="p-5 rounded-2xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-50/30 to-white space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-indigo-100">
                  <div>
                    <h4 className="font-black text-slate-900 text-base">{studentName}</h4>
                    <p className="text-xs text-slate-500">Student ID: <strong className="text-indigo-700">{studentId}</strong></p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200">
                    Admission Cleared
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block font-semibold">Grade & Section</span>
                    <strong className="text-slate-800 text-sm">Grade {gradeLevel} ({section})</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">Track</span>
                    <strong className="text-slate-800 text-sm">General High School</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">Term Clearance</span>
                    <strong className="text-emerald-700">100% Fees Paid</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">Testing Session</span>
                    <strong className="text-slate-800">Semester II Midterm</strong>
                  </div>
                </div>

                <div className="border-t border-indigo-100 pt-3">
                  <p className="text-[10px] font-bold uppercase text-slate-400 mb-2">Allocated Testing Rooms</p>
                  <div className="space-y-1 text-xs">
                    <p className="text-slate-700">• <strong>Science Lab 2</strong> — Physics (Desk #18)</p>
                    <p className="text-slate-700">• <strong>Main Assembly Hall</strong> — Mathematics (Desk #42)</p>
                    <p className="text-slate-700">• <strong>Chemistry Lab 1</strong> — Chemistry (Desk #12)</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Registrar Seal: Signed & Sealed</span>
                <span className="font-mono">Security Hash: #MOE-98421</span>
              </div>
            </div>

            <div className="p-5 border-t border-slate-100 flex items-center justify-between bg-slate-50/40">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-white transition-all shadow-sm"
              >
                <Printer size={14} />
                <span>Print Hall Slip</span>
              </button>

              <button
                onClick={() => setIsHallSlipOpen(false)}
                className="px-6 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Individual Exam Paper Details Modal */}
      {selectedExam && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight">{selectedExam.courseTitle}</h3>
                <p className="text-xs text-slate-500">{selectedExam.courseCode} • {selectedExam.examType} Examination</p>
              </div>
              <button
                onClick={() => setSelectedExam(null)}
                className="p-2 hover:bg-slate-200/60 rounded-xl transition-all"
              >
                <X size={18} className="text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3.5 rounded-2xl">
                  <span className="text-slate-400 block font-bold uppercase text-[10px]">Testing Date</span>
                  <span className="text-slate-800 font-bold text-sm mt-0.5 block">{selectedExam.date}</span>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-2xl">
                  <span className="text-slate-400 block font-bold uppercase text-[10px]">Time Slot</span>
                  <span className="text-indigo-600 font-bold text-sm mt-0.5 block">{selectedExam.time}</span>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-2xl">
                  <span className="text-slate-400 block font-bold uppercase text-[10px]">Assigned Hall</span>
                  <span className="text-slate-800 font-bold text-sm mt-0.5 block">{selectedExam.room}</span>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-2xl">
                  <span className="text-slate-400 block font-bold uppercase text-[10px]">Assigned Desk</span>
                  <span className="text-slate-800 font-bold text-sm mt-0.5 block">{selectedExam.seatNumber}</span>
                </div>
              </div>

              <div>
                <span className="text-slate-400 block font-bold uppercase text-[10px] mb-1.5">Permitted Items & Instruments</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedExam.materials.map((m, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-bold border border-indigo-200">
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200 text-amber-900">
                <p className="font-bold mb-0.5">Invigilator Note:</p>
                <p>Ensure your mobile phone is deposited in the student locker prior to entering {selectedExam.room}.</p>
              </div>
            </div>

            <div className="p-5 border-t border-slate-100 flex items-center justify-between bg-slate-50/40">
              <button
                onClick={() => {
                  setSelectedExam(null);
                  navigate("/dashboard/student/courses");
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 cursor-pointer"
              >
                <ChevronRight size={14} />
                <span>Review Course Syllabus</span>
              </button>

              <button
                onClick={() => setSelectedExam(null)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all cursor-pointer"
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
