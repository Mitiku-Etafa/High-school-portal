import React, { useState, useEffect, useMemo } from "react";
import {
  FileEdit,
  Clock,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  Upload,
  Plus,
  X,
  Award,
  Check,
  Search,
  Paperclip,
  Calendar,
  FileCheck,
  Sparkles,
  CheckCheck
} from "lucide-react";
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
  status?: string; // Pending, Submitted, Graded, Overdue
  grade?: string;
  submittedFile?: string;
  submissionDate?: string;
  studentNotes?: string;
}

interface Student {
  userId: string;
  displayName?: string;
  studentId: string;
}

export default function StudentAssignments() {
  const { user, role } = useAuth();
  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: "a1",
      courseId: "MATH-9",
      teacherId: "teacher-1",
      title: "Grade 9 Mathematics - Chapter 5 Exercises",
      description: "Complete all odd-numbered problems from Chapter 5 review exercises. Show step-by-step solutions for quadratic factoring.",
      dueDate: "2026-06-15",
      maxPoints: 100,
      status: "Pending"
    },
    {
      id: "a2",
      courseId: "ENG-10",
      teacherId: "teacher-1",
      title: "Grade 10 English - Essay Writing",
      description: "Write a 500-word argumentative essay on the significance of environmental conservation in Ethiopian highlands.",
      dueDate: "2026-06-10",
      maxPoints: 50,
      status: "Submitted",
      submittedFile: "ENG10_Essay_Jonathan_Davis.docx",
      submissionDate: "May 28, 2026, 11:30 AM",
      studentNotes: "Submitted first draft with citations."
    },
    {
      id: "a3",
      courseId: "PHY-11",
      teacherId: "teacher-1",
      title: "Grade 11 Physics - Motion & Forces",
      description: "Solve kinematics equations and prepare calculation sheet for velocity vs time experiments.",
      dueDate: "2026-05-08",
      maxPoints: 100,
      status: "Graded",
      grade: "98/100",
      submittedFile: "PHY11_Kinematics_Lab.pdf",
      submissionDate: "May 5, 2026, 04:15 PM",
      studentNotes: "Lab figures verified with Mr. Davis."
    },
    {
      id: "a4",
      courseId: "CHEM-12",
      teacherId: "teacher-1",
      title: "Grade 12 Chemistry - Organic Reactions",
      description: "Summarize synthesis pathways for benzene derivatives and submit hydrocarbon reaction tree.",
      dueDate: "2026-05-02",
      maxPoints: 100,
      status: "Overdue"
    }
  ]);

  const [students, setStudents] = useState<Student[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGradeModalOpen, setIsGradeModalOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);

  // Student Homework Modal State
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [selectedStudentAssignment, setSelectedStudentAssignment] = useState<Assignment | null>(null);
  const [submissionFile, setSubmissionFile] = useState<string>("Homework_Submission.pdf");
  const [studentNotes, setStudentNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"All" | "Pending" | "Submitted" | "Graded" | "Overdue">("All");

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
      const subjectPromises = subjects.map((subj) =>
        fetch(`/api/assignments/course/${subj.code}`).then((res) => (res.ok ? res.json() : []))
      );
      const allResults = await Promise.all(subjectPromises);
      const flatResults = allResults.flat();
      if (flatResults.length > 0) {
        setAssignments((prev) => {
          const merged = [...prev];
          flatResults.forEach((item: Assignment) => {
            if (!merged.find((m) => m.title === item.title)) {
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

      setAssignments((prev) => [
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

      setAssignments((prev) =>
        prev.map((item) => {
          if (item.id === selectedAssignment?.id) {
            return {
              ...item,
              status: "Graded",
              grade: `${gradeScore}/${selectedAssignment?.maxPoints}`
            };
          }
          return item;
        })
      );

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

  // Student Actions
  const handleOpenStudentSubmit = (assignment: Assignment) => {
    setSelectedStudentAssignment(assignment);
    setSubmissionFile(assignment.submittedFile || `${assignment.courseId}_Solution.pdf`);
    setStudentNotes(assignment.studentNotes || "");
    setSubmitSuccess(false);
    setIsStudentModalOpen(true);
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentAssignment) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setAssignments((prev) =>
        prev.map((item) => {
          if (item.id === selectedStudentAssignment.id) {
            return {
              ...item,
              status: "Submitted",
              submittedFile: submissionFile,
              submissionDate: new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
              }),
              studentNotes: studentNotes
            };
          }
          return item;
        })
      );
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setTimeout(() => {
        setIsStudentModalOpen(false);
        setSubmitSuccess(false);
      }, 1300);
    }, 600);
  };

  const filteredAssignments = useMemo(() => {
    return assignments.filter((item) => {
      if (activeFilter !== "All" && item.status !== activeFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchCourse = item.courseId.toLowerCase().includes(q);
        if (!matchTitle && !matchCourse) return false;
      }
      return true;
    });
  }, [assignments, activeFilter, searchQuery]);

  const counts = useMemo(
    () => ({
      all: assignments.length,
      pending: assignments.filter((a) => a.status === "Pending").length,
      submitted: assignments.filter((a) => a.status === "Submitted").length,
      graded: assignments.filter((a) => a.status === "Graded").length,
      overdue: assignments.filter((a) => a.status === "Overdue").length
    }),
    [assignments]
  );

  const isTeacher = role === "teacher";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              {isTeacher ? "Assignment Management" : "My Coursework & Homework"}
            </span>
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">
            {isTeacher ? "Create and Grade Student Homework" : "Submit tasks, view deadlines, and check teacher feedback"}
          </p>
        </div>
        <div className="flex gap-4">
          {isTeacher ? (
            <button
              onClick={() => {
                setSubmitStatus(null);
                setIsModalOpen(true);
              }}
              className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all cursor-pointer"
            >
              <Plus size={20} /> Create Assignment
            </button>
          ) : (
            counts.overdue > 0 ? (
              <span className="bg-red-50 text-red-600 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-red-100 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse" /> {counts.overdue} OVERDUE TASK{counts.overdue > 1 ? "S" : ""}
              </span>
            ) : (
              <span className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-emerald-100 flex items-center gap-2">
                <CheckCircle size={13} /> ALL CAUGHT UP
              </span>
            )
          )}
        </div>
      </div>

      {/* Search & Filter Tabs */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1">
          {[
            { id: "All", label: "All Tasks", count: counts.all },
            { id: "Pending", label: "To Do", count: counts.pending },
            { id: "Submitted", label: "Submitted", count: counts.submitted },
            { id: "Graded", label: "Graded", count: counts.graded },
            { id: "Overdue", label: "Overdue", count: counts.overdue }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={cn(
                "px-4 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-all cursor-pointer flex items-center gap-2",
                activeFilter === tab.id
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-100 scale-102"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
              )}
            >
              <span>{tab.label}</span>
              <span
                className={cn(
                  "px-1.5 py-0.5 rounded-full text-[10px]",
                  activeFilter === tab.id ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                )}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search assignments or course code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-sm"
          />
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 gap-6">
        {filteredAssignments.map((assignment) => (
          <div
            key={assignment.id}
            onClick={() => {
              if (!isTeacher) handleOpenStudentSubmit(assignment);
            }}
            className={cn(
              "bg-white p-8 rounded-[40px] border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:shadow-xl transition-all hover:scale-[1.005] cursor-pointer",
              assignment.status === "Submitted"
                ? "border-emerald-100"
                : assignment.status === "Overdue"
                ? "border-red-100"
                : "border-indigo-100"
            )}
          >
            <div className="flex items-start md:items-center gap-6">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-inner shrink-0">
                <FileEdit size={28} />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider bg-indigo-50 px-2 py-0.5 rounded-md">
                    {assignment.courseId} • Max: {assignment.maxPoints} pts
                  </span>
                  <div className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider flex items-center gap-1">
                    <Clock size={11} /> DUE: {assignment.dueDate}
                  </span>
                </div>
                <h4 className="text-xl font-black text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors uppercase">
                  {assignment.title}
                </h4>
                {assignment.description && (
                  <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-xl">
                    {assignment.description}
                  </p>
                )}
                {assignment.submittedFile && (
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg mt-1">
                    <Paperclip size={12} />
                    <span>Attached: {assignment.submittedFile}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100">
              {assignment.grade && (
                <div className="text-right">
                  <span className="text-[10px] font-black uppercase text-slate-400 block">Score</span>
                  <span className="text-2xl font-black italic tracking-tighter text-indigo-600">
                    {assignment.grade}
                  </span>
                </div>
              )}
              <div className="flex flex-col items-end gap-2.5">
                <span
                  className={cn(
                    "px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest",
                    assignment.status === "Submitted"
                      ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                      : assignment.status === "Overdue"
                      ? "bg-red-50 text-red-600 border border-red-200"
                      : assignment.status === "Graded"
                      ? "bg-blue-50 text-blue-600 border border-blue-200"
                      : "bg-amber-50 text-amber-700 border border-amber-200"
                  )}
                >
                  {assignment.status}
                </span>

                {isTeacher ? (
                  assignment.status === "Submitted" && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedAssignment(assignment);
                        setIsGradeModalOpen(true);
                      }}
                      className="text-[10px] font-black uppercase text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition-all group-hover:underline cursor-pointer"
                    >
                      Score Submission <Award size={12} />
                    </button>
                  )
                ) : (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenStudentSubmit(assignment);
                    }}
                    className="text-[10px] font-black uppercase text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5 transition-all bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-xl cursor-pointer"
                  >
                    {assignment.status === "Pending" ? (
                      <>
                        Submit File <Upload size={12} />
                      </>
                    ) : assignment.status === "Submitted" ? (
                      <>
                        View Details <FileCheck size={12} className="text-emerald-600" />
                      </>
                    ) : assignment.status === "Graded" ? (
                      <>
                        Review Feedback <Award size={12} className="text-blue-600" />
                      </>
                    ) : (
                      <>
                        Late Turn In <Upload size={12} />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {filteredAssignments.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <FileEdit size={48} className="mx-auto text-slate-300 mb-3" />
            <h3 className="text-base font-black text-slate-800 mb-1">No Assignments Found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              {searchQuery || activeFilter !== "All"
                ? "No tasks match your current filter or search criteria."
                : "You have no assignments at this time."}
            </p>
            {(searchQuery || activeFilter !== "All") && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveFilter("All");
                }}
                className="mt-3 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-xs transition-all cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* Student Homework Submission Modal */}
      {isStudentModalOpen && selectedStudentAssignment && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg shadow-2xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black">
                  <FileEdit size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight">{selectedStudentAssignment.title}</h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {selectedStudentAssignment.courseId} • Due {selectedStudentAssignment.dueDate} • Max {selectedStudentAssignment.maxPoints} pts
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsStudentModalOpen(false)}
                className="p-2 hover:bg-slate-200/60 rounded-xl transition-all cursor-pointer"
              >
                <X size={18} className="text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              {/* Status Header */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div>
                  <span className="text-[10px] font-black uppercase text-slate-400">Current Status</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span
                      className={cn(
                        "px-3 py-1 rounded-xl text-xs font-black uppercase",
                        selectedStudentAssignment.status === "Submitted"
                          ? "bg-emerald-100 text-emerald-700"
                          : selectedStudentAssignment.status === "Graded"
                          ? "bg-blue-100 text-blue-700"
                          : selectedStudentAssignment.status === "Overdue"
                          ? "bg-rose-100 text-rose-700"
                          : "bg-amber-100 text-amber-700"
                      )}
                    >
                      {selectedStudentAssignment.status}
                    </span>
                    {selectedStudentAssignment.grade && (
                      <span className="text-sm font-black text-indigo-600">
                        Score: {selectedStudentAssignment.grade}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-black uppercase text-slate-400">Due Date</span>
                  <p className="text-xs font-bold text-slate-700 mt-0.5 flex items-center gap-1">
                    <Calendar size={12} className="text-slate-400" />
                    {selectedStudentAssignment.dueDate}
                  </p>
                </div>
              </div>

              {/* Instructions */}
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">Teacher Instructions</h4>
                <div className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  {selectedStudentAssignment.description ||
                    "Solve the exercises thoroughly. Submit either a scanned PDF or formatted document before the deadline."}
                </div>
              </div>

              {/* Existing Submission Record if any */}
              {selectedStudentAssignment.submissionDate && (
                <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-800">
                    <span className="flex items-center gap-1.5">
                      <FileCheck size={16} className="text-emerald-600" />
                      Submitted on {selectedStudentAssignment.submissionDate}
                    </span>
                    <span className="text-[10px] uppercase font-black px-2 py-0.5 bg-emerald-100 rounded-md">Received</span>
                  </div>
                  <div className="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-emerald-100 text-xs text-slate-700">
                    <span className="flex items-center gap-2 truncate">
                      <Paperclip size={13} className="text-emerald-600 shrink-0" />
                      <span className="font-semibold truncate">{selectedStudentAssignment.submittedFile}</span>
                    </span>
                    <span className="text-[10px] text-slate-400 shrink-0">1.8 MB PDF</span>
                  </div>
                  {selectedStudentAssignment.studentNotes && (
                    <p className="text-[11px] text-slate-500 italic mt-1">
                      Student note: "{selectedStudentAssignment.studentNotes}"
                    </p>
                  )}
                </div>
              )}

              {/* Upload Form */}
              <form onSubmit={handleStudentSubmit} className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                    {selectedStudentAssignment.status === "Submitted"
                      ? "Upload Revised Solution File"
                      : "Attach Solution File"}
                  </label>
                  <div className="border-2 border-dashed border-slate-200 rounded-2xl p-5 text-center bg-slate-50/50 hover:bg-slate-50 hover:border-indigo-300 transition-all cursor-pointer">
                    <input
                      type="file"
                      id="homework-file-upload"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setSubmissionFile(e.target.files[0].name);
                        }
                      }}
                    />
                    <label htmlFor="homework-file-upload" className="cursor-pointer flex flex-col items-center">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2">
                        <Upload size={18} />
                      </div>
                      <span className="text-xs font-bold text-slate-700">
                        {submissionFile || "Click to browse or drag & drop"}
                      </span>
                      <span className="text-[10px] text-slate-400 mt-1">PDF, DOCX, or PNG (up to 15MB)</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-1.5">
                    Student Notes / Comments (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={studentNotes}
                    onChange={(e) => setStudentNotes(e.target.value)}
                    placeholder="e.g. Completed questions 1 through 10. Attached additional working for question 7."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-xs outline-none transition-all resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setIsStudentModalOpen(false)}
                    className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shadow-md shadow-indigo-100 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Uploading Solution...</span>
                    ) : submitSuccess ? (
                      <span className="flex items-center gap-1.5">
                        <CheckCheck size={16} /> Submitted Successfully!
                      </span>
                    ) : (
                      <span>
                        {selectedStudentAssignment.status === "Submitted"
                          ? "Resubmit Solution"
                          : "Submit Homework"}
                      </span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Create Assignment Modal (Teachers) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Configure New Homework</h3>
                <p className="text-sm text-slate-500 mt-1">Set up assignment parameters for your subject</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                title="Close modal"
                aria-label="Close modal"
                className="p-2 hover:bg-slate-100 rounded-xl transition-all"
              >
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
                  {subjects.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.code} - {s.name}
                    </option>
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

      {/* Grade Submission Modal (Teachers) */}
      {isGradeModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Score Homework Submission</h3>
                <p className="text-sm text-slate-500 mt-1">
                  Assign result for: <span className="font-bold text-indigo-600">{selectedAssignment?.title}</span>
                </p>
              </div>
              <button
                onClick={() => setIsGradeModalOpen(false)}
                title="Close grade modal"
                aria-label="Close grade modal"
                className="p-2 hover:bg-slate-100 rounded-xl transition-all"
              >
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
                  {students.map((s) => (
                    <option key={s.userId} value={s.userId}>
                      {s.displayName || s.studentId}
                    </option>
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
