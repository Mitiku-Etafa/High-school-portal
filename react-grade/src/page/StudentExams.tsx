import React, { useState } from "react";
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

const examsDatabase: ExamPaper[] = [
  {
    id: "ex-1",
    courseCode: "PHY-10",
    courseTitle: "Physics (Mechanics & Energy)",
    examType: "Midterm",
    date: "Wednesday, Oct 29, 2026",
    time: "09:00 AM – 11:00 AM",
    room: "Science Lab 2",
    seatNumber: "Desk #18",
    proctor: "Mr. Davis",
    materials: ["Scientific Calculator", "Blue Pen", "Ruler"],
    status: "Upcoming"
  },
  {
    id: "ex-2",
    courseCode: "MATH-10",
    courseTitle: "Mathematics (Algebra & Coordinate Geometry)",
    examType: "Midterm",
    date: "Friday, Oct 31, 2026",
    time: "09:00 AM – 11:30 AM",
    room: "Main Assembly Hall",
    seatNumber: "Desk #42",
    proctor: "Mr. Johnson",
    materials: ["Geometry Math Set", "Calculator (Non-programmable)", "Graph Paper"],
    status: "Upcoming"
  },
  {
    id: "ex-3",
    courseCode: "CHEM-10",
    courseTitle: "Chemistry (Stoichiometry & Bonding)",
    examType: "Midterm",
    date: "Monday, Nov 3, 2026",
    time: "09:00 AM – 11:00 AM",
    room: "Chemistry Lab 1",
    seatNumber: "Desk #12",
    proctor: "Ms. Brown",
    materials: ["Periodic Table (Provided)", "Blue Pen"],
    status: "Upcoming"
  },
  {
    id: "ex-4",
    courseCode: "ENG-10",
    courseTitle: "English Literature & Reading Comprehension",
    examType: "Midterm",
    date: "Wednesday, Nov 5, 2026",
    time: "02:00 PM – 04:00 PM",
    room: "Classroom 10A",
    seatNumber: "Desk #07",
    proctor: "Ms. Williams",
    materials: ["Blue / Black Ink Pen"],
    status: "Upcoming"
  },
  {
    id: "ex-5",
    courseCode: "BIO-10",
    courseTitle: "Biology (Genetics & Cell Physiology)",
    examType: "Midterm",
    date: "Friday, Nov 7, 2026",
    time: "09:00 AM – 11:00 AM",
    room: "Biology Lab 3",
    seatNumber: "Desk #21",
    proctor: "Mr. Wilson",
    materials: ["Pencil & Eraser for Diagrams", "Blue Pen"],
    status: "Upcoming"
  },
  {
    id: "ex-6",
    courseCode: "HIST-10",
    courseTitle: "History (Ethiopian & African Studies)",
    examType: "Midterm",
    date: "Monday, Nov 10, 2026",
    time: "09:00 AM – 11:00 AM",
    room: "Classroom 10B",
    seatNumber: "Desk #15",
    proctor: "Ms. Taylor",
    materials: ["Pen only"],
    status: "Upcoming"
  }
];

export default function StudentExams() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [selectedType, setSelectedType] = useState<"Midterm" | "Final">("Midterm");
  const [isHallSlipOpen, setIsHallSlipOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState<ExamPaper | null>(null);

  const filteredExams = examsDatabase.filter(e => e.examType === selectedType);

  const studentName = user?.displayName || profile?.displayName || "Jane Doe";
  const studentId = profile?.studentId || "STU-2024-001";
  const gradeLevel = profile?.gradeLevel || 10;
  const section = profile?.section || "10A";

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
            Midterm Examinations ({examsDatabase.filter(e => e.examType === "Midterm").length})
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
            Final Semester Examinations
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Clock size={14} className="text-indigo-600" />
          <span>All papers strictly require Student ID card check at entrance</span>
        </div>
      </div>

      {/* Exam Cards Grid */}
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

        {filteredExams.length === 0 && (
          <div className="col-span-full py-16 bg-white rounded-3xl border border-slate-200 text-center">
            <FileText size={44} className="mx-auto text-slate-300 mb-3" />
            <p className="text-base font-bold text-slate-700">Final examination schedule is not yet published.</p>
            <p className="text-xs text-slate-400 mt-1">Check back during the 15th academic week for final hall rosters.</p>
          </div>
        )}
      </div>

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
