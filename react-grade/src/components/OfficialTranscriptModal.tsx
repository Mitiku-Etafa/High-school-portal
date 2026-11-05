import React, { useState } from "react";
import {
  Printer,
  X,
  Award,
  CheckCircle2,
  Calendar,
  Building,
  GraduationCap,
  ShieldCheck,
  User,
  Download
} from "lucide-react";

export interface TranscriptStudent {
  id: string;
  name: string;
  amharicName?: string;
  studentId: string;
  gradeLevel: number;
  section: string;
  stream: "Natural Science" | "Social Science";
  academicYear: string;
  birthDate: string;
  conduct: string;
  rank: number;
  totalStudents: number;
  attendanceDays: number;
  totalDays: number;
  courses: {
    code: string;
    name: string;
    amharicName: string;
    periodsPerWeek: number;
    sem1: number;
    sem2: number;
    finalScore: number;
    letterGrade: string;
    points: number;
  }[];
}

const SAMPLE_STUDENTS: TranscriptStudent[] = [
  {
    id: "stu-1",
    name: "Abebe Mekonnen Haile",
    amharicName: "አበበ መኮንን ኃይሌ",
    studentId: "ET-2024-STU-8842",
    gradeLevel: 12,
    section: "12A",
    stream: "Natural Science",
    academicYear: "2026/27 (2019 E.C.)",
    birthDate: "14/08/2008",
    conduct: "A (Exemplary)",
    rank: 2,
    totalStudents: 42,
    attendanceDays: 178,
    totalDays: 180,
    courses: [
      { code: "MATH12", name: "Mathematics (Natural)", amharicName: "ሂሳብ", periodsPerWeek: 6, sem1: 94, sem2: 96, finalScore: 95, letterGrade: "A+", points: 4.0 },
      { code: "PHYS12", name: "Physics", amharicName: "ፊዚክስ", periodsPerWeek: 5, sem1: 88, sem2: 92, finalScore: 90, letterGrade: "A", points: 4.0 },
      { code: "CHEM12", name: "Chemistry", amharicName: "ኬሚስትሪ", periodsPerWeek: 5, sem1: 91, sem2: 93, finalScore: 92, letterGrade: "A", points: 4.0 },
      { code: "BIOL12", name: "Biology", amharicName: "ስነ-ህይወት", periodsPerWeek: 5, sem1: 89, sem2: 91, finalScore: 90, letterGrade: "A", points: 4.0 },
      { code: "ENGL12", name: "English Language", amharicName: "እንግሊዝኛ", periodsPerWeek: 5, sem1: 86, sem2: 90, finalScore: 88, letterGrade: "A", points: 4.0 },
      { code: "AMH12", name: "Amharic Literature", amharicName: "አማርኛ", periodsPerWeek: 4, sem1: 85, sem2: 87, finalScore: 86, letterGrade: "A", points: 4.0 },
      { code: "ICT12", name: "Information Technology", amharicName: "መረጃ ቴክኖሎጂ", periodsPerWeek: 3, sem1: 96, sem2: 98, finalScore: 97, letterGrade: "A+", points: 4.0 },
      { code: "CIV12", name: "Civic & Ethical Studies", amharicName: "ስነ-ዜጋ", periodsPerWeek: 3, sem1: 92, sem2: 94, finalScore: 93, letterGrade: "A", points: 4.0 },
      { code: "HPE12", name: "Health & Physical Education", amharicName: "የአካል ማጎልመሻ", periodsPerWeek: 2, sem1: 95, sem2: 95, finalScore: 95, letterGrade: "A+", points: 4.0 },
    ]
  },
  {
    id: "stu-2",
    name: "Helen Tesfaye Bekele",
    amharicName: "ሄለን ተስፋዬ በቀለ",
    studentId: "ET-2024-STU-8843",
    gradeLevel: 11,
    section: "11B",
    stream: "Social Science",
    academicYear: "2026/27 (2019 E.C.)",
    birthDate: "22/11/2009",
    conduct: "A (Exemplary)",
    rank: 1,
    totalStudents: 40,
    attendanceDays: 180,
    totalDays: 180,
    courses: [
      { code: "HIST11", name: "General History", amharicName: "ታሪክ", periodsPerWeek: 5, sem1: 95, sem2: 97, finalScore: 96, letterGrade: "A+", points: 4.0 },
      { code: "GEOG11", name: "Geography", amharicName: "ጆግራፊ", periodsPerWeek: 5, sem1: 92, sem2: 94, finalScore: 93, letterGrade: "A", points: 4.0 },
      { code: "ECON11", name: "Economics", amharicName: "ኢኮኖሚክስ", periodsPerWeek: 5, sem1: 90, sem2: 92, finalScore: 91, letterGrade: "A", points: 4.0 },
      { code: "MATH11", name: "General Mathematics", amharicName: "ሂሳብ", periodsPerWeek: 5, sem1: 88, sem2: 90, finalScore: 89, letterGrade: "A", points: 4.0 },
      { code: "ENGL11", name: "English Language", amharicName: "እንግሊዝኛ", periodsPerWeek: 5, sem1: 91, sem2: 93, finalScore: 92, letterGrade: "A", points: 4.0 },
      { code: "AMH11", name: "Amharic Literature", amharicName: "አማርኛ", periodsPerWeek: 4, sem1: 89, sem2: 91, finalScore: 90, letterGrade: "A", points: 4.0 },
      { code: "CIV11", name: "Civic & Ethical Studies", amharicName: "ስነ-ዜጋ", periodsPerWeek: 3, sem1: 94, sem2: 96, finalScore: 95, letterGrade: "A+", points: 4.0 },
    ]
  }
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
  defaultStudentId?: string;
}

export default function OfficialTranscriptModal({ isOpen, onClose, defaultStudentId }: Props) {
  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    defaultStudentId || SAMPLE_STUDENTS[0].id
  );

  if (!isOpen) return null;

  const currentStudent = SAMPLE_STUDENTS.find(s => s.id === selectedStudentId) || SAMPLE_STUDENTS[0];

  const totalPeriods = currentStudent.courses.reduce((acc, c) => acc + c.periodsPerWeek, 0);
  const totalWeightedScores = currentStudent.courses.reduce((acc, c) => acc + (c.finalScore * c.periodsPerWeek), 0);
  const averagePercentage = (totalWeightedScores / totalPeriods).toFixed(1);
  const totalPoints = currentStudent.courses.reduce((acc, c) => acc + (c.points * c.periodsPerWeek), 0);
  const calculatedGPA = (totalPoints / totalPeriods).toFixed(2);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-start justify-center p-2 sm:p-4 md:p-6 print:p-0 print:bg-white print:static">
      <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-200 overflow-hidden my-4 print:my-0 print:border-none print:shadow-none print:w-full">
        {/* Modal Toolbar (Hidden on Print) */}
        <div className="p-4 sm:p-5 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <Award size={20} />
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight text-white">
                Official Ministry of Education (MOE) Transcript
              </h3>
              <p className="text-xs text-slate-400">
                Print-ready official academic transcript & Ethiopian national record
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700">
              <User size={14} className="text-slate-400" />
              <select
                aria-label="Select student for transcript"
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="bg-transparent text-xs text-white font-bold focus:outline-none cursor-pointer"
              >
                {SAMPLE_STUDENTS.map(s => (
                  <option key={s.id} value={s.id} className="bg-slate-900 text-white">
                    {s.name} (Grade {s.gradeLevel})
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
            >
              <Printer size={15} />
              <span>Print / Save as PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close transcript viewer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* PRINTABLE DOCUMENT BODY */}
        <div className="p-6 sm:p-10 text-slate-900 font-serif space-y-6 print:p-6" id="printable-transcript">
          {/* 1. OFFICIAL MOE ETHIOPIA HEADER */}
          <div className="text-center border-b-2 border-slate-900 pb-5 space-y-1 relative">
            <div className="flex items-center justify-between pb-2">
              <div className="w-16 h-16 rounded-full border-2 border-slate-900 flex flex-col items-center justify-center p-1 font-sans text-[8px] font-black uppercase text-center leading-tight">
                <span className="text-emerald-700">FDRE</span>
                <span className="text-[7px]">MOE</span>
                <span>ኢ.ፌ.ዴ.ሪ</span>
              </div>

              <div className="flex-1 px-4">
                <p className="text-xs sm:text-sm font-black tracking-widest uppercase font-sans text-slate-600">
                  Federal Democratic Republic of Ethiopia • Ministry of Education
                </p>
                <p className="text-xs font-bold text-slate-500 font-sans">
                  የኢትዮጵያ ፌዴራላዊ ዴሞክራሲያዊ ሪፐብሊክ የትምህርት ሚኒስቴር
                </p>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight mt-1 font-serif">
                  ADDIS ABABA MODEL COMPREHENSIVE SECONDARY SCHOOL
                </h1>
                <p className="text-xs text-slate-600 font-sans">
                  School Code: <span className="font-mono font-bold">ET-AA-0142</span> • Sub-City: Bole • Woreda: 03 • Addis Ababa, Ethiopia
                </p>
              </div>

              <div className="w-16 h-16 rounded-full border-2 border-slate-900 flex flex-col items-center justify-center p-1 font-sans text-[8px] font-black uppercase text-center leading-tight">
                <span className="text-blue-700">HIGH</span>
                <span className="text-[7px]">SCHOOL</span>
                <span>ተማሪ</span>
              </div>
            </div>

            <div className="inline-block px-6 py-1 bg-slate-900 text-white rounded-full text-xs font-sans font-black uppercase tracking-wider mt-2">
              Official Student Academic Record & Transcript (ኦፊሴላዊ የትምህርት ውጤት ማረጋገጫ)
            </div>
          </div>

          {/* 2. STUDENT BIO & ENROLLMENT PARTICULARS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-300 font-sans text-xs">
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Student Full Name</p>
              <p className="font-black text-slate-900 text-sm mt-0.5">{currentStudent.name}</p>
              <p className="text-[11px] text-slate-600 font-bold">{currentStudent.amharicName}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">National Student ID</p>
              <p className="font-mono font-black text-slate-900 text-sm mt-0.5">{currentStudent.studentId}</p>
              <p className="text-[10px] text-slate-500">DoB: {currentStudent.birthDate}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Grade & Section</p>
              <p className="font-black text-slate-900 text-sm mt-0.5">
                Grade {currentStudent.gradeLevel} • Section {currentStudent.section}
              </p>
              <p className="text-[11px] text-indigo-700 font-bold">{currentStudent.stream}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-500">Academic Year / Term</p>
              <p className="font-black text-slate-900 text-sm mt-0.5">{currentStudent.academicYear}</p>
              <p className="text-[10px] text-emerald-700 font-bold">Standard Curriculum Verified</p>
            </div>
          </div>

          {/* 3. COURSES PERFORMANCE MATRIX */}
          <div>
            <table className="w-full text-xs font-sans border-collapse border border-slate-300">
              <thead>
                <tr className="bg-slate-100 text-slate-800 font-bold uppercase text-[10px] tracking-wider border-b border-slate-300">
                  <th className="py-2 px-3 text-left border-r border-slate-300">Code</th>
                  <th className="py-2 px-3 text-left border-r border-slate-300">Course / Subject Title (የኮርስ ርዕስ)</th>
                  <th className="py-2 px-2 text-center border-r border-slate-300">P/W</th>
                  <th className="py-2 px-2 text-center border-r border-slate-300">Sem I (100)</th>
                  <th className="py-2 px-2 text-center border-r border-slate-300">Sem II (100)</th>
                  <th className="py-2 px-2 text-center border-r border-slate-300 bg-slate-200">Average (%)</th>
                  <th className="py-2 px-2 text-center border-r border-slate-300">Grade</th>
                  <th className="py-2 px-2 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {currentStudent.courses.map((c, i) => (
                  <tr key={c.code} className={i % 2 === 0 ? "bg-white" : "bg-slate-50/60"}>
                    <td className="py-2 px-3 font-mono font-bold text-slate-700 border-r border-slate-200">{c.code}</td>
                    <td className="py-2 px-3 border-r border-slate-200">
                      <span className="font-bold text-slate-900">{c.name}</span>
                      <span className="text-[10px] text-slate-500 ml-1.5 font-normal">({c.amharicName})</span>
                    </td>
                    <td className="py-2 px-2 text-center font-bold text-slate-600 border-r border-slate-200">{c.periodsPerWeek}</td>
                    <td className="py-2 px-2 text-center font-medium text-slate-800 border-r border-slate-200">{c.sem1}</td>
                    <td className="py-2 px-2 text-center font-medium text-slate-800 border-r border-slate-200">{c.sem2}</td>
                    <td className="py-2 px-2 text-center font-black text-slate-900 border-r border-slate-200 bg-slate-100/50">{c.finalScore}%</td>
                    <td className="py-2 px-2 text-center font-black text-blue-700 border-r border-slate-200">{c.letterGrade}</td>
                    <td className="py-2 px-2 text-center font-bold text-emerald-700 text-[11px]">Pass</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-100 font-bold text-slate-900 border-t-2 border-slate-300 text-xs">
                  <td colSpan={2} className="py-2.5 px-3 text-right uppercase tracking-wider border-r border-slate-300">
                    Total Load / Weighted Cumulative:
                  </td>
                  <td className="py-2.5 px-2 text-center font-black border-r border-slate-300">{totalPeriods} P/W</td>
                  <td colSpan={2} className="border-r border-slate-300"></td>
                  <td className="py-2.5 px-2 text-center font-black text-sm bg-slate-200 border-r border-slate-300">{averagePercentage}%</td>
                  <td className="py-2.5 px-2 text-center font-black text-sm text-indigo-700 border-r border-slate-300">
                    GPA {calculatedGPA}
                  </td>
                  <td className="py-2.5 px-2 text-center font-bold text-emerald-700 text-[11px]">Qualified</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* 4. SUMMARY STANDINGS, ATTENDANCE & CONDUCT */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-sans text-xs">
            <div className="p-3.5 rounded-xl border border-slate-300 bg-slate-50 space-y-1">
              <p className="font-bold uppercase text-[10px] text-slate-500">Academic Standing</p>
              <div className="flex justify-between items-baseline pt-1">
                <span className="text-slate-600">Weighted Average:</span>
                <span className="font-black text-slate-900 text-sm">{averagePercentage}%</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-slate-600">Calculated GPA:</span>
                <span className="font-black text-indigo-700 text-sm">{calculatedGPA} / 4.00</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-slate-600">Section Rank:</span>
                <span className="font-black text-slate-900">Rank {currentStudent.rank} of {currentStudent.totalStudents}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-300 bg-slate-50 space-y-1">
              <p className="font-bold uppercase text-[10px] text-slate-500">Attendance & Conduct Record</p>
              <div className="flex justify-between items-baseline pt-1">
                <span className="text-slate-600">Days Present:</span>
                <span className="font-bold text-slate-900">{currentStudent.attendanceDays} of {currentStudent.totalDays} Days</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-slate-600">Attendance Rate:</span>
                <span className="font-bold text-emerald-700">
                  {((currentStudent.attendanceDays / currentStudent.totalDays) * 100).toFixed(1)}% (Excellent)
                </span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-slate-600">Student Conduct:</span>
                <span className="font-black text-slate-900">{currentStudent.conduct}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-300 bg-emerald-50/70 border-emerald-300 space-y-1">
              <p className="font-bold uppercase text-[10px] text-emerald-800">Official Promotion Decision</p>
              <p className="font-black text-emerald-950 text-sm mt-1">
                {currentStudent.gradeLevel === 12
                  ? "ELIGIBLE FOR NATIONAL HIGHER EDUCATION ENTRANCE EXAMINATION (EHEEE)"
                  : `PROMOTED TO GRADE ${currentStudent.gradeLevel + 1}`}
              </p>
              <p className="text-[10px] text-emerald-800 leading-tight">
                All academic prerequisite requirements of the Ethiopian Ministry of Education curriculum met.
              </p>
            </div>
          </div>

          {/* 5. ETHIOPIAN MOE GRADING KEY */}
          <div className="text-[10px] font-sans text-slate-500 border border-slate-200 p-2.5 rounded-xl flex items-center justify-between flex-wrap gap-2">
            <span className="font-bold uppercase text-slate-700">MOE Grading Standard:</span>
            <span>A+ (90-100% • 4.0)</span>
            <span>A (85-89% • 4.0)</span>
            <span>B (75-84% • 3.0)</span>
            <span>C (60-74% • 2.0)</span>
            <span>D (50-59% • 1.0)</span>
            <span>F (&lt;50% • 0.0)</span>
          </div>

          {/* 6. SIGNATURES & OFFICIAL SCHOOL SEAL */}
          <div className="pt-6 border-t-2 border-slate-900 font-sans grid grid-cols-3 gap-6 text-center text-xs">
            <div className="space-y-12">
              <div className="h-10 border-b border-slate-400"></div>
              <div>
                <p className="font-bold text-slate-900">Homeroom Advisor</p>
                <p className="text-[10px] text-slate-500">የክፍል ኃላፊ መምህር</p>
              </div>
            </div>

            <div className="space-y-2 flex flex-col items-center">
              <div className="w-20 h-20 rounded-full border-4 border-dashed border-emerald-700 text-emerald-800 flex flex-col items-center justify-center p-1 text-[8px] font-black uppercase text-center rotate-[-12deg] shadow-xs">
                <span>OFFICIAL SEAL</span>
                <span className="text-[7px]">MOE APPROVED</span>
                <span>2026/27</span>
              </div>
              <p className="text-[10px] text-slate-400">Affix Official School Stamp Here</p>
            </div>

            <div className="space-y-12">
              <div className="h-10 border-b border-slate-400"></div>
              <div>
                <p className="font-bold text-slate-900">Principal / Head of School</p>
                <p className="text-[10px] text-slate-500">የትምህርት ቤቱ ርዕሰ መምህር</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

