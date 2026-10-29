import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BookOpen,
  ChevronRight,
  Activity,
  ArrowLeft,
  Clock,
  User,
  Award,
  Layers,
  Search,
  Sparkles,
  Download,
  CheckCircle2,
  X,
  FileText
} from "lucide-react";
import { cn } from "../lib/utils";

interface SubjectDetail {
  id: string;
  code: string;
  title: string;
  grade: number;
  track: "General" | "Natural Science" | "Social Science";
  teacher: string;
  teacherEmail: string;
  periodsPerWeek: number;
  creditHours: number;
  progress: number;
  color: "indigo" | "emerald" | "amber" | "blue" | "violet" | "rose";
  units: { number: number; title: string; status: "Completed" | "Current" | "Upcoming" }[];
  description: string;
}

const subjectsDatabase: SubjectDetail[] = [
  // Grade 10 Subjects
  {
    id: "g10-math",
    code: "MATH-10",
    title: "Mathematics (Algebra & Coordinate Geometry)",
    grade: 10,
    track: "General",
    teacher: "Mr. Johnson",
    teacherEmail: "johnson@school.edu",
    periodsPerWeek: 5,
    creditHours: 4,
    progress: 88,
    color: "indigo",
    units: [
      { number: 1, title: "Relations and Functions", status: "Completed" },
      { number: 2, title: "Polynomial Functions", status: "Completed" },
      { number: 3, title: "Exponential and Logarithmic Functions", status: "Current" },
      { number: 4, title: "Trigonometric Functions", status: "Upcoming" },
      { number: 5, title: "Plane Geometry & Circles", status: "Upcoming" },
    ],
    description: "Covers algebraic foundations, logarithmic principles, trigonometric angles, coordinate geometry, and standard Ethiopian MOE Grade 10 curricula."
  },
  {
    id: "g10-eng",
    code: "ENG-10",
    title: "English Language & Communication",
    grade: 10,
    track: "General",
    teacher: "Ms. Williams",
    teacherEmail: "williams@school.edu",
    periodsPerWeek: 4,
    creditHours: 3,
    progress: 78,
    color: "emerald",
    units: [
      { number: 1, title: "Cultural Heritage & Traditions", status: "Completed" },
      { number: 2, title: "Environmental Conservation", status: "Completed" },
      { number: 3, title: "Science & Technology Innovations", status: "Current" },
      { number: 4, title: "Formal Letter & Report Writing", status: "Upcoming" },
    ],
    description: "Focuses on comprehension, argumentative and expository essays, grammar mechanics, and active academic presentations."
  },
  {
    id: "g10-phy",
    code: "PHY-10",
    title: "General Physics & Mechanics",
    grade: 10,
    track: "General",
    teacher: "Mr. Davis",
    teacherEmail: "davis@school.edu",
    periodsPerWeek: 4,
    creditHours: 4,
    progress: 86,
    color: "blue",
    units: [
      { number: 1, title: "Motion in Two Dimensions", status: "Completed" },
      { number: 2, title: "Newton's Laws & Dynamics", status: "Completed" },
      { number: 3, title: "Work, Energy & Power", status: "Current" },
      { number: 4, title: "Simple Machines & Mechanical Advantage", status: "Upcoming" },
      { number: 5, title: "Introduction to Electromagnetism", status: "Upcoming" },
    ],
    description: "Laboratory-based investigation of Newtonian mechanics, energy conservation laws, wave phenomena, and electrical circuits."
  },
  {
    id: "g10-chem",
    code: "CHEM-10",
    title: "General Chemistry",
    grade: 10,
    track: "General",
    teacher: "Ms. Brown",
    teacherEmail: "brown@school.edu",
    periodsPerWeek: 4,
    creditHours: 4,
    progress: 82,
    color: "amber",
    units: [
      { number: 1, title: "Chemical Reactions & Stoichiometry", status: "Completed" },
      { number: 2, title: "Atomic Structure & Periodic Trends", status: "Completed" },
      { number: 3, title: "Chemical Bonding & Molecular Shapes", status: "Current" },
      { number: 4, title: "Acids, Bases & Salts Equilibrium", status: "Upcoming" },
    ],
    description: "Principles of chemical stoichiometry, reaction dynamics, aqueous solutions, and foundational laboratory titration protocols."
  },
  {
    id: "g10-bio",
    code: "BIO-10",
    title: "General Biology & Ecology",
    grade: 10,
    track: "General",
    teacher: "Mr. Wilson",
    teacherEmail: "wilson@school.edu",
    periodsPerWeek: 3,
    creditHours: 3,
    progress: 94,
    color: "emerald",
    units: [
      { number: 1, title: "Biotechnology & Food Production", status: "Completed" },
      { number: 2, title: "Human Heredity & Genetics", status: "Completed" },
      { number: 3, title: "Human Nervous & Endocrine Systems", status: "Current" },
      { number: 4, title: "Conservation of Ecosystems", status: "Upcoming" },
    ],
    description: "Explores cellular metabolism, Mendelian genetics, human organ physiology, and biodiversity conservation in Ethiopia."
  },
  {
    id: "g10-hist",
    code: "HIST-10",
    title: "Ethiopian & African History",
    grade: 10,
    track: "General",
    teacher: "Ms. Taylor",
    teacherEmail: "taylor@school.edu",
    periodsPerWeek: 3,
    creditHours: 3,
    progress: 84,
    color: "rose",
    units: [
      { number: 1, title: "Peoples & States of Ethiopia (16th–19th c.)", status: "Completed" },
      { number: 2, title: "The Modern Ethiopian Empire & State Formation", status: "Completed" },
      { number: 3, title: "Colonialism and Resistance in Africa", status: "Current" },
      { number: 4, title: "Ethiopia in the Global World Wars", status: "Upcoming" },
    ],
    description: "Detailed historical documentation of statecraft, pan-African anti-colonial struggles, and 20th-century geopolitical transformations."
  },
  {
    id: "g10-geo",
    code: "GEO-10",
    title: "Geography of Ethiopia & The Horn",
    grade: 10,
    track: "General",
    teacher: "Mr. Anderson",
    teacherEmail: "anderson@school.edu",
    periodsPerWeek: 3,
    creditHours: 3,
    progress: 87,
    color: "violet",
    units: [
      { number: 1, title: "Map Reading & GIS Fundamentals", status: "Completed" },
      { number: 2, title: "Geological History & Topography of Ethiopia", status: "Completed" },
      { number: 3, title: "Climate Zones & Drainage Basins", status: "Current" },
      { number: 4, title: "Population Dynamics & Urbanization", status: "Upcoming" },
    ],
    description: "Physical and human geography of Ethiopia, topography, climatic patterns, natural resources, and agricultural spatial analysis."
  },
  {
    id: "g10-civ",
    code: "CIV-10",
    title: "Citizenship & Ethics Education",
    grade: 10,
    track: "General",
    teacher: "Ms. Thomas",
    teacherEmail: "thomas@school.edu",
    periodsPerWeek: 2,
    creditHours: 2,
    progress: 92,
    color: "indigo",
    units: [
      { number: 1, title: "Democratic Governance & Rule of Law", status: "Completed" },
      { number: 2, title: "Constitutional Rights & Civic Duties", status: "Completed" },
      { number: 3, title: "Conflict Resolution & Peace Building", status: "Current" },
      { number: 4, title: "Global Citizenship & Ethical Living", status: "Upcoming" },
    ],
    description: "Constitutional awareness, civic responsibility, ethical leadership, tolerance, and institutional transparency."
  }
];

export default function StudentCourses() {
  const navigate = useNavigate();
  const [selectedSubject, setSelectedSubject] = useState<SubjectDetail | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeGradeFilter, setActiveGradeFilter] = useState<number>(10);

  const filteredSubjects = subjectsDatabase.filter((sub) => {
    const matchesSearch = sub.title.toLowerCase().includes(searchQuery.toLowerCase()) || sub.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGrade = sub.grade === activeGradeFilter;
    return matchesSearch && matchesGrade;
  });

  const totalPeriods = filteredSubjects.reduce((sum, s) => sum + s.periodsPerWeek, 0);
  const averageProgress = Math.round(filteredSubjects.reduce((sum, s) => sum + s.progress, 0) / (filteredSubjects.length || 1));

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
              My Subjects & Syllabi
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200">
              Grade 10 • Active
            </span>
          </div>
          <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">
            Official Ministry Curriculum, unit progress tracking, and lecture notes
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => navigate("/dashboard/schedule")}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2"
          >
            <Clock size={15} />
            <span>View Timetable</span>
          </button>
          <button
            onClick={() => navigate("/dashboard/library")}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-indigo-500/20 transition-all flex items-center gap-2"
          >
            <BookOpen size={15} />
            <span>Digital Textbooks</span>
          </button>
        </div>
      </div>

      {/* Curriculum Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black">
            <BookOpen size={22} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Core Subjects</p>
            <h4 className="text-2xl font-black text-slate-900">{filteredSubjects.length} Registered</h4>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black">
            <Clock size={22} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Weekly Load</p>
            <h4 className="text-2xl font-black text-slate-900">{totalPeriods} Periods / Wk</h4>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black">
            <Activity size={22} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Term Syllabus Covered</p>
            <h4 className="text-2xl font-black text-indigo-600">{averageProgress}% Overall</h4>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search subject by title or code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:border-indigo-500 outline-none"
          />
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">Grade:</span>
          {[9, 10, 11, 12].map((g) => (
            <button
              key={g}
              onClick={() => setActiveGradeFilter(g)}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold transition-all",
                activeGradeFilter === g
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
              )}
            >
              Grade {g}
            </button>
          ))}
        </div>
      </div>

      {/* Subject Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredSubjects.map((sub) => (
          <div
            key={sub.id}
            onClick={() => setSelectedSubject(sub)}
            className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-black text-sm border border-indigo-100 group-hover:scale-105 transition-transform">
                    {sub.code.split("-")[0]}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                      {sub.code} • {sub.periodsPerWeek} Periods/Wk
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {sub.title}
                    </h3>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {sub.progress}% Covered
                </span>
              </div>

              <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
                {sub.description}
              </p>

              {/* Progress Bar */}
              <div className="space-y-1.5 mb-4">
                <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                  <span>Syllabus Completion</span>
                  <span className="text-slate-700 font-bold">{sub.progress}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 rounded-full transition-all duration-700"
                    style={{ width: `${sub.progress}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 flex items-center gap-1.5 font-medium">
                <User size={13} className="text-slate-400" />
                Teacher: <strong className="text-slate-800">{sub.teacher}</strong>
              </span>

              <span className="font-bold text-indigo-600 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                View Syllabus <ChevronRight size={14} />
              </span>
            </div>
          </div>
        ))}

        {filteredSubjects.length === 0 && (
          <div className="col-span-full py-16 bg-white rounded-3xl border border-slate-200 text-center">
            <BookOpen size={44} className="mx-auto text-slate-300 mb-3" />
            <p className="text-base font-bold text-slate-700">No subjects found for Grade {activeGradeFilter}.</p>
            <p className="text-xs text-slate-400 mt-1">Switch back to Grade 10 to see your active enrolled classes.</p>
          </div>
        )}
      </div>

      {/* Subject Details & Unit Breakdown Modal */}
      {selectedSubject && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-2xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-black">
                  {selectedSubject.code.split("-")[0]}
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">{selectedSubject.title}</h3>
                  <p className="text-xs text-slate-500">{selectedSubject.code} • Teacher: {selectedSubject.teacher} ({selectedSubject.teacherEmail})</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedSubject(null)}
                className="p-2 hover:bg-slate-200/60 rounded-xl transition-all"
              >
                <X size={18} className="text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-50 p-3.5 rounded-2xl text-center">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Weekly Schedule</p>
                  <p className="text-base font-black text-slate-800 mt-0.5">{selectedSubject.periodsPerWeek} Periods</p>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-2xl text-center">
                  <p className="text-[10px] font-bold uppercase text-slate-400">Credit Load</p>
                  <p className="text-base font-black text-slate-800 mt-0.5">{selectedSubject.creditHours} Credits</p>
                </div>
                <div className="bg-emerald-50 p-3.5 rounded-2xl text-center">
                  <p className="text-[10px] font-bold uppercase text-emerald-600">Completion</p>
                  <p className="text-base font-black text-emerald-700 mt-0.5">{selectedSubject.progress}%</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">Curriculum Overview</h4>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
                  {selectedSubject.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">Unit Breakdown & Progress</h4>
                <div className="space-y-2">
                  {selectedSubject.units.map((unit) => (
                    <div
                      key={unit.number}
                      className="p-3 rounded-xl border border-slate-100 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center font-bold text-[11px] text-slate-600">
                          {unit.number}
                        </span>
                        <span className="font-bold text-slate-800">{unit.title}</span>
                      </div>
                      <span className={cn(
                        "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md",
                        unit.status === "Completed" ? "bg-emerald-100 text-emerald-700" :
                        unit.status === "Current" ? "bg-indigo-100 text-indigo-700 animate-pulse" :
                        "bg-slate-100 text-slate-500"
                      )}>
                        {unit.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-slate-100 flex items-center justify-between bg-slate-50/40">
              <button
                onClick={() => navigate("/dashboard/library")}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700"
              >
                <Download size={14} />
                <span>Open Digital Textbook PDF</span>
              </button>

              <button
                onClick={() => setSelectedSubject(null)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all"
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
