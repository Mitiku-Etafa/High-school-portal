import React, { useState } from "react";
import { PlusCircle, FileText, Clock, ShieldCheck, ChevronRight, X, Check, HelpCircle, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Question {
  id: number;
  text: string;
  type: "multiple-choice" | "free-response";
  options?: string[];
  correctAnswer?: string;
}

export default function CreateExam() {
  const navigate = useNavigate();
  const [subject, setSubject] = useState("MATH-9");
  const [examType, setExamType] = useState("Midterm Examination");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  // New Question Form State
  const [qText, setQText] = useState("");
  const [qType, setQType] = useState<"multiple-choice" | "free-response">("multiple-choice");
  const [qOptions, setQOptions] = useState<string[]>(["", "", "", ""]);
  const [qCorrect, setQCorrect] = useState("");

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const newQ: Question = {
      id: Date.now(),
      text: qText,
      type: qType,
      options: qType === "multiple-choice" ? qOptions.filter(Boolean) : undefined,
      correctAnswer: qCorrect
    };

    setQuestions(prev => [...prev, newQ]);
    setIsQuestionModalOpen(false);
    // Reset form
    setQText("");
    setQOptions(["", "", "", ""]);
    setQCorrect("");
  };

  const handleOptionChange = (index: number, val: string) => {
    const updated = [...qOptions];
    updated[index] = val;
    setQOptions(updated);
  };

  const handleDeleteQuestion = (id: number) => {
    setQuestions(prev => prev.filter(q => q.id !== id));
  };

  const handlePublish = (status: "draft" | "publish") => {
    setSubmitStatus("saving");
    setTimeout(() => {
      setSubmitStatus("success");
      setTimeout(() => {
        setSubmitStatus(null);
        navigate("/");
      }, 1500);
    }, 1000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 mb-2">Teacher Examination Portal</p>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Configure New Assessment</h2>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm space-y-8">
          <div className="space-y-6">
            <h3 className="text-xl font-black text-slate-900 tracking-tight border-b border-slate-50 pb-4">Assessment Meta-Data</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Assigned Subject</label>
                <select 
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-slate-50 border-none rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="MATH-9">MATH-9: Grade 9 Mathematics</option>
                  <option value="ENG-10">ENG-10: Grade 10 English</option>
                  <option value="PHY-11">PHY-11: Grade 11 Physics</option>
                  <option value="CHEM-12">CHEM-12: Grade 12 Chemistry</option>
                  <option value="BIO-11">BIO-11: Grade 11 Biology</option>
                  <option value="HIST-10">HIST-10: Grade 10 History</option>
                  <option value="GEO-9">GEO-9: Grade 9 Geography</option>
                  <option value="CIV-12">CIV-12: Grade 12 Civics</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Exam Type</label>
                <select 
                  value={examType}
                  onChange={(e) => setExamType(e.target.value)}
                  className="w-full bg-slate-50 border-none rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Midterm Examination">Midterm Examination</option>
                  <option value="Final Examination">Final Examination</option>
                  <option value="Diagnostic Quiz">Diagnostic Quiz</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-slate-50 pb-4">
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Question Bank Construction</h3>
              <span className="text-[10px] font-bold bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full uppercase tracking-widest">
                {questions.length} Questions Added
              </span>
            </div>

            {questions.length > 0 && (
              <div className="space-y-4">
                {questions.map((q, idx) => (
                  <div key={q.id} className="p-6 border border-slate-100 rounded-2xl bg-slate-50/30 flex items-start justify-between group">
                    <div className="space-y-2">
                      <p className="text-xs font-black text-indigo-600 uppercase tracking-widest">Question {idx + 1} ({q.type})</p>
                      <h4 className="text-base font-black text-slate-800">{q.text}</h4>
                      {q.options && (
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          {q.options.map((opt, i) => (
                            <span key={i} className={`text-xs px-3 py-1.5 rounded-lg border ${q.correctAnswer === opt ? "bg-emerald-50 border-emerald-200 text-emerald-700 font-bold" : "bg-white border-slate-200 text-slate-500"}`}>
                              {opt}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <button 
                      onClick={() => handleDeleteQuestion(q.id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="p-10 border-2 border-dashed border-slate-200 rounded-3xl text-center bg-slate-50/50">
              <PlusCircle className="mx-auto mb-4 text-slate-300" size={32} />
              <p className="text-sm font-bold text-slate-500 mb-6">Drop JSON question set or manually add items</p>
              <button 
                onClick={() => setIsQuestionModalOpen(true)}
                className="bg-slate-900 text-white px-8 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest active:scale-95 transition-all"
              >
                Add Question
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-8 border-t border-slate-50">
            <button 
              disabled={submitStatus !== null}
              onClick={() => handlePublish("draft")}
              className="px-8 py-4 text-xs font-black uppercase text-slate-400 hover:text-slate-900 transition-all disabled:opacity-50"
            >
              {submitStatus === "saving" ? "Saving..." : "Save as Draft"}
            </button>
            <button 
              disabled={submitStatus !== null}
              onClick={() => handlePublish("publish")}
              className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50 flex items-center gap-2"
            >
              {submitStatus === "success" ? (
                <>
                  <Check size={16} /> Published!
                </>
              ) : "Publish to Students"}
            </button>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-slate-900 p-8 rounded-[40px] text-white">
            <ShieldCheck className="mb-6 text-indigo-400" size={32} />
            <h4 className="text-xl font-bold mb-2">Integrity Lock</h4>
            <p className="text-slate-400 text-xs leading-relaxed italic">
              Once published, the exam set is encrypted. All student sessions will be monitored by school security systems to prevent cross-referencing.
            </p>
          </div>
          
          <div 
            onClick={() => alert("Simulating Student Interface Exam Preview Mode...")}
            className="bg-indigo-50 p-8 rounded-[40px] border border-indigo-100 flex items-center justify-between group cursor-pointer hover:bg-indigo-100 transition-all"
          >
            <div>
              <p className="text-[10px] font-black uppercase text-indigo-600 tracking-widest mb-1">Preview Mode</p>
              <h4 className="text-lg font-black text-indigo-900">Student Interface</h4>
            </div>
            <ChevronRight className="text-indigo-600 group-hover:translate-x-2 transition-transform" />
          </div>
        </div>
      </div>

      {/* Add Question Modal */}
      {isQuestionModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Add Exam Question</h3>
                <p className="text-sm text-slate-500 mt-1">Configure question parameters and solutions</p>
              </div>
              <button onClick={() => setIsQuestionModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-all">
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleAddQuestion} className="p-8 space-y-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Question Type</label>
                <div className="flex gap-4">
                  <label className="flex-1 flex items-center gap-2 p-3 border rounded-xl cursor-pointer hover:bg-indigo-50/50">
                    <input 
                      type="radio" 
                      name="qtype" 
                      checked={qType === "multiple-choice"} 
                      onChange={() => setQType("multiple-choice")} 
                    />
                    <span className="text-xs font-bold text-slate-700">Multiple Choice</span>
                  </label>
                  <label className="flex-1 flex items-center gap-2 p-3 border rounded-xl cursor-pointer hover:bg-indigo-50/50">
                    <input 
                      type="radio" 
                      name="qtype" 
                      checked={qType === "free-response"} 
                      onChange={() => setQType("free-response")} 
                    />
                    <span className="text-xs font-bold text-slate-700">Free Response</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Question Text</label>
                <input
                  type="text"
                  required
                  value={qText}
                  onChange={(e) => setQText(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  placeholder="e.g. Which of the following is a primitive data type in Java?"
                />
              </div>

              {qType === "multiple-choice" && (
                <div className="space-y-3">
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400">Options</label>
                  {qOptions.map((opt, idx) => (
                    <input
                      key={idx}
                      type="text"
                      required
                      value={opt}
                      onChange={(e) => handleOptionChange(idx, e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-xs font-medium"
                      placeholder={`Option ${idx + 1}`}
                    />
                  ))}
                </div>
              )}

              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Correct Answer (Optional)</label>
                <input
                  type="text"
                  value={qCorrect}
                  onChange={(e) => setQCorrect(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  placeholder="e.g. int"
                />
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-50">
                <button
                  type="button"
                  onClick={() => setIsQuestionModalOpen(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all text-xs uppercase tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-black hover:bg-indigo-700 active:scale-95 transition-all text-xs uppercase tracking-widest text-center"
                >
                  Add to Exam
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
