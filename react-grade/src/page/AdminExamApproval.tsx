import React, { useState } from "react";
import {
  FileCheck,
  CheckCircle,
  XCircle,
  Eye,
  Search,
  Filter,
  AlertCircle,
  X,
  BookOpen,
  Clock,
  User,
  Check
} from "lucide-react";

interface ExamPaper {
  id: string;
  title: string;
  courseCode: string;
  courseName: string;
  submittedBy: string;
  questionsCount: number;
  durationMinutes: number;
  totalMarks: number;
  version: string;
  status: "pending" | "approved" | "flagged";
  submittedAt: string;
  feedback?: string;
  sampleQuestions: {
    number: number;
    question: string;
    type: "multiple_choice" | "essay" | "problem";
    marks: number;
  }[];
}

const initialPapers: ExamPaper[] = [
  {
    id: "1",
    title: "Algebra I - Final Examination",
    courseCode: "MATH-101",
    courseName: "Mathematics Grade 10",
    submittedBy: "Mr. Tesfaye Abebe",
    questionsCount: 35,
    durationMinutes: 90,
    totalMarks: 100,
    version: "1.0",
    status: "pending",
    submittedAt: "2026-08-05 10:30 AM",
    sampleQuestions: [
      { number: 1, question: "Solve for x: 3x + 12 = 45", type: "multiple_choice", marks: 2 },
      { number: 2, question: "Factor the polynomial: x^2 - 7x + 12", type: "problem", marks: 5 },
      { number: 3, question: "Explain the quadratic formula derivation step by step.", type: "essay", marks: 10 },
    ]
  },
  {
    id: "2",
    title: "Advanced Physics Mechanics Midterm",
    courseCode: "PHY-201",
    courseName: "Physics Grade 11",
    submittedBy: "Mr. Daniel Tekle",
    questionsCount: 25,
    durationMinutes: 120,
    totalMarks: 100,
    version: "1.2",
    status: "pending",
    submittedAt: "2026-08-06 02:15 PM",
    sampleQuestions: [
      { number: 1, question: "State Newton's Second Law of Motion.", type: "multiple_choice", marks: 2 },
      { number: 2, question: "Calculate the momentum of a 1500kg car moving at 25m/s.", type: "problem", marks: 6 },
    ]
  },
  {
    id: "3",
    title: "Ethiopian History Grade 9 Midterm",
    courseCode: "HIST-101",
    courseName: "History Grade 9",
    submittedBy: "Ms. Birtukan Haile",
    questionsCount: 40,
    durationMinutes: 60,
    totalMarks: 50,
    version: "1.0",
    status: "approved",
    submittedAt: "2026-08-01 09:00 AM",
    sampleQuestions: [
      { number: 1, question: "Which battle took place in 1896?", type: "multiple_choice", marks: 1 },
    ]
  },
  {
    id: "4",
    title: "Organic Chemistry Quiz 3",
    courseCode: "CHEM-201",
    courseName: "Chemistry Grade 12",
    submittedBy: "Mr. Solomon Worku",
    questionsCount: 20,
    durationMinutes: 45,
    totalMarks: 40,
    version: "0.9",
    status: "flagged",
    feedback: "Question #14 lacks clear option choices. Please revise before resubmission.",
    submittedAt: "2026-08-04 11:45 AM",
    sampleQuestions: [
      { number: 1, question: "Define functional group in organic compounds.", type: "essay", marks: 5 },
    ]
  }
];

export default function AdminExamApproval() {
  const [papers, setPapers] = useState<ExamPaper[]>(initialPapers);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "approved" | "flagged">("all");
  const [previewPaper, setPreviewPaper] = useState<ExamPaper | null>(null);
  const [flaggingPaper, setFlaggingPaper] = useState<ExamPaper | null>(null);
  const [flagFeedback, setFlagFeedback] = useState("");

  const filteredPapers = papers.filter((paper) => {
    const matchesSearch =
      paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.submittedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      paper.courseCode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || paper.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (id: string) => {
    setPapers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "approved", feedback: undefined } : p))
    );
    if (previewPaper?.id === id) {
      setPreviewPaper((prev) => (prev ? { ...prev, status: "approved" } : null));
    }
  };

  const handleFlagSubmit = () => {
    if (!flaggingPaper) return;
    setPapers((prev) =>
      prev.map((p) =>
        p.id === flaggingPaper.id
          ? { ...p, status: "flagged", feedback: flagFeedback || "Revisions requested by Examination Board." }
          : p
      )
    );
    setFlaggingPaper(null);
    setFlagFeedback("");
  };

  const pendingCount = papers.filter((p) => p.status === "pending").length;
  const approvedCount = papers.filter((p) => p.status === "approved").length;
  const flaggedCount = papers.filter((p) => p.status === "flagged").length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-indigo-600 tracking-tightest">
            Exam Paper Approval
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">
            Examination Board Verification & Quality Assurance
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-2xl text-center">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block">Pending</span>
            <span className="text-xl font-black text-indigo-700">{pendingCount}</span>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-2xl text-center">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block">Approved</span>
            <span className="text-xl font-black text-emerald-700">{approvedCount}</span>
          </div>
          <div className="bg-rose-50 border border-rose-100 px-4 py-2 rounded-2xl text-center">
            <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block">Flagged</span>
            <span className="text-xl font-black text-rose-700">{flaggedCount}</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-3xl border border-slate-200 shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search exam papers or teachers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50 text-sm outline-none focus:bg-white focus:border-indigo-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          {(["all", "pending", "approved", "flagged"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all whitespace-nowrap ${
                statusFilter === status
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-100"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Exam List */}
      <div className="grid grid-cols-1 gap-6">
        {filteredPapers.map((paper) => (
          <div
            key={paper.id}
            className="bg-white p-6 md:p-8 rounded-[32px] border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6 group hover:border-indigo-200 transition-all"
          >
            <div className="flex gap-6 items-start">
              <div
                className={`w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center transition-all shadow-sm ${
                  paper.status === "approved"
                    ? "bg-emerald-50 text-emerald-600"
                    : paper.status === "flagged"
                    ? "bg-rose-50 text-rose-600"
                    : "bg-indigo-50 text-indigo-600"
                }`}
              >
                <FileCheck size={28} />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">
                    SUBMITTED BY {paper.submittedBy} • {paper.courseCode}
                  </p>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      paper.status === "approved"
                        ? "bg-emerald-100 text-emerald-700"
                        : paper.status === "flagged"
                        ? "bg-rose-100 text-rose-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {paper.status}
                  </span>
                </div>

                <h4 className="text-xl font-black text-slate-900 tracking-tight">
                  {paper.title}
                </h4>

                <div className="flex items-center gap-3 flex-wrap pt-1 text-xs text-slate-500 font-medium">
                  <span className="bg-slate-100 px-2.5 py-1 rounded-lg text-slate-700 font-bold">
                    {paper.questionsCount} Questions
                  </span>
                  <span>Duration: {paper.durationMinutes} mins</span>
                  <span>Total: {paper.totalMarks} Marks</span>
                  <span>v{paper.version}</span>
                </div>

                {paper.feedback && (
                  <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-100 p-2.5 rounded-xl mt-2">
                    Feedback: {paper.feedback}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap shrink-0 border-t pt-4 lg:border-t-0 lg:pt-0 border-slate-100">
              <button
                onClick={() => setPreviewPaper(paper)}
                className="flex items-center gap-2 px-5 py-2.5 border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all"
              >
                <Eye size={16} /> Review Paper
              </button>

              {paper.status !== "flagged" && (
                <button
                  onClick={() => {
                    setFlaggingPaper(paper);
                    setFlagFeedback(paper.feedback || "");
                  }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-rose-50 text-rose-600 border border-rose-100 rounded-2xl text-xs font-bold hover:bg-rose-100 transition-all"
                >
                  <XCircle size={16} /> Flag Issues
                </button>
              )}

              {paper.status !== "approved" && (
                <button
                  onClick={() => handleApprove(paper.id)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-2xl text-xs font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
                >
                  <CheckCircle size={16} /> Seal & Approve
                </button>
              )}
            </div>
          </div>
        ))}

        {filteredPapers.length === 0 && (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500">
            No examination papers match your current filters.
          </div>
        )}
      </div>

      {/* Review Modal */}
      {previewPaper && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div>
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                  {previewPaper.courseCode} • {previewPaper.courseName}
                </span>
                <h3 className="text-xl font-black text-slate-900">{previewPaper.title}</h3>
              </div>
              <button
                onClick={() => setPreviewPaper(null)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-6 overflow-y-auto">
              <div className="grid grid-cols-3 gap-3 bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100 text-center">
                <div>
                  <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider block">Duration</span>
                  <span className="text-base font-black text-indigo-900">{previewPaper.durationMinutes} Mins</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider block">Questions</span>
                  <span className="text-base font-black text-indigo-900">{previewPaper.questionsCount}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider block">Total Marks</span>
                  <span className="text-base font-black text-indigo-900">{previewPaper.totalMarks}</span>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-black text-slate-700 uppercase tracking-wider">
                  Sample Paper Items Preview
                </h4>
                {previewPaper.sampleQuestions.map((q) => (
                  <div key={q.number} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                      <span>Question #{q.number} ({q.type.replace("_", " ")})</span>
                      <span className="text-indigo-600 font-extrabold">{q.marks} Marks</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-800">{q.question}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
              <button
                onClick={() => setPreviewPaper(null)}
                className="px-5 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                Close
              </button>
              {previewPaper.status !== "approved" && (
                <button
                  onClick={() => handleApprove(previewPaper.id)}
                  className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-md hover:bg-indigo-700"
                >
                  Approve Paper
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Flag Modal */}
      {flaggingPaper && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-rose-600 flex items-center gap-2">
                <AlertCircle size={22} /> Flag Exam Paper Issues
              </h3>
              <button onClick={() => setFlaggingPaper(null)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <p className="text-xs text-slate-500 font-medium">
              Provide feedback for <span className="font-bold text-slate-800">{flaggingPaper.title}</span> so the instructor can correct the paper before final approval.
            </p>

            <textarea
              rows={4}
              value={flagFeedback}
              onChange={(e) => setFlagFeedback(e.target.value)}
              placeholder="Describe issues (e.g. formatting errors, missing options, answer key mismatch)..."
              className="w-full p-4 rounded-2xl border border-slate-200 bg-slate-50 text-sm outline-none focus:border-rose-400 focus:bg-white transition-all"
            />

            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setFlaggingPaper(null)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleFlagSubmit}
                className="px-5 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold shadow-md hover:bg-rose-700"
              >
                Submit Flag & Notify Teacher
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
