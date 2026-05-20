import React, { useState, useEffect } from "react";
import { CheckSquare, Calendar, Search, X, Check, Users } from "lucide-react";
import { cn } from "../lib/utils";
import { useAuth } from "../context/AuthContext";

interface Student {
  userId: string;
  email: string;
  displayName?: string;
  studentId: string;
  academicYear?: string;
  year?: string;
}

interface CourseSection {
  code: string;
  name: string;
  teacher: string;
  ratio: string;
  status: "Live" | "Finalized";
}

export default function AttendanceManagement() {
  const { user, role } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string>("COMP-9");
  const [attendanceDate, setAttendanceDate] = useState<string>(
    new Date().toISOString().substring(0, 10)
  );
  
  // Local state for tracking attendance checks in modal
  const [attendanceRegistry, setAttendanceRegistry] = useState<Record<string, "present" | "absent">>({});
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);
  
  const courses: CourseSection[] = [
    { code: "MATH-9", name: "Grade 9 Mathematics", teacher: "Mr. Abebe Kebede", ratio: "45 / 45", status: "Live" },
    { code: "ENG-10", name: "Grade 10 English", teacher: "Ms. Hiwot Tadesse", ratio: "42 / 42", status: "Live" },
    { code: "PHY-11", name: "Grade 11 Physics", teacher: "Mr. Dawit Assefa", ratio: "38 / 38", status: "Live" },
    { code: "CHEM-12", name: "Grade 12 Chemistry", teacher: "Ms. Hiwot Tadesse", ratio: "40 / 40", status: "Finalized" }
  ];

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch("/api/students");
      const data = await response.json();
      setStudents(data);
      
      // Initialize attendance registry
      const initialRegistry: Record<string, "present" | "absent"> = {};
      data.forEach((student: Student) => {
        initialRegistry[student.userId] = "present";
      });
      setAttendanceRegistry(initialRegistry);
    } catch (error) {
      console.error("Failed to fetch students:", error);
    }
  };

  const handleOpenRegister = (courseCode: string) => {
    setSelectedCourse(courseCode);
    setIsModalOpen(true);
    setSubmitStatus(null);
  };

  const handleStatusChange = (studentId: string, status: "present" | "absent") => {
    setAttendanceRegistry(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const handleSaveAttendance = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("saving");
    
    try {
      // Loop through registry and save each student's attendance record
      const promises = Object.entries(attendanceRegistry).map(([studentId, status]) => {
        return fetch("/api/attendance", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            studentId,
            courseId: selectedCourse,
            date: attendanceDate,
            status
          })
        });
      });

      await Promise.all(promises);
      setSubmitStatus("success");
      setTimeout(() => {
        setIsModalOpen(false);
        setSubmitStatus(null);
      }, 1500);
    } catch (error) {
      console.error("Failed to save attendance:", error);
      setSubmitStatus("error");
    }
  };

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.teacher.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Attendance Central</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Registry & Presence</p>
        </div>
        <div className="flex gap-4">
          <button 
            type="button" 
            onClick={() => handleOpenRegister("MATH-9")}
            className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all"
          >
            <CheckSquare size={20} />
            Open Daily Register
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AttendanceStat label="Avg. Attendance" value="96.2%" sub="High School Average" />
        <AttendanceStat label="Absences Today" value="4" sub="Excused" color="red" />
        <AttendanceStat label="Current Enrollment" value="117" sub="Active Students" color="emerald" />
      </div>

      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search subjects or classes..." 
              className="w-full bg-slate-50 border-none rounded-xl pl-12 pr-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all" 
            />
          </div>
          <div className="relative">
            <input
              type="date"
              value={attendanceDate}
              onChange={(e) => setAttendanceDate(e.target.value)}
              aria-label="Select attendance date"
              className="px-6 py-3 border border-slate-200 rounded-xl font-bold text-xs text-slate-600 hover:bg-slate-50 transition-all outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
        
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <tr>
              <th className="px-8 py-5">Subject Class</th>
              <th className="px-6 py-5">Instructor</th>
              <th className="px-6 py-5">Students</th>
              <th className="px-8 py-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredCourses.map((course) => (
              <AttendanceRow 
                key={course.code} 
                course={course.name} 
                code={course.code}
                prof={course.teacher} 
                ratio={course.ratio} 
                status={course.status} 
                onOpenRegister={() => handleOpenRegister(course.code)}
              />
            ))}
            {filteredCourses.length === 0 && (
              <tr>
                <td colSpan={4} className="px-8 py-10 text-center text-slate-400 italic">
                  No subjects found matching your query.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Daily Register Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between shrink-0">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                  Daily Attendance Registry
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Class: <span className="font-bold text-indigo-600">{courses.find(c => c.code === selectedCourse)?.name}</span>
                </p>
              </div>
              <button
              aria-label="modal"
              title="modal"
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleSaveAttendance} className="flex-1 overflow-y-auto p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Registry Date</label>
                  <input
                    type="date"
                    required
                    value={attendanceDate}
                    onChange={(e) => setAttendanceDate(e.target.value)}
                    aria-label="Registry date"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Subject</label>
                  <select
                  title="course"
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  >
                    {courses.map(c => (
                      <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center px-2">
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Student Roll Call</h4>
                  <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full uppercase tracking-widest">
                    {students.length} students loaded
                  </span>
                </div>
                
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden max-h-80 overflow-y-auto">
                  {students.map((student) => {
                    const status = attendanceRegistry[student.userId] || "present";
                    return (
                      <div key={student.userId} className="flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-sm">
                            {student.displayName ? student.displayName.split(' ').map(n => n[0]).join('') : "ST"}
                          </div>
                          <div>
                            <p className="text-sm font-black text-slate-800">{student.displayName || "Anonymous Student"}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID: {student.studentId}</p>
                          </div>
                        </div>
                        
                        <div className="flex bg-slate-100 p-1 rounded-xl">
                          <button
                            type="button"
                            onClick={() => handleStatusChange(student.userId, "present")}
                            className={cn(
                              "px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                              status === "present"
                                ? "bg-emerald-600 text-white shadow-sm"
                                : "text-slate-500 hover:text-slate-800"
                            )}
                          >
                            Present
                          </button>
                          <button
                            type="button"
                            onClick={() => handleStatusChange(student.userId, "absent")}
                            className={cn(
                              "px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                              status === "absent"
                                ? "bg-red-600 text-white shadow-sm"
                                : "text-slate-500 hover:text-slate-800"
                            )}
                          >
                            Absent
                          </button>
                        </div>
                      </div>
                    );
                  })}
                  {students.length === 0 && (
                    <div className="p-8 text-center text-slate-400 italic text-sm">
                      No students found in the database. Please add students first.
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-4 pt-4 shrink-0 border-t border-slate-100 mt-auto">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-6 py-3.5 rounded-2xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all text-xs uppercase tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitStatus === "saving" || submitStatus === "success"}
                  className="flex-1 px-6 py-3.5 rounded-2xl bg-indigo-600 text-white font-black hover:bg-indigo-700 active:scale-95 transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-widest shadow-xl shadow-indigo-100"
                >
                  {submitStatus === "saving" && "Recording..."}
                  {submitStatus === "success" && (
                    <>
                      <Check size={16} /> Saved!
                    </>
                  )}
                  {submitStatus === null && "Submit Register"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function AttendanceStat({ label, value, sub, color = "indigo" }: any) {
  const colors: any = {
    indigo: "text-indigo-600",
    red: "text-red-600",
    emerald: "text-emerald-600"
  };
  return (
    <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm flex flex-col items-center text-center">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{label}</p>
      <h4 className={cn("text-4xl font-black tracking-tighter", colors[color])}>{value}</h4>
      <p className="text-xs text-slate-500 mt-1">{sub}</p>
    </div>
  );
}

interface AttendanceRowProps {
  course: string;
  code: string;
  prof: string;
  ratio: string;
  status: string;
  onOpenRegister: () => void;
}

function AttendanceRow({ course, code, prof, ratio, status, onOpenRegister }: AttendanceRowProps) {
  return (
    <tr 
      onClick={onOpenRegister}
      className="hover:bg-slate-50/50 transition-all group cursor-pointer"
    >
      <td className="px-8 py-5">
        <p className="font-black text-slate-800 text-base">{course}</p>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{code}</p>
      </td>
      <td className="px-6 py-5">
        <p className="text-sm font-medium text-slate-500">{prof}</p>
      </td>
      <td className="px-6 py-5 font-black text-slate-900">{ratio}</td>
      <td className="px-8 py-5 text-right">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onOpenRegister();
          }}
          className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm"
        >
          Open Register
        </button>
      </td>
    </tr>
  );
}
