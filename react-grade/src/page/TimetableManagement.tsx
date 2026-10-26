import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  Clock,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Layout,
  Users,
  School,
  Coffee,
  Utensils,
  BookOpen,
  ArrowLeft
} from "lucide-react";
import { cn } from "../lib/utils";

interface TimetableSlot {
  id: string;
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";
  period: number;
  startTime: string;
  endTime: string;
  subject: string;
  teacher: string;
  gradeLevel: 9 | 10 | 11 | 12;
  section: string;
  classroom: string;
  isBreak?: boolean;
  isLunch?: boolean;
}

interface Period {
  id: string;
  number: number;
  startTime: string;
  endTime: string;
  isBreak?: boolean;
  isLunch?: boolean;
}

const initialPeriods: Period[] = [
  { id: "1", number: 1, startTime: "8:00", endTime: "8:45" },
  { id: "2", number: 2, startTime: "8:45", endTime: "9:30" },
  { id: "3", number: 3, startTime: "9:30", endTime: "10:15" },
  { id: "break1", number: 0, startTime: "10:15", endTime: "10:30", isBreak: true },
  { id: "4", number: 4, startTime: "10:30", endTime: "11:15" },
  { id: "5", number: 5, startTime: "11:15", endTime: "12:00" },
  { id: "lunch", number: 0, startTime: "12:00", endTime: "1:00", isLunch: true },
  { id: "6", number: 6, startTime: "1:00", endTime: "1:45" },
  { id: "7", number: 7, startTime: "1:45", endTime: "2:30" },
  { id: "8", number: 8, startTime: "2:30", endTime: "3:15" }
];

const initialTimetable: TimetableSlot[] = [
  { id: "1", day: "Monday", period: 1, startTime: "8:00", endTime: "8:45", subject: "Mathematics", teacher: "Mr. Tesfaye", gradeLevel: 10, section: "10A", classroom: "Room 101" },
  { id: "2", day: "Monday", period: 2, startTime: "8:45", endTime: "9:30", subject: "English", teacher: "Ms. Almaz", gradeLevel: 10, section: "10A", classroom: "Room 101" },
  { id: "3", day: "Monday", period: 3, startTime: "9:30", endTime: "10:15", subject: "Physics", teacher: "Mr. Daniel", gradeLevel: 10, section: "10A", classroom: "Lab 1" },
  { id: "break1", day: "Monday", period: 0, startTime: "10:15", endTime: "10:30", subject: "Break", teacher: "-", gradeLevel: 10, section: "10A", classroom: "-", isBreak: true },
  { id: "4", day: "Monday", period: 4, startTime: "10:30", endTime: "11:15", subject: "Chemistry", teacher: "Mr. Solomon", gradeLevel: 10, section: "10A", classroom: "Lab 2" },
  { id: "5", day: "Monday", period: 5, startTime: "11:15", endTime: "12:00", subject: "Biology", teacher: "Ms. Birtukan", gradeLevel: 10, section: "10A", classroom: "Room 101" },
  { id: "lunch", day: "Monday", period: 0, startTime: "12:00", endTime: "1:00", subject: "Lunch", teacher: "-", gradeLevel: 10, section: "10A", classroom: "Cafeteria", isLunch: true },
  { id: "6", day: "Monday", period: 6, startTime: "1:00", endTime: "1:45", subject: "Civics", teacher: "Mrs. Tigist", gradeLevel: 10, section: "10A", classroom: "Room 101" },
  { id: "7", day: "Monday", period: 7, startTime: "1:45", endTime: "2:30", subject: "History", teacher: "Ms. Birtukan", gradeLevel: 10, section: "10A", classroom: "Room 101" },
  { id: "8", day: "Monday", period: 8, startTime: "2:30", endTime: "3:15", subject: "Geography", teacher: "Mr. Daniel", gradeLevel: 10, section: "10A", classroom: "Room 101" }
];

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const teachers = ["Mr. Tesfaye", "Ms. Almaz", "Mr. Daniel", "Ms. Birtukan", "Mr. Solomon", "Mrs. Tigist"];
const sections = ["10A", "10B", "11A", "11B", "12A", "12B"];
const classrooms = ["Room 101", "Room 102", "Room 103", "Lab 1", "Lab 2", "Cafeteria"];

type ViewMode = "section" | "teacher" | "classroom";

export default function TimetableManagement() {
  const [viewMode, setViewMode] = useState<ViewMode>("section");
  const [selectedSection, setSelectedSection] = useState<string>("10A");
  const [selectedTeacher, setSelectedTeacher] = useState<string>("Mr. Tesfaye");
  const [selectedClassroom, setSelectedClassroom] = useState<string>("Room 101");

  const getSlotsByView = () => {
    switch(viewMode) {
      case "section":
        return initialTimetable.filter(slot => slot.section === selectedSection || (slot as any).isBreak || (slot as any).isLunch);
      case "teacher":
        return initialTimetable.filter(slot => slot.teacher === selectedTeacher || (slot as any).isBreak || (slot as any).isLunch);
      case "classroom":
        return initialTimetable.filter(slot => slot.classroom === selectedClassroom || (slot as any).isBreak || (slot as any).isLunch);
      default:
        return initialTimetable;
    }
  };

  const getDaySlots = (day: string) => {
    const slots = getSlotsByView().filter(slot => slot.day === day);
    return initialPeriods.map(period => {
      const slot = slots.find(s => {
        if (period.isBreak) return (s as any).isBreak;
        if (period.isLunch) return (s as any).isLunch;
        return s.period === period.number;
      });
      return slot || { 
        ...period, 
        id: `${day}-${period.id}`, 
        day: day as any, 
        subject: "-", 
        teacher: "-", 
        section: selectedSection, 
        classroom: "-", 
        gradeLevel: 10,
        period: period.number
      };
    });
  };

  const getSlotClass = (slot: any) => {
    if (slot.isBreak) return "bg-amber-100 border-amber-300";
    if (slot.isLunch) return "bg-emerald-100 border-emerald-300";
    if (slot.subject === "-") return "bg-slate-50 border-slate-200";
    return "bg-white border-indigo-200";
  };

  const getSlotIcon = (slot: any) => {
    if (slot.isBreak) return <Coffee size={16} className="text-amber-600" />;
    if (slot.isLunch) return <Utensils size={16} className="text-emerald-600" />;
    return <BookOpen size={16} className="text-indigo-600" />;
  };

  return (
    <div className="space-y-6">
      {/* Back to Hub Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
        <Link to="/dashboard/admin/academics" className="hover:text-blue-600 transition-colors inline-flex items-center gap-1.5">
          <ArrowLeft size={14} />
          <span>Back to Academics Hub</span>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <Calendar className="text-blue-600" />
            <span>Timetable Management</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Manage timetables by section, teacher, or classroom</p>
        </div>
        <button 
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-md shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all"
        >
          <Plus size={18} />
          Add Period
        </button>
      </div>

      {/* View Mode Selection */}
      <div className="bg-white p-2 rounded-[28px] border border-slate-200 shadow-sm inline-flex">
        <button
          onClick={() => setViewMode("section")}
          className={`px-6 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 transition-all ${
            viewMode === "section" 
              ? "bg-indigo-600 text-white shadow-md" 
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          <Layout size={16} />
          By Section
        </button>
        <button
          onClick={() => setViewMode("teacher")}
          className={`px-6 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 transition-all ${
            viewMode === "teacher" 
              ? "bg-indigo-600 text-white shadow-md" 
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          <Users size={16} />
          By Teacher
        </button>
        <button
          onClick={() => setViewMode("classroom")}
          className={`px-6 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 transition-all ${
            viewMode === "classroom" 
              ? "bg-indigo-600 text-white shadow-md" 
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          <School size={16} />
          By Classroom
        </button>
      </div>

      {/* Selection Filters */}
      <div className="bg-white p-6 rounded-[28px] border border-slate-200 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4 items-center">
          {viewMode === "section" && (
            <>
              <span className="text-sm font-bold text-slate-600">Select Section:</span>
              <div className="flex gap-2 flex-wrap">
                {sections.map(section => (
                  <button
                    key={section}
                    onClick={() => setSelectedSection(section)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                      selectedSection === section 
                        ? "bg-indigo-600 text-white" 
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {section}
                  </button>
                ))}
              </div>
            </>
          )}
          {viewMode === "teacher" && (
            <>
              <span className="text-sm font-bold text-slate-600">Select Teacher:</span>
              <div className="flex gap-2 flex-wrap">
                {teachers.map(teacher => (
                  <button
                    key={teacher}
                    onClick={() => setSelectedTeacher(teacher)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                      selectedTeacher === teacher 
                        ? "bg-indigo-600 text-white" 
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {teacher}
                  </button>
                ))}
              </div>
            </>
          )}
          {viewMode === "classroom" && (
            <>
              <span className="text-sm font-bold text-slate-600">Select Classroom:</span>
              <div className="flex gap-2 flex-wrap">
                {classrooms.map(classroom => (
                  <button
                    key={classroom}
                    onClick={() => setSelectedClassroom(classroom)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                      selectedClassroom === classroom 
                        ? "bg-indigo-600 text-white" 
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {classroom}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Timetable Grid */}
      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Header Row */}
            <div className="grid grid-cols-6 gap-0 border-b border-slate-200">
              <div className="p-2.5 bg-slate-50 border-r border-slate-200">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Time</p>
              </div>
              {days.map(day => (
                <div key={day} className="p-2.5 bg-slate-50 border-r border-slate-200 last:border-r-0">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{day}</p>
                </div>
              ))}
            </div>

            {/* Period Rows */}
            {initialPeriods.map((period, periodIndex) => (
              <div key={period.id} className="grid grid-cols-6 gap-0 border-b border-slate-200 last:border-b-0">
                <div className="p-2 bg-slate-50 border-r border-slate-200">
                  <div className="flex flex-col items-start gap-0.5">
                    {period.number > 0 && (
                      <span className="text-[10px] font-black text-slate-400">P{period.number}</span>
                    )}
                    <div className="flex items-center gap-1">
                      <Clock size={10} className="text-slate-400" />
                      <span className="text-[10px] font-bold text-slate-700">{period.startTime}</span>
                    </div>
                    {period.number === 0 && (
                      <span className="text-[9px] font-bold text-amber-600 bg-amber-50 px-1 py-0.5 rounded-full">
                        {period.startTime === "12:00" ? "Lunch" : "Break"}
                      </span>
                    )}
                  </div>
                </div>

                {days.map(day => {
                  const daySlots = getDaySlots(day);
                  const slot = daySlots[periodIndex];
                  
                  return (
                    <div key={`${day}-${period.id}`} className="p-2 border-r border-slate-200 last:border-r-0">
                      {slot && (
                        <div className={`p-1.5 rounded-md border-2 h-full ${getSlotClass(slot)}`}>
                          <div className="flex items-start gap-1 mb-1">
                            {getSlotIcon(slot)}
                            <div className="flex-1 min-w-0">
                              <p className={cn(
                                "font-black text-[10px] truncate",
                                (slot as any).isBreak || (slot as any).isLunch ? "text-slate-700" : "text-slate-900"
                              )}>
                                {slot.subject}
                              </p>
                              {slot.teacher !== "-" && (
                                <p className="text-[8px] text-slate-500 truncate">{slot.teacher}</p>
                              )}
                              {slot.classroom !== "-" && (
                                <p className="text-[8px] text-slate-400 truncate">{slot.classroom}</p>
                              )}
                            </div>
                          </div>
                          {!(slot as any).isBreak && !(slot as any).isLunch && slot.subject !== "-" && (
                            <div className="flex gap-0.5">
                              <button 
                                aria-label="Edit slot"
                                className="p-0.5 hover:bg-white/50 rounded transition-colors"
                              >
                                <Edit size={8} className="text-slate-500" />
                              </button>
                              <button 
                                aria-label="Delete slot"
                                className="p-0.5 hover:bg-white/50 rounded transition-colors"
                              >
                                <Trash2 size={8} className="text-slate-500" />
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
