import React, { useState, useEffect } from "react";
import { FileText, GraduationCap, Calendar, Award } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface GradeReport {
  id?: number;
  teacherId: string;
  studentId: string;
  academicYear: string;
  semester: string;
  courseName: string;
  courseCode?: string;
  grade: string;
  score: number;
  remarks?: string;
  status: "pending" | "approved" | "rejected";
  approvedAt?: string;
  createdAt?: string;
}

export default function GradeView() {
  const { user, role } = useAuth();
  const [reports, setReports] = useState<GradeReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && role) {
      fetchReports();
    }
  }, [user, role]);

  const fetchReports = async () => {
    try {
      let endpoint;
      if (role === "student") {
        endpoint = `/api/grade-reports/student/${user?.id}`;
      } else if (role === "parent") {
        const resParent = await fetch(`/api/parents/${user?.id}`);
        if (!resParent.ok) {
          setReports([]);
          return;
        }
        const parentData = await resParent.json();
        const studentIds = parentData.linkedStudentIds || [];
        if (studentIds.length === 0) {
          setReports([]);
          return;
        }
        endpoint = `/api/grade-reports/parent/${studentIds.join(",")}`;
      } else {
        return;
      }
      
      const response = await fetch(endpoint);
      if (!response.ok) {
        setReports([]);
        return;
      }
      const data = await response.json();
      setReports(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch reports:", error);
      setReports([]);
    } finally {
      setLoading(false);
    }
  };

  const getGradeColor = (grade: string) => {
    const firstChar = grade.charAt(0).toUpperCase();
    if (firstChar === 'A') return "text-emerald-600 bg-emerald-50";
    if (firstChar === 'B') return "text-blue-600 bg-blue-50";
    if (firstChar === 'C') return "text-amber-600 bg-amber-50";
    if (firstChar === 'D') return "text-orange-600 bg-orange-50";
    return "text-red-600 bg-red-50";
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Result Reports
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Academic Records</p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      ) : reports.length === 0 ? (
        <div className="text-center py-20">
          <Award size={48} className="mx-auto text-slate-300 mb-4" />
          <p className="text-slate-500">No grade reports available yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {reports.map((report) => (
            <div key={report.id} className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex gap-6 flex-1">
                  <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shrink-0">
                    <FileText size={24} />
                  </div>
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-xl text-[10px] font-bold uppercase tracking-widest">
                        Approved
                      </span>
                      {report.courseCode && (
                        <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-xl text-[10px] font-bold uppercase tracking-widest">
                          {report.courseCode}
                        </span>
                      )}
                      <span className="text-[10px] font-bold text-slate-400">
                        {formatDate(report.approvedAt || report.createdAt)}
                      </span>
                    </div>
                    <h4 className="text-xl font-black text-slate-900 tracking-tight">{report.courseName}</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Grade</p>
                        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl font-black text-2xl ${getGradeColor(report.grade)}`}>
                          {report.grade}
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Score</p>
                        <p className="font-black text-2xl text-slate-900">{report.score}%</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Academic Year</p>
                        <p className="font-bold text-slate-700">{report.academicYear}</p>
                        <p className="text-sm text-slate-500">{report.semester}</p>
                      </div>
                    </div>
                    {report.remarks && (
                      <div className="mt-4 p-4 bg-slate-50 rounded-2xl">
                        <p className="text-sm text-slate-600">{report.remarks}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
