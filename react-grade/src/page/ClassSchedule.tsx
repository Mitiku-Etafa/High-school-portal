import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  Clock,
  BookOpen,
  MapPin,
  ChevronRight,
  User,
  Printer,
  Coffee,
  Utensils,
  ArrowLeft,
  Search,
  School,
  X,
  Mail,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { cn } from "../lib/utils";
import { useAuth } from "../context/AuthContext";

interface SchedulePeriod {
  id: string;
  period: string;
  time: string;
  course: string;
  code: string;
  prof: string;
  room: string;
  color: "indigo" | "emerald" | "amber" | "blue" | "violet" | "rose" | "slate";
  isBreak?: boolean;
  notes?: string;
  type: "lecture" | "lab" | "break" | "activity";
}

const WEEKLY_SCHEDULE: Record<string, { label: string; fullDay: string; periods: SchedulePeriod[] }> = {
  MON: {
    label: "Monday",
    fullDay: "Monday",
    periods: [
      { id: "m1", period: "Period 1", time: "08:00 - 08:45 AM", course: "Mathematics (Algebra)", code: "MATH-10", prof: "Mr. Tesfaye", room: "Room 101", color: "indigo", type: "lecture", notes: "Homework review & Chapter 4 notes" },
      { id: "m2", period: "Period 2", time: "08:45 - 09:30 AM", course: "English Literature", code: "ENG-10", prof: "Ms. Almaz", room: "Room 101", color: "emerald", type: "lecture", notes: "Bring literature anthology textbook" },
      { id: "m3", period: "Period 3", time: "09:30 - 10:15 AM", course: "General Physics", code: "PHY-10", prof: "Mr. Daniel", room: "Lab 1", color: "blue", type: "lecture", notes: "Newton's laws problem set" },
      { id: "mb1", period: "Morning Break", time: "10:15 - 10:30 AM", course: "Recess & Snack", code: "RECESS", prof: "-", room: "Courtyard", color: "slate", isBreak: true, type: "break" },
      { id: "m4", period: "Period 4", time: "10:30 - 11:15 AM", course: "Chemistry", code: "CHEM-10", prof: "Mr. Solomon", room: "Lab 2", color: "amber", type: "lecture", notes: "Periodic table trends" },
      { id: "m5", period: "Period 5", time: "11:15 - 12:00 PM", course: "Cell Biology", code: "BIO-10", prof: "Ms. Birtukan", room: "Room 101", color: "emerald", type: "lecture", notes: "Cell division & mitosis overview" },
      { id: "ml1", period: "Lunch Break", time: "12:00 - 01:00 PM", course: "Lunch & Rest Hour", code: "LUNCH", prof: "-", room: "School Cafeteria", color: "slate", isBreak: true, type: "break" },
      { id: "m6", period: "Period 6", time: "01:00 - 01:45 PM", course: "Civics & Citizenship", code: "CIV-10", prof: "Mrs. Tigist", room: "Room 101", color: "violet", type: "lecture" },
      { id: "m7", period: "Period 7", time: "01:45 - 02:30 PM", course: "Ethiopian & World History", code: "HIST-10", prof: "Ms. Birtukan", room: "Room 101", color: "rose", type: "lecture" },
    ]
  },
  TUE: {
    label: "Tuesday",
    fullDay: "Tuesday",
    periods: [
      { id: "t1", period: "Period 1", time: "08:00 - 08:45 AM", course: "General Physics Lab", code: "PHY-10", prof: "Mr. Daniel", room: "Science Lab 1", color: "blue", type: "lab", notes: "Safety goggles & lab notebook required" },
      { id: "t2", period: "Period 2", time: "08:45 - 09:30 AM", course: "General Physics Lab (Cont.)", code: "PHY-10", prof: "Mr. Daniel", room: "Science Lab 1", color: "blue", type: "lab", notes: "Experiment data recording session" },
      { id: "t3", period: "Period 3", time: "09:30 - 10:15 AM", course: "Mathematics (Trigonometry)", code: "MATH-10", prof: "Mr. Tesfaye", room: "Room 101", color: "indigo", type: "lecture" },
      { id: "tb1", period: "Morning Break", time: "10:15 - 10:30 AM", course: "Morning Break", code: "RECESS", prof: "-", room: "Courtyard", color: "slate", isBreak: true, type: "break" },
      { id: "t4", period: "Period 4", time: "10:30 - 11:15 AM", course: "Geography & Environment", code: "GEO-10", prof: "Mr. Daniel", room: "Room 101", color: "emerald", type: "lecture" },
      { id: "t5", period: "Period 5", time: "11:15 - 12:00 PM", course: "English Grammar & Writing", code: "ENG-10", prof: "Ms. Almaz", room: "Room 101", color: "violet", type: "lecture" },
      { id: "tl1", period: "Lunch Break", time: "12:00 - 01:00 PM", course: "Lunch Hour", code: "LUNCH", prof: "-", room: "Cafeteria", color: "slate", isBreak: true, type: "break" },
      { id: "t6", period: "Period 6", time: "01:00 - 01:45 PM", course: "Physical Education (Sports)", code: "PE-10", prof: "Coach Abebe", room: "Sports Ground", color: "amber", type: "activity", notes: "Wear official PE sportswear" },
      { id: "t7", period: "Period 7", time: "01:45 - 02:30 PM", course: "IT & Computer Studies", code: "IT-10", prof: "Mr. Yonas", room: "Computer Lab B", color: "indigo", type: "lab" },
    ]
  },
  WED: {
    label: "Wednesday",
    fullDay: "Wednesday",
    periods: [
      { id: "w1", period: "Period 1", time: "08:00 - 08:45 AM", course: "Chemistry (Chemical Bonds)", code: "CHEM-10", prof: "Mr. Solomon", room: "Lab 2", color: "amber", type: "lecture", notes: "Continuous quiz on chapter 3" },
      { id: "w2", period: "Period 2", time: "08:45 - 09:30 AM", course: "Mathematics (Coordinate Geometry)", code: "MATH-10", prof: "Mr. Tesfaye", room: "Room 101", color: "indigo", type: "lecture" },
      { id: "w3", period: "Period 3", time: "09:30 - 10:15 AM", course: "English Rhetoric & Speech", code: "ENG-10", prof: "Ms. Almaz", room: "Room 101", color: "emerald", type: "lecture" },
      { id: "wb1", period: "Morning Break", time: "10:15 - 10:30 AM", course: "Recess", code: "RECESS", prof: "-", room: "Courtyard", color: "slate", isBreak: true, type: "break" },
      { id: "w4", period: "Period 4", time: "10:30 - 11:15 AM", course: "Cell Biology & Genetics", code: "BIO-10", prof: "Ms. Birtukan", room: "Bio Lab A", color: "emerald", type: "lab", notes: "Microscope specimen viewing" },
      { id: "w5", period: "Period 5", time: "11:15 - 12:00 PM", course: "World History", code: "HIST-10", prof: "Ms. Birtukan", room: "Room 101", color: "rose", type: "lecture" },
      { id: "wl1", period: "Lunch Break", time: "12:00 - 01:00 PM", course: "Lunch Break", code: "LUNCH", prof: "-", room: "Cafeteria", color: "slate", isBreak: true, type: "break" },
      { id: "w6", period: "Period 6", time: "01:00 - 01:45 PM", course: "General Physics", code: "PHY-10", prof: "Mr. Daniel", room: "Lab 1", color: "blue", type: "lecture" },
      { id: "w7", period: "Period 7", time: "01:45 - 02:30 PM", course: "Library Study & Research", code: "LIB-10", prof: "Faculty Advisor", room: "Main Library", color: "violet", type: "activity" },
    ]
  },
  THU: {
    label: "Thursday",
    fullDay: "Thursday",
    periods: [
      { id: "th1", period: "Period 1", time: "08:00 - 08:45 AM", course: "Mathematics (Functions & Graphs)", code: "MATH-10", prof: "Mr. Tesfaye", room: "Room 101", color: "indigo", type: "lecture" },
      { id: "th2", period: "Period 2", time: "08:45 - 09:30 AM", course: "Cell Biology & Genetics", code: "BIO-10", prof: "Ms. Birtukan", room: "Bio Lab A", color: "emerald", type: "lecture" },
      { id: "th3", period: "Period 3", time: "09:30 - 10:15 AM", course: "General Physics", code: "PHY-10", prof: "Mr. Daniel", room: "Science Lab 1", color: "blue", type: "lecture", notes: "Exam preparation problems" },
      { id: "thb1", period: "Morning Break", time: "10:15 - 10:30 AM", course: "Morning Break", code: "RECESS", prof: "-", room: "Courtyard", color: "slate", isBreak: true, type: "break" },
      { id: "th4", period: "Period 4", time: "10:30 - 11:15 AM", course: "Chemistry", code: "CHEM-10", prof: "Mr. Solomon", room: "Lab 2", color: "amber", type: "lecture" },
      { id: "th5", period: "Period 5", time: "11:15 - 12:00 PM", course: "English Literature", code: "ENG-10", prof: "Ms. Almaz", room: "Room 101", color: "emerald", type: "lecture" },
      { id: "thl1", period: "Lunch Break", time: "12:00 - 01:00 PM", course: "Lunch Hour", code: "LUNCH", prof: "-", room: "Cafeteria", color: "slate", isBreak: true, type: "break" },
      { id: "th6", period: "Period 6", time: "01:00 - 01:45 PM", course: "Civics & Governance", code: "CIV-10", prof: "Mrs. Tigist", room: "Room 101", color: "violet", type: "lecture" },
      { id: "th7", period: "Period 7", time: "01:45 - 02:30 PM", course: "Geography & Environmental Studies", code: "GEO-10", prof: "Mr. Daniel", room: "Room 101", color: "emerald", type: "lecture" },
    ]
  },
  FRI: {
    label: "Friday",
    fullDay: "Friday",
    periods: [
      { id: "f1", period: "Period 1", time: "08:00 - 08:45 AM", course: "Chemistry Practical Lab", code: "CHEM-10", prof: "Mr. Solomon", room: "Lab 2", color: "amber", type: "lab", notes: "Acid-base titration experiments" },
      { id: "f2", period: "Period 2", time: "08:45 - 09:30 AM", course: "Mathematics Weekly Review", code: "MATH-10", prof: "Mr. Tesfaye", room: "Room 101", color: "indigo", type: "lecture" },
      { id: "f3", period: "Period 3", time: "09:30 - 10:15 AM", course: "English Essay Drafting", code: "ENG-10", prof: "Ms. Almaz", room: "Room 101", color: "emerald", type: "lecture" },
      { id: "fb1", period: "Morning Break", time: "10:15 - 10:30 AM", course: "Morning Break", code: "RECESS", prof: "-", room: "Courtyard", color: "slate", isBreak: true, type: "break" },
      { id: "f4", period: "Period 4", time: "10:30 - 11:15 AM", course: "General Physics Review", code: "PHY-10", prof: "Mr. Daniel", room: "Lab 1", color: "blue", type: "lecture" },
      { id: "f5", period: "Period 5", time: "11:15 - 12:00 PM", course: "STEM & Robotics Club", code: "CLUB", prof: "Faculty Mentors", room: "Auditorium", color: "rose", type: "activity", notes: "Weekly project team meetings" },
    ]
  }
};

const DAYS_OF_WEEK = ["MON", "TUE", "WED", "THU", "FRI"];

export default function ClassSchedule() {
  const navigate = useNavigate();
  const { profile } = useAuth();

  // Auto-detect current weekday (defaults to MON if weekend)
  const initialDay = useMemo(() => {
    const dayIndex = new Date().getDay();
    const map: Record<number, string> = {
      1: "MON",
      2: "TUE",
      3: "WED",
      4: "THU",
      5: "FRI"
    };
    return map[dayIndex] || "MON";
  }, []);

  const [selectedDay, setSelectedDay] = useState<string>(initialDay);
  const [filterType, setFilterType] = useState<"all" | "academic" | "labs">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPeriodDetail, setSelectedPeriodDetail] = useState<SchedulePeriod | null>(null);

  const currentDayData = WEEKLY_SCHEDULE[selectedDay] || WEEKLY_SCHEDULE["MON"];

  const filteredPeriods = useMemo(() => {
    return currentDayData.periods.filter((period) => {
      // Type filtering
      if (filterType === "academic" && (period.isBreak || period.type === "activity")) return false;
      if (filterType === "labs" && period.type !== "lab") return false;

      // Search query filtering
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesCourse = period.course.toLowerCase().includes(query);
        const matchesCode = period.code.toLowerCase().includes(query);
        const matchesProf = period.prof.toLowerCase().includes(query);
        const matchesRoom = period.room.toLowerCase().includes(query);
        return matchesCourse || matchesCode || matchesProf || matchesRoom;
      }
      return true;
    });
  }, [currentDayData, filterType, searchQuery]);

  const stats = useMemo(() => {
    const totalPeriods = currentDayData.periods.filter(p => !p.isBreak).length;
    const labPeriods = currentDayData.periods.filter(p => p.type === "lab").length;
    return { totalPeriods, labPeriods };
  }, [currentDayData]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto p-4 sm:p-6 md:p-8 font-sans">
      {/* 1. TOP HEADER & NAVIGATION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <button
            onClick={() => navigate("/dashboard")}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 transition mb-2 cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to Student Dashboard</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
              <Calendar size={22} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Class Schedule & Bell Timetable
              </h1>
              <p className="text-slate-500 font-medium text-xs sm:text-sm mt-0.5">
                Grade {profile?.gradeLevel || 10} • Section {profile?.section || "10A"} • Semester II (2018 E.C.)
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white font-bold text-xs text-slate-700 transition flex items-center gap-2 shadow-xs hover:bg-slate-50 active:scale-95 cursor-pointer"
          >
            <Printer size={15} className="text-slate-500" />
            <span>Print Timetable</span>
          </button>
        </div>
      </div>

      {/* 2. INTERACTIVE CLICKABLE DAYS OF THE WEEK */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Calendar size={13} className="text-indigo-600" />
            <span>Select Day of the Week</span>
          </p>
          <span className="text-xs text-indigo-600 font-bold">
            Viewing: {currentDayData.fullDay}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
          {DAYS_OF_WEEK.map((day) => {
            const isSelected = selectedDay === day;
            const dayInfo = WEEKLY_SCHEDULE[day];
            const classCount = dayInfo.periods.filter(p => !p.isBreak).length;

            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                type="button"
                className={cn(
                  "p-4 rounded-2xl text-center transition-all duration-200 cursor-pointer flex flex-col items-center justify-center gap-1 group relative overflow-hidden active:scale-95",
                  isSelected
                    ? "bg-indigo-600 text-white shadow-xl shadow-indigo-600/25 ring-2 ring-indigo-500 scale-[1.02]"
                    : "bg-white border border-slate-200/90 text-slate-600 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 shadow-xs"
                )}
              >
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-sm tracking-widest">{day}</span>
                  {initialDay === day && (
                    <span className={cn(
                      "w-2 h-2 rounded-full",
                      isSelected ? "bg-white" : "bg-indigo-600 animate-pulse"
                    )} title="Today" />
                  )}
                </div>

                <span className={cn(
                  "text-[11px] font-semibold tracking-normal",
                  isSelected ? "text-indigo-200" : "text-slate-400 group-hover:text-slate-600"
                )}>
                  {dayInfo.label}
                </span>

                <div className={cn(
                  "text-[10px] font-bold px-2 py-0.5 rounded-full mt-1",
                  isSelected ? "bg-indigo-500/50 text-white" : "bg-slate-100 text-slate-500"
                )}>
                  {classCount} Periods
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. TOOLBAR: FILTERS & SEARCH */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setFilterType("all")}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap",
              filterType === "all"
                ? "bg-indigo-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
            )}
          >
            All Periods ({currentDayData.periods.length})
          </button>
          <button
            onClick={() => setFilterType("academic")}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap",
              filterType === "academic"
                ? "bg-indigo-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
            )}
          >
            Academic Classes ({stats.totalPeriods})
          </button>
          <button
            onClick={() => setFilterType("labs")}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap",
              filterType === "labs"
                ? "bg-indigo-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
            )}
          >
            Laboratory Practicals ({stats.labPeriods})
          </button>
        </div>

        {/* Search Input */}
        <div className="relative sm:w-64">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search subject or teacher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition"
          />
        </div>
      </div>

      {/* 4. DAY SCHEDULE TIMELINE */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs px-1">
          <span className="font-bold text-slate-700">
            {currentDayData.fullDay} Schedule ({filteredPeriods.length} items)
          </span>
          <span className="text-slate-400">Times in local East Africa Time (EAT)</span>
        </div>

        <div className="space-y-3.5 transition-all duration-300">
          {filteredPeriods.length > 0 ? (
            filteredPeriods.map((item) => (
              <ScheduleRowCard
                key={item.id}
                item={item}
                onSelect={() => setSelectedPeriodDetail(item)}
              />
            ))
          ) : (
            <div className="bg-white p-12 text-center rounded-3xl border border-slate-200/80">
              <BookOpen size={32} className="mx-auto text-slate-300 mb-2" />
              <h4 className="text-sm font-bold text-slate-700">No periods found</h4>
              <p className="text-xs text-slate-400 mt-1">Try clearing your search query or switching filters.</p>
            </div>
          )}
        </div>
      </div>

      {/* 5. HELPFUL FOOTER CALLOUT */}
      <div className="bg-gradient-to-r from-indigo-50 via-blue-50 to-slate-50 p-6 rounded-3xl border border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-500/20">
            <School size={20} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900">Need Schedule Adjustments?</h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Contact your Class Advisor or Registrar Office for elective switches and lab exemptions.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate("/dashboard/reports")}
          className="px-4 py-2 bg-white text-indigo-700 font-bold text-xs rounded-xl border border-indigo-200 hover:bg-indigo-50 transition shadow-2xs self-start sm:self-auto cursor-pointer"
        >
          View Semester Academic Calendar
        </button>
      </div>

      {/* 6. PERIOD DETAIL MODAL */}
      {selectedPeriodDetail && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden border border-slate-100 animate-fadeIn">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
                  <Clock size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight">{selectedPeriodDetail.course}</h3>
                  <p className="text-xs text-slate-500">{selectedPeriodDetail.period} • {selectedPeriodDetail.time}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedPeriodDetail(null)}
                className="p-1.5 hover:bg-slate-200/60 rounded-xl transition cursor-pointer"
              >
                <X size={18} className="text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs font-sans">
              <div className="p-3 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase text-indigo-400 block">Classroom / Lab Location</span>
                  <span className="text-sm font-black text-indigo-900 flex items-center gap-1.5 mt-0.5">
                    <MapPin size={14} className="text-indigo-600" />
                    {selectedPeriodDetail.room}
                  </span>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 bg-white text-indigo-700 rounded-lg shadow-2xs">
                  {selectedPeriodDetail.code}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between p-2.5 rounded-xl border border-slate-100">
                  <span className="text-slate-500 font-medium">Instructor:</span>
                  <span className="font-bold text-slate-900">{selectedPeriodDetail.prof}</span>
                </div>
                <div className="flex justify-between p-2.5 rounded-xl border border-slate-100">
                  <span className="text-slate-500 font-medium">Class Type:</span>
                  <span className="font-bold text-slate-900 capitalize">{selectedPeriodDetail.type}</span>
                </div>
                {selectedPeriodDetail.notes && (
                  <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/60 text-amber-900 space-y-1">
                    <span className="font-bold block flex items-center gap-1">
                      <AlertCircle size={13} />
                      Class Notes & Requirements:
                    </span>
                    <p className="text-slate-700">{selectedPeriodDetail.notes}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="p-5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <button
                onClick={() => {
                  setSelectedPeriodDetail(null);
                  navigate("/dashboard/student/courses");
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
              >
                <BookOpen size={14} />
                <span>View Full Subject Syllabus</span>
              </button>

              <button
                onClick={() => setSelectedPeriodDetail(null)}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition cursor-pointer"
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

/* HELPER COMPONENT: SCHEDULE ROW CARD */
function ScheduleRowCard({ item, onSelect }: { item: SchedulePeriod; onSelect: () => void }) {
  if (item.isBreak) {
    return (
      <div className="p-4 rounded-2xl bg-slate-100/70 border border-slate-200/60 flex items-center justify-between gap-4 text-slate-600">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
            {item.course.includes("Lunch") ? <Utensils size={16} /> : <Coffee size={16} />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                {item.period}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
              <span className="text-xs font-bold text-slate-800">{item.course}</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
              <MapPin size={11} className="text-slate-400" /> {item.room}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 bg-white/70 px-3 py-1.5 rounded-xl border border-slate-200/50">
          <Clock size={13} />
          <span>{item.time}</span>
        </div>
      </div>
    );
  }

  const borderColors: Record<string, string> = {
    indigo: "border-l-indigo-600 hover:border-indigo-300",
    emerald: "border-l-emerald-500 hover:border-emerald-300",
    amber: "border-l-amber-500 hover:border-amber-300",
    blue: "border-l-blue-500 hover:border-blue-300",
    violet: "border-l-violet-500 hover:border-violet-300",
    rose: "border-l-rose-500 hover:border-rose-300",
    slate: "border-l-slate-400 hover:border-slate-300",
  };

  const badgeColors: Record<string, string> = {
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-200",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    blue: "bg-blue-50 text-blue-700 border-blue-200",
    violet: "bg-violet-50 text-violet-700 border-violet-200",
    rose: "bg-rose-50 text-rose-700 border-rose-200",
    slate: "bg-slate-50 text-slate-700 border-slate-200",
  };

  return (
    <div
      onClick={onSelect}
      className={cn(
        "p-5 rounded-2xl bg-white border border-slate-200/90 border-l-[6px] shadow-xs hover:shadow-md transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4 group cursor-pointer",
        borderColors[item.color] || borderColors.indigo
      )}
    >
      {/* Left: Time and Course Details */}
      <div className="flex items-start sm:items-center gap-5">
        {/* Time slot column */}
        <div className="w-28 sm:w-32 shrink-0">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-0.5">
            {item.period}
          </p>
          <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <Clock size={13} className="text-indigo-600" />
            <span>{item.time}</span>
          </p>
        </div>

        <div className="hidden sm:block w-px h-10 bg-slate-100" />

        {/* Subject & Teacher */}
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="text-base font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
              {item.course}
            </h4>
            <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-md border", badgeColors[item.color])}>
              {item.code}
            </span>
            {item.type === "lab" && (
              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-100 text-blue-800">
                Practical Lab
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 flex-wrap">
            <span className="flex items-center gap-1 font-medium text-slate-700">
              <User size={13} className="text-slate-400" /> {item.prof}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 font-medium text-slate-700">
              <MapPin size={13} className="text-slate-400" /> {item.room}
            </span>
          </div>

          {item.notes && (
            <p className="text-[11px] text-amber-700 bg-amber-50/80 border border-amber-200/60 rounded-lg px-2.5 py-1 mt-2 inline-block font-medium">
              💡 {item.notes}
            </p>
          )}
        </div>
      </div>

      {/* Right: Room Location and Arrow button */}
      <div className="flex items-center justify-between md:justify-end gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
        <div className="text-left md:text-right">
          <p className="text-[10px] font-black uppercase text-slate-400 mb-0.5">Assigned Hall</p>
          <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 inline-block">
            {item.room}
          </span>
        </div>

        <button
          aria-label="View details"
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all cursor-pointer shrink-0"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
