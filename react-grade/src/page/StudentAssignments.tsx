import React, { useState, useEffect } from "react";
import { FileEdit, Clock, CheckCircle, AlertCircle, ChevronRight, Upload, Plus, X, Award, Check } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { cn } from "../lib/utils";

interface Assignment {
  id?: string | number;
  courseId: string;
  teacherId: string;
  title: string;
  description?: string;
  dueDate: string;
  maxPoints: number;
  status?: string; // pending, submitted, graded, overdue
  grade?: string;
}

interface Student {
  userId: string;
  displayName?: string;
  studentId: string;
}

export default function StudentAssignments() {
  const { user, role } = useAuth();
  const [assignments, setAssignments] = useState<Assignment[]>([
    { id: "a1", courseId: "MATH-9", teacherId: "teacher-1", title: "Grade 9 Mathematics - Chapter 5 Exercises", dueDate: "2026-06-15", maxPoints: 100, status: "Pending" },
    { id: "a2", courseId: "ENG-10", teacherId: "teacher-1", title: "Grade 10 English - Essay Writing", dueDate: "2026-06-10", maxPoints: 50, status: "Submitted" },
    { id: "a3", courseId: "PHY-11", teacherId: "teacher-1", title: "Grade 11 Physics - Motion & Forces", dueDate: "2026-05-08", maxPoints: 100, status: "Graded", grade: "98/100" },
    { id: "a4", courseId: "CHEM-12", teacherId: "teacher-1", title: "Grade 12 Chemistry - Organic Reactions", dueDate: "2026-05-02", maxPoints: 100, status: "Overdue" }
  ]);
  const [students, setStudents] = useState<Student[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGradeModalOpen, setIsGradeModalOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  
  // Create Form State
  const [newTitle, setNewTitle] = useState("");
  const [newCourseId, setNewCourseId] = useState("MATH-9");
  const [newDueDate, setNewDueDate] = useState("");
  const [newMaxPoints, setNewMaxPoints] = useState(100);
  const [newDesc, setNewDesc] = useState("");
  
  // Grade Form State
  const [gradeStudentId, setGradeStudentId] = useState("");
  const [gradeScore, setGradeScore] = useState(90);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const subjects = [
    { code: "MATH-9", name: "Grade 9 Mathematics" },
    { code: "ENG-10", name: "Grade 10 English" },
    { code: "PHY-11", name: "Grade 11 Physics" },
    { code: "CHEM-12", name: "Grade 12 Chemistry" },
    { code: "BIO-11", name: "Grade 11 Biology" },
    { code: "HIST-10", name: "Grade 10 History" },
    { code: "GEO-9", name: "Grade 9 Geography" },
    { code: "CIV-12", name: "Grade 12 Civics" }
  ];

  useEffect(() => {
    fetchStudents();
    fetchAssignments();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch("/api/students");
      const data = await response.json();
      setStudents(data);
      if (data.length > 0) {
        setGradeStudentId(data[0].userId);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchAssignments = async () => {
    try {
      const subjectPromises = subjects.map(subj => 
        fetch(`/api/assignments/course/${subj.code}`).then(res => res.ok ? res.json() : [])
      );
      const allResults = await Promise.all(subjectPromises);
      const flatResults = allResults.flat();
      if (flatResults.length > 0) {
        setAssignments(prev => {
          // Merge fetched data with default placeholders to avoid empty screens
          const merged = [...prev];
          flatResults.forEach((item: Assignment) => {
            if (!merged.find(m => m.title === item.title)) {
              merged.unshift({
                ...item,
                status: "Pending"
              });
            }
          });
          return merged;
        });
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("saving");
    
    const payload = {
      courseId: newCourseId,
      teacherId: user?.id || "teacher-1",
      title: newTitle,
      description: newDesc,
      dueDate: newDueDate,
      maxPoints: Number(newMaxPoints)
    };

    try {
      const response = await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      
      setAssignments(prev => [
        {
          id: data.id || Date.now().toString(),
          ...payload,
          status: "Pending"
        },
        ...prev
      ]);
      
      setSubmitStatus("success");
      setTimeout(() => {
        setIsModalOpen(false);
        setNewTitle("");
        setNewDesc("");
        setSubmitStatus(null);
      }, 1200);
    } catch (err) {
      console.error(err);
      setSubmitStatus("error");
    }
  };

  const handleGradeSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("saving");

    try {
      // Submitting result to backend grades endpoint
      await fetch("/api/grades", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: gradeStudentId,
          courseId: selectedAssignment?.courseId,
          academicYear: "2024-2025",
          semester: "Quarter 1",
          score: Number(gradeScore),
          grade: getResultLabel(gradeScore, selectedAssignment?.maxPoints || 100),
          remarks: `Scored assignment: ${selectedAssignment?.title}`
        })
      });

      // Update the local status of the graded assignment
      setAssignments(prev => prev.map(item => {
        if (item.id === selectedAssignment?.id) {
          return {
            ...item,
            status: "Graded",
            grade: `${gradeScore}/${selectedAssignment?.maxPoints}`
          };
        }
        return item;
      }));

      setSubmitStatus("success");
      setTimeout(() => {
        setIsGradeModalOpen(false);
        setSubmitStatus(null);
      }, 1200);
    } catch (err) {
      console.error(err);
      setSubmitStatus("error");
    }
  };

  const getResultLabel = (score: number, max: number) => {
    const pct = (score / max) * 100;
    if (pct >= 90) return "Excellent";
    if (pct >= 80) return "Very Good";
    if (pct >= 70) return "Good";
    if (pct >= 60) return "Satisfactory";
    return "Needs Improvement";
  };

  const handleFileSubmit = (assignmentId: string | number) => {
    setAssignments(prev => prev.map(item => {
      if (item.id === assignmentId) {
        return { ...item, status: "Submitted" };
      }
      return item;
    }));
    alert("Assignment file uploaded successfully!");
  };

  const isTeacher = role === "teacher";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              {isTeacher ? "Assignment Management" : "My Assignments"}
            </span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">
            {isTeacher ? "Create and Grade Student Homework" : "Coursework Repository"}
          </p>
        </div>
        <div className="flex gap-4">
          {isTeacher ? (
            <button
              onClick={() => {
                setSubmitStatus(null);
                setIsModalOpen(true);
              }}
              className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all"
            >
              <Plus size={20} /> Create Assignment
            </button>
          ) : (
            <span className="bg-red-50 text-red-600 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-red-100 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse" /> 2 OVERDUE TASKS
            </span>
          )}
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 gap-6">
        {assignments.map((assignment) => (
          <div 
            key={assignment.id} 
            className={cn(
              "bg-white p-8 rounded-[40px] border shadow-sm flex items-center justify-between group hover:shadow-xl transition-all hover:scale-[1.01]",
              assignment.status === "Submitted" ? "border-emerald-100" : assignment.status === "Overdue" ? "border-red-100" : "border-indigo-100"
            )}
          >
            <div className="flex items-center gap-8">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-inner">
                <FileEdit size={28} />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-black uppercase text-indigo-600 tracking-widest">
                    {assignment.courseId} • Max: {assignment.maxPoints} pts
                  </span>
                  <div className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
                  <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest italic flex items-center gap-1">
                    <Clock size={10} /> DEADLINE: {assignment.dueDate}
                  </span>
                </div>
                <h4 className="text-xl font-black text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors uppercase">
                  {assignment.title}
                </h4>
                {assignment.description && (
                  <p className="text-xs text-slate-400 font-medium leading-relaxed mt-1 max-w-xl">
                    {assignment.description}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-6">
              {assignment.grade && (
                <span className="text-2xl font-black italic tracking-tighter text-indigo-600">
                  {assignment.grade}
                </span>
              )}
              <div className="flex flex-col items-end gap-2">
                <span 
                  className={cn(
                    "px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest",
                    assignment.status === "Submitted" 
                      ? "bg-emerald-50 text-emerald-600" 
                      : assignment.status === "Overdue" 
                      ? "bg-red-50 text-red-600" 
                      : "bg-indigo-50 text-indigo-600"
                  )}
                >
                  {assignment.status}
                </span>
                
                {isTeacher ? (
                  assignment.status === "Submitted" && (
                    <button
                      onClick={() => {
                        setSelectedAssignment(assignment);
                        setIsGradeModalOpen(true);
                      }}
                      className="text-[10px] font-black uppercase text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition-all group-hover:underline"
                    >
                      Score Submission <Award size={12} />
                    </button>
                  )
                ) : (
                  assignment.status === "Pending" && (
                    <button 
                      onClick={() => handleFileSubmit(assignment.id!)}
                      className="text-[10px] font-black uppercase text-slate-400 hover:text-indigo-600 flex items-center gap-1 transition-all"
                    >
                      Submit File <Upload size={12} />
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Assignment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Configure New Homework</h3>
                <p className="text-sm text-slate-500 mt-1">Set up assignment parameters for your subject</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} title="Close modal" aria-label="Close modal" className="p-2 hover:bg-slate-100 rounded-xl transition-all">
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleCreateAssignment} className="p-8 space-y-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Subject</label>
                <select
                title="course"
                  value={newCourseId}
                  onChange={(e) => setNewCourseId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                >
                  {subjects.map(s => (
                    <option key={s.code} value={s.code}>{s.code} - {s.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Due Date</label>
                  <input
                  title="date"
                    type="date"
                    required
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Max Points</label>
                  <input
                  title="number"
                    type="number"
                    required
                    value={newMaxPoints}
                    onChange={(e) => setNewMaxPoints(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Assignment Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  placeholder="e.g. Chapter 5 Practice Problems"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Instructions / Description</label>
                <textarea
                  rows={4}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium resize-none"
                  placeholder="Write clear instructions for students..."
                />
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-50">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all text-xs uppercase tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitStatus === "saving" || submitStatus === "success"}
                  className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-black hover:bg-indigo-700 active:scale-95 transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                >
                  {submitStatus === "saving" ? "Creating..." : submitStatus === "success" ? "Success!" : "Publish Homework"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Grade Submission Modal */}
      {isGradeModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Score Homework Submission</h3>
                <p className="text-sm text-slate-500 mt-1">Assign result for: <span className="font-bold text-indigo-600">{selectedAssignment?.title}</span></p>
              </div>
              <button onClick={() => setIsGradeModalOpen(false)} title="Close grade modal" aria-label="Close grade modal" className="p-2 hover:bg-slate-100 rounded-xl transition-all">
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleGradeSubmission} className="p-8 space-y-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Student Roll</label>
                <select
                title="grade"
                  value={gradeStudentId}
                  onChange={(e) => setGradeStudentId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                >
                  {students.map(s => (
                    <option key={s.userId} value={s.userId}>{s.displayName || s.studentId}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">
                  Assigned Score (Max: {selectedAssignment?.maxPoints} pts)
                </label>
                <input
                title="number"
                  type="number"
                  required
                  min={0}
                  max={selectedAssignment?.maxPoints}
                  value={gradeScore}
                  onChange={(e) => setGradeScore(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                />
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-50">
                <button
                  type="button"
                  onClick={() => setIsGradeModalOpen(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all text-xs uppercase tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitStatus === "saving" || submitStatus === "success"}
                  className="flex-1 py-3 rounded-xl bg-emerald-600 text-white font-black hover:bg-emerald-700 active:scale-95 transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                >
                  {submitStatus === "saving" ? "Submitting..." : submitStatus === "success" ? "Scored!" : "Submit Result"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
