import React, { useEffect, useState } from "react";
import { BookOpen, Users, Settings, Plus, GraduationCap, Clock, ChevronRight, X, Check, FileText, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { cn } from "../lib/utils";

interface SubjectClass {
  title: string;
  id: string;
  students: number;
  term: string;
  color: string;
  status?: "Active" | "Preparation" | "Completed";
  average: string;
}

export default function TeacherCourses() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const token = localStorage.getItem("token");
  const [subjects, setSubjects] = useState<SubjectClass[]>([]);
  const [totalStudents, setTotalStudents] = useState<number>(0);
  const [resourceCount, setResourceCount] = useState<number>(0);
  const [pendingReports, setPendingReports] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTeacherCourses = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }
      try {
        const headers: HeadersInit = token ? { Authorization: `Bearer ${token}` } : {};
        const [statsRes, schedRes, resRes] = await Promise.all([
          fetch(`/api/analytics/teacher-stats/${user.id}`, { headers }),
          fetch(`/api/schedule/teacher/${user.id}`, { headers }),
          fetch("/api/resources", { headers }),
        ]);

        let stuCount = 0;
        if (statsRes.ok) {
          const stats = await statsRes.json();
          stuCount = Number(stats.totalStudents || 0);
          setTotalStudents(stuCount);
          setPendingReports(Number(stats.pendingGradeReports || 0));
          if (Array.isArray(stats.courses) && stats.courses.length > 0) {
            setSubjects(
              stats.courses.map((c: any) => ({
                title: c.subject || c.code || "Assigned Subject",
                id: c.code || c.subject || "SUBJ",
                students: Number(c.studentCount || 0),
                term: "Current Academic Year",
                color: "indigo",
                status: "Active",
                average: c.average ? `${c.average}%` : "N/A",
              }))
            );
          }
        }

        if (schedRes.ok) {
          const sched = await schedRes.json();
          if (Array.isArray(sched) && sched.length > 0) {
            setSubjects(prev => {
              if (prev.length > 0) return prev;
              const seen = new Set<string>();
              const list: SubjectClass[] = [];
              sched.forEach((s: any) => {
                const code = s.courseId || "COURSE";
                if (!seen.has(code)) {
                  seen.add(code);
                  list.push({
                    title: code,
                    id: code,
                    students: stuCount,
                    term: `${s.dayOfWeek || ""} ${s.startTime || ""}`.trim() || "Scheduled",
                    color: "indigo",
                    status: "Active",
                    average: "N/A",
                  });
                }
              });
              return list;
            });
          }
        }

        if (resRes.ok) {
          const rData = await resRes.json();
          setResourceCount(Array.isArray(rData) ? rData.length : 0);
        }
      } catch (err) {
        console.error("Failed to fetch teacher courses:", err);
      } finally {
        setLoading(false);
      }
    };
    loadTeacherCourses();
  }, [user?.id, token]);

  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [isManageDrawerOpen, setIsManageDrawerOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<SubjectClass | null>(null);

  // Form states
  const [reqSubjectName, setReqSubjectName] = useState("");
  const [reqGradeLevel, setReqGradeLevel] = useState("10");
  const [reqTemplate, setReqTemplate] = useState("AP College Board");
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const handleRequestSubject = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("saving");
    setTimeout(() => {
      setSubmitStatus("success");
      setTimeout(() => {
        setIsRequestModalOpen(false);
        setReqSubjectName("");
        setSubmitStatus(null);
      }, 1500);
    }, 1000);
  };

  const handleOpenManage = (subject: SubjectClass) => {
    setSelectedSubject(subject);
    setIsManageDrawerOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tightest flex items-center gap-3">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">My Subjects</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm">Subjects & Classes Portfolio</p>
        </div>
        <button 
          onClick={() => {
            setSubmitStatus(null);
            setIsRequestModalOpen(true);
          }}
          className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-bold text-sm tracking-tight flex items-center gap-2 shadow-xl shadow-slate-200 active:scale-95 transition-all"
        >
          <Plus size={20} /> Request New Subject
        </button>
      </div>

      {/* Grid of Courses */}
      {loading ? (
        <div className="p-10 text-center text-slate-500 text-sm font-semibold">Loading assigned classes...</div>
      ) : subjects.length === 0 ? (
        <div className="bg-white p-12 rounded-[32px] border border-slate-200 text-center space-y-2">
          <BookOpen size={28} className="mx-auto text-slate-400" />
          <h3 className="text-lg font-black text-slate-900">No Assigned Subjects Yet</h3>
          <p className="text-sm text-slate-500">No subject assignments or class schedules were found for your teacher account in the database.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {subjects.map(subject => (
            <SubjectCard 
              key={subject.id} 
              subject={subject}
              onClick={() => handleOpenManage(subject)} 
            />
          ))}
        </div>
      )}

      {/* Premium Stats Banner */}
      <div className="bg-indigo-600 p-12 rounded-[60px] text-white flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden shadow-2xl shadow-indigo-200">
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-6 relative z-10 flex-1">
          <GraduationCap size={48} className="text-indigo-200" />
          <h3 className="text-4xl font-black tracking-tighter italic max-w-sm underline decoration-white/20">High School Teacher Hub</h3>
          <p className="text-indigo-100 text-sm font-medium leading-relaxed max-w-md italic opacity-80">
            Manage your syllabus, result entry, and student performance analytics across all grade levels.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 relative z-10">
          <TeacherMetric label="STUDENTS" value={String(totalStudents)} />
          <TeacherMetric label="CLASSES" value={String(subjects.length)} />
          <TeacherMetric label="RESOURCES" value={String(resourceCount)} />
          <TeacherMetric label="PENDING GRADES" value={String(pendingReports)} />
        </div>
      </div>

      {/* Request Subject Modal */}
      {isRequestModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Request New Subject Assignment</h3>
                <p className="text-sm text-slate-500 mt-1">Submit request to academic administration</p>
              </div>
              <button onClick={() => setIsRequestModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-all">
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleRequestSubject} className="p-8 space-y-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Subject Name</label>
                <input
                  type="text"
                  required
                  value={reqSubjectName}
                  onChange={(e) => setReqSubjectName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  placeholder="e.g. AP Physics C"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Target Grade Level</label>
                  <select
                    value={reqGradeLevel}
                    onChange={(e) => setReqGradeLevel(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  >
                    <option value="9">Grade 9 (Freshman)</option>
                    <option value="10">Grade 10 (Sophomore)</option>
                    <option value="11">Grade 11 (Junior)</option>
                    <option value="12">Grade 12 (Senior)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Syllabus Template</label>
                  <select
                    value={reqTemplate}
                    onChange={(e) => setReqTemplate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-sm font-medium"
                  >
                    <option>AP College Board</option>
                    <option>Honors Program</option>
                    <option>Standard Curriculum</option>
                    <option>Elective Track</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-50">
                <button
                  type="button"
                  onClick={() => setIsRequestModalOpen(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all text-xs uppercase tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitStatus === "saving" || submitStatus === "success"}
                  className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-black hover:bg-indigo-700 active:scale-95 transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                >
                  {submitStatus === "saving" ? "Submitting..." : submitStatus === "success" ? "Submitted!" : "Submit Request"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Class Manage Drawer/Modal */}
      {isManageDrawerOpen && selectedSubject && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black uppercase text-indigo-600 tracking-widest">
                  Subject Administration
                </span>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
                  {selectedSubject.title}
                </h3>
              </div>
              <button 
                onClick={() => setIsManageDrawerOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl text-center border border-slate-100">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Enrolled</p>
                  <p className="text-lg font-black text-slate-800 mt-1">{selectedSubject.students}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl text-center border border-slate-100">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Average</p>
                  <p className="text-lg font-black text-indigo-600 mt-1">{selectedSubject.average}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl text-center border border-slate-100">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Status</p>
                  <p className="text-lg font-black text-emerald-600 mt-1">{selectedSubject.status}</p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Subject Operations</h4>
                
                <button
                  onClick={() => {
                    setIsManageDrawerOpen(false);
                    navigate("/teacher/grade-reports");
                  }}
                  className="w-full p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-600 hover:shadow-md transition-all text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="text-indigo-600" size={20} />
                    <div>
                      <p className="text-sm font-black text-slate-800">Result Registry & Reports</p>
                      <p className="text-[10px] text-slate-400 font-medium">Record results, exam scores & comments</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => {
                    setIsManageDrawerOpen(false);
                    navigate("/attendance-management");
                  }}
                  className="w-full p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-600 hover:shadow-md transition-all text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <Clock className="text-indigo-600" size={20} />
                    <div>
                      <p className="text-sm font-black text-slate-800">Track Attendance</p>
                      <p className="text-[10px] text-slate-400 font-medium">Record attendance roll call for today</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => {
                    setIsManageDrawerOpen(false);
                    navigate("/assignments");
                  }}
                  className="w-full p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-600 hover:shadow-md transition-all text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <BookOpen className="text-indigo-600" size={20} />
                    <div>
                      <p className="text-sm font-black text-slate-800">Manage Assignments</p>
                      <p className="text-[10px] text-slate-400 font-medium">Create worksheets, homework & track results</p>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-50">
                <button
                  onClick={() => setIsManageDrawerOpen(false)}
                  className="w-full py-3.5 rounded-2xl bg-slate-900 text-white font-black hover:bg-slate-800 transition-all text-xs uppercase tracking-widest text-center active:scale-95"
                >
                  Close Panel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TeacherMetric({ label, value }: any) {
  return (
    <div className="bg-white/10 border border-white/20 backdrop-blur-md p-6 rounded-3xl text-white w-32">
      <p className="text-[8px] font-black uppercase text-indigo-200 tracking-widest mb-1">{label}</p>
      <p className="text-2xl font-black italic tracking-tighter">{value}</p>
    </div>
  );
}

interface SubjectCardProps {
  subject: SubjectClass;
  onClick: () => void;
}

function SubjectCard({ subject, onClick }: SubjectCardProps) {
  return (
    <div 
      onClick={onClick}
      className="bg-white p-10 rounded-[48px] border border-slate-200 shadow-sm group hover:border-indigo-100 hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
    >
      <div>
        <div className="flex justify-between items-start mb-10">
          <div className="bg-slate-50 text-slate-400 w-16 h-16 rounded-[28px] flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-inner">
            <BookOpen size={32} />
          </div>
          <span className={cn(
            "px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest",
            subject.status === "Active" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-400"
          )}>
            {subject.status}
          </span>
        </div>

        <div className="space-y-1">
          <p className="text-[10px] font-black uppercase text-indigo-600 tracking-tighter italic">{subject.id} • {subject.term}</p>
          <h4 className="text-3xl font-black text-slate-900 tracking-tight leading-tight group-hover:text-indigo-600 transition-colors uppercase italic">{subject.title}</h4>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between pt-8 border-t border-slate-50">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-3">
            {[1, 2, 3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />)}
          </div>
          <p className="text-xs font-bold text-slate-500">{subject.students} Students</p>
        </div>
        <button className="text-[10px] font-black uppercase text-slate-300 group-hover:text-indigo-600 flex items-center gap-1 transition-all">
          MANAGE SUBJECT <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
