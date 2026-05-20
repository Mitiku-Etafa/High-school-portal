import { useState, useEffect } from "react";
import { CheckCircle2, XCircle, Eye, FileText, Users, User } from "lucide-react";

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
  approvedBy?: string;
  approvedAt?: string;
  visibleToStudent: boolean;
  visibleToParent: boolean;
  createdAt?: string;
}

export default function AdminGradeApproval() {
  const [reports, setReports] = useState<GradeReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState<GradeReport | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [approvalForm, setApprovalForm] = useState({
    visibleToStudent: true,
    visibleToParent: true,
    remarks: "",
  });

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await fetch("/api/grade-reports/pending");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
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

  const handleApprove = async () => {
    if (!selectedReport?.id) return;
    
    try {
      await fetch(`/api/grade-reports/${selectedReport.id}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          adminId: "admin-1",
          visibleToStudent: approvalForm.visibleToStudent,
          visibleToParent: approvalForm.visibleToParent,
        }),
      });
      
      setIsModalOpen(false);
      setSelectedReport(null);
      fetchReports();
    } catch (error) {
      console.error("Failed to approve report:", error);
    }
  };

  const handleReject = async () => {
    if (!selectedReport?.id) return;
    
    try {
      await fetch(`/api/grade-reports/${selectedReport.id}/reject`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ remarks: approvalForm.remarks }),
      });
      
      setIsModalOpen(false);
      setSelectedReport(null);
      fetchReports();
    } catch (error) {
      console.error("Failed to reject report:", error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-amber-50 text-amber-600";
      case "approved":
        return "bg-emerald-50 text-emerald-600";
      case "rejected":
        return "bg-red-50 text-red-600";
      default:
        return "bg-slate-50 text-slate-600";
    }
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-4xl font-black text-indigo-600 tracking-tightest">
            Result Report Approval
          </h1>
          <p className="text-slate-500 font-medium text-sm mt-1">Result Administration</p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      ) : reports.length === 0 ? (
        <div className="text-center py-20">
          <FileText size={48} className="mx-auto text-slate-300 mb-4" />
          <p className="text-slate-500">No pending result reports to review</p>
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
                      <span className={`${getStatusColor(report.status)} px-3 py-1 rounded-xl text-[10px] font-bold uppercase tracking-widest`}>
                        {report.status}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400">{formatDate(report.createdAt)}</span>
                    </div>
                    <h4 className="text-xl font-black text-slate-900 tracking-tight">{report.courseName}</h4>
                    {report.courseCode && (
                      <p className="text-sm text-slate-500">{report.courseCode}</p>
                    )}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Result</p>
                        <p className="font-black text-2xl text-slate-900">{report.grade}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Score</p>
                        <p className="font-black text-2xl text-slate-900">{report.score}%</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Academic Year</p>
                        <p className="font-bold text-slate-700">{report.academicYear}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Semester</p>
                        <p className="font-bold text-slate-700">{report.semester}</p>
                      </div>
                    </div>
                    {report.remarks && (
                      <div className="mt-3 p-3 bg-slate-50 rounded-xl">
                        <p className="text-sm text-slate-600">{report.remarks}</p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-3 ml-4">
                  <button
                    type="button"
                    title="View report"
                    onClick={() => {
                      setSelectedReport(report);
                      setApprovalForm({
                        visibleToStudent: true,
                        visibleToParent: true,
                        remarks: "",
                      });
                      setIsModalOpen(true);
                    }}
                    className="p-3 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-2xl transition-all"
                  >
                    <Eye size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && selectedReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[32px] w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Review Result Report</h3>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl mb-6">
                <h4 className="font-bold text-slate-900 text-lg mb-4">{selectedReport.courseName}</h4>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Result</p>
                    <p className="text-3xl font-black text-slate-900">{selectedReport.grade}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Score</p>
                    <p className="text-3xl font-black text-slate-900">{selectedReport.score}%</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Academic Year</p>
                    <p className="font-bold text-slate-700">{selectedReport.academicYear}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Semester</p>
                    <p className="font-bold text-slate-700">{selectedReport.semester}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-5 mb-8">
                <h5 className="font-bold text-slate-900">Visibility Settings</h5>
                <label className="flex items-center gap-3 p-4 rounded-2xl border border-slate-200">
                  <input
                    type="checkbox"
                    checked={approvalForm.visibleToStudent}
                    onChange={(e) => setApprovalForm({ ...approvalForm, visibleToStudent: e.target.checked })}
                    className="w-5 h-5 text-indigo-600"
                  />
                  <div className="flex items-center gap-2">
                    <User size={20} className="text-slate-500" />
                    <span className="font-medium text-slate-700">Visible to Student</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 rounded-2xl border border-slate-200">
                  <input
                    type="checkbox"
                    checked={approvalForm.visibleToParent}
                    onChange={(e) => setApprovalForm({ ...approvalForm, visibleToParent: e.target.checked })}
                    className="w-5 h-5 text-indigo-600"
                  />
                  <div className="flex items-center gap-2">
                    <Users size={20} className="text-slate-500" />
                    <span className="font-medium text-slate-700">Visible to Parent</span>
                  </div>
                </label>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Rejection Remarks (if rejecting)</label>
                  <textarea
                    rows={3}
                    value={approvalForm.remarks}
                    onChange={(e) => setApprovalForm({ ...approvalForm, remarks: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none"
                    placeholder="Enter remarks if rejecting..."
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-6 py-3 rounded-2xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleReject}
                  className="flex-1 px-6 py-3 rounded-2xl bg-red-600 text-white font-bold hover:bg-red-700 transition-all flex items-center justify-center gap-2"
                >
                  <XCircle size={18} />
                  Reject
                </button>
                <button
                  type="button"
                  onClick={handleApprove}
                  className="flex-1 px-6 py-3 rounded-2xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={18} />
                  Approve & Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
