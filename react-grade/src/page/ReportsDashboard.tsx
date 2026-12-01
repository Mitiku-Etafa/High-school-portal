import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Users,
  User,
  CheckSquare,
  Award,
  History,
  Filter,
  Download,
  Search,
  ChevronLeft,
  ChevronRight,
  X,
  ArrowUpDown,
  Calendar,
  DollarSign,
  BookOpen,
  Clock,
  Activity,
  Sparkles
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import OfficialTranscriptModal from "../components/OfficialTranscriptModal";

type ReportType = "students" | "teachers" | "attendance" | "grades" | "audit" | "exams" | "fees";

interface Report {
  id: ReportType;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

interface ColumnDef<T = any> {
  key: string;
  label: string;
  render?: (value: any, row: T) => React.ReactNode;
  sortable?: boolean;
  width?: string;
}

interface FilterOption {
  value: string;
  label: string;
}

interface FilterConfig {
  key: string;
  label: string;
  type: "select" | "date" | "dateRange" | "search";
  options?: FilterOption[];
  placeholder?: string;
}

const StatusBadge = ({ status, type = "default" }: { status: string; type?: "default" | "attendance" | "fee" | "grade" }) => {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border bg-slate-50 text-slate-700 border-slate-300">
      {status}
    </span>
  );
};

const ScoreBar = ({ score }: { score: number }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden max-w-[100px]">
        <div className="h-full bg-slate-500 transition-all" style={{ width: `${Math.min(score, 100)}%` }} />
      </div>
      <span className="text-sm font-bold text-slate-700 min-w-[40px]">{score}%</span>
    </div>
  );
};

const reportColumns: Record<ReportType, ColumnDef[]> = {
  students: [
    { key: "id", label: "ID", sortable: true, width: "w-24" },
    { key: "name", label: "Student Full Name", sortable: true },
    { key: "grade", label: "Grade Level", sortable: true, render: (v) => <span className="px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap bg-slate-50 text-slate-700 border-slate-300">{v === '12' ? 'Preparatory II (Grade 12)' : v === '11' ? 'Preparatory I (Grade 11)' : v === '10' ? 'Sophomore (Grade 10)' : 'Freshman (Grade 9)'}</span> },
    { key: "stream", label: "Stream (ምስጢር)", sortable: true, render: (v) => <span className="px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap bg-slate-50 text-slate-700 border-slate-300">{v}</span> },
    { key: "section", label: "Section (ክፍል)", sortable: true, render: (v) => <span className="px-4 py-2 rounded-xl text-xs font-black border-2 whitespace-nowrap bg-slate-50 text-slate-700 border-slate-300">Section {v}</span> },
    { key: "age", label: "Age", sortable: true, render: (v) => <span className="font-bold text-slate-700 whitespace-nowrap">{v} years old</span> },
    { key: "gender", label: "Gender", render: (v) => <span className="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap bg-slate-50 text-slate-700 border border-slate-300">{v}</span> },
    { key: "email", label: "Email Address" },
    { key: "enrollmentDate", label: "Enrollment Date", sortable: true, render: (v) => <span className="flex items-center gap-2 text-slate-700 whitespace-nowrap"><Calendar size={14} />{v}</span> },
    { key: "status", label: "Account Status", render: (v) => <StatusBadge status={v} /> },
  ],
  teachers: [
    { key: "id", label: "ID", sortable: true, width: "w-24" },
    { key: "name", label: "Teacher Full Name", sortable: true },
    { key: "subject", label: "Subject Area", sortable: true, render: (v) => <span className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-50 text-slate-700 border border-slate-300 flex items-center gap-2 whitespace-nowrap"><BookOpen size={12} />{v}</span> },
    { key: "qualification", label: "Qualification", render: (v) => <span className="text-xs font-bold text-slate-700 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-300 whitespace-nowrap">{v}</span> },
    { key: "classes", label: "Sections Assigned", render: (v) => <span className="text-sm text-slate-700 font-medium whitespace-nowrap">{v}</span> },
    { key: "experience", label: "Years of Experience", sortable: true, render: (v) => <span className="flex items-center gap-1 text-slate-700 font-bold whitespace-nowrap"><Clock size={14} />{v} years</span> },
    { key: "email", label: "Email Address" },
    { key: "status", label: "Employment Status", render: (v) => <StatusBadge status={v} /> },
  ],
  attendance: [
    { key: "id", label: "ID", sortable: true, width: "w-24" },
    { key: "student", label: "Student Full Name", sortable: true },
    { key: "grade", label: "Grade Level", sortable: true, render: (v) => <span className="font-bold text-slate-700 whitespace-nowrap">Grade {v}</span> },
    { key: "stream", label: "Stream", sortable: true, render: (v) => <span className="px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap bg-slate-50 text-slate-700 border-slate-300">{v}</span> },
    { key: "section", label: "Section", sortable: true, render: (v) => <span className="px-4 py-2 rounded-xl text-xs font-black border-2 whitespace-nowrap bg-slate-50 text-slate-700 border-slate-300">Section {v}</span> },
    { key: "date", label: "Attendance Date", sortable: true, render: (v) => <span className="flex items-center gap-2 text-slate-700 whitespace-nowrap"><Calendar size={14} />{v}</span> },
    { key: "checkIn", label: "Check-In Time", render: (v) => v && <span className="text-sm text-slate-700 font-mono bg-slate-50 px-3 py-1.5 rounded-xl whitespace-nowrap border border-slate-300">{v}</span> },
    { key: "checkOut", label: "Check-Out Time", render: (v) => v && <span className="text-sm text-slate-700 font-mono bg-slate-50 px-3 py-1.5 rounded-xl whitespace-nowrap border border-slate-300">{v}</span> },
    { key: "status", label: "Attendance Status", render: (v) => <StatusBadge status={v} type="attendance" /> },
  ],
  grades: [
    { key: "id", label: "ID", sortable: true, width: "w-24" },
    { key: "student", label: "Student Full Name", sortable: true },
    { key: "grade", label: "Grade Level", sortable: true, render: (v) => <span className="font-bold text-slate-700 text-sm whitespace-nowrap">Grade {v}</span> },
    { key: "section", label: "Section (ክፍል)", sortable: true, render: (v) => <span className="px-4 py-2 rounded-xl text-xs font-black border-2 whitespace-nowrap bg-slate-50 text-slate-700 border-slate-300">Section {v}</span> },
    { key: "stream", label: "Stream (ምስጢር)", sortable: true, render: (v) => <span className="px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap bg-slate-50 text-slate-700 border-slate-300">{v}</span> },
    { key: "subject", label: "Subject", sortable: true, render: (v) => <span className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-50 text-slate-700 border border-slate-300 flex items-center gap-2 whitespace-nowrap"><BookOpen size={12} />{v}</span> },
    { key: "score", label: "Score Percentage", sortable: true, render: (v) => <ScoreBar score={v} /> },
    { key: "letterGrade", label: "Letter Grade", render: (v) => <StatusBadge status={v} type="grade" /> },
    { key: "term", label: "Academic Semester", sortable: true, render: (v) => <span className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-50 text-slate-700 border border-slate-300 whitespace-nowrap">{v}</span> },
    { key: "teacher", label: "Assigned Teacher", sortable: true, render: (v) => <span className="text-sm text-slate-700 font-medium whitespace-nowrap">{v}</span> },
    { key: "date", label: "Assessment Date", render: (v) => <span className="flex items-center gap-2 text-slate-700 whitespace-nowrap"><Calendar size={14} />{v}</span> },
  ],
  audit: [
    { key: "id", label: "Log ID", sortable: true, width: "w-24" },
    { key: "user", label: "User Email", sortable: true },
    { key: "role", label: "User Role", render: (v) => <span className="px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap capitalize bg-slate-50 text-slate-700 border-slate-300">{v}</span> },
    { key: "action", label: "Action Performed", sortable: true, render: (v) => <span className="flex items-center gap-2 whitespace-nowrap text-slate-700"><Activity size={14} className="text-slate-500" />{v}</span> },
    { key: "details", label: "Full Details" },
    { key: "timestamp", label: "Timestamp", sortable: true, render: (v) => <span className="flex items-center gap-2 text-slate-700 font-mono text-xs whitespace-nowrap"><Clock size={14} />{v}</span> },
    { key: "ipAddress", label: "IP Address", render: (v) => <span className="font-mono text-xs text-slate-700 bg-slate-50 px-3 py-1.5 rounded-xl whitespace-nowrap border border-slate-300">{v}</span> },
  ],
  exams: [
    { key: "id", label: "Exam ID", sortable: true, width: "w-24" },
    { key: "name", label: "Exam Full Name", sortable: true },
    { key: "subject", label: "Subject Area", sortable: true, render: (v) => <span className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-50 text-slate-700 border border-slate-300 flex items-center gap-2 whitespace-nowrap"><BookOpen size={12} />{v}</span> },
    { key: "grade", label: "Target Grade", sortable: true, render: (v) => <span className="font-bold text-slate-700 whitespace-nowrap">{v === 'All' ? 'All Grades' : `Grade ${v}`}</span> },
    { key: "stream", label: "Target Stream", sortable: true, render: (v) => <span className="px-3 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap bg-slate-50 text-slate-700 border-slate-300">{v}</span> },
    { key: "section", label: "Target Section", sortable: true, render: (v) => <span className="px-4 py-2 rounded-xl text-xs font-black border-2 whitespace-nowrap bg-slate-50 text-slate-700 border-slate-300">{v === 'All' ? 'All Sections' : `Section ${v}`}</span> },
    { key: "date", label: "Scheduled Exam Date", sortable: true, render: (v) => <span className="flex items-center gap-2 text-slate-700 whitespace-nowrap"><Calendar size={14} />{v}</span> },
    { key: "duration", label: "Exam Duration", render: (v) => <span className="flex items-center gap-2 text-slate-700 whitespace-nowrap"><Clock size={14} />{v}</span> },
    { key: "room", label: "Assigned Room", render: (v) => <span className="text-xs font-bold text-slate-700 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-300 whitespace-nowrap">{v}</span> },
    { key: "totalMarks", label: "Maximum Marks", sortable: true, render: (v) => <span className="font-black text-slate-700 text-lg whitespace-nowrap">{v} points</span> },
  ],
  fees: [
    { key: "id", label: "Transaction ID", sortable: true, width: "w-24" },
    { key: "student", label: "Student Full Name", sortable: true },
    { key: "grade", label: "Grade Level", sortable: true, render: (v) => <span className="font-bold text-slate-700 whitespace-nowrap">Grade {v}</span> },
    { key: "section", label: "Section", sortable: true, render: (v) => <span className="px-4 py-2 rounded-xl text-xs font-black border-2 whitespace-nowrap bg-slate-50 text-slate-700 border-slate-300">Section {v}</span> },
    { key: "term", label: "Academic Semester", sortable: true, render: (v) => <span className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-50 text-slate-700 border border-slate-300 whitespace-nowrap">{v}</span> },
    { key: "category", label: "Fee Category", sortable: true, render: (v) => <span className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-50 text-slate-700 border border-slate-300 whitespace-nowrap">{v}</span> },
    { key: "amount", label: "Total Amount", sortable: true, render: (v) => <span className="flex items-center gap-1.5 text-slate-900 font-black text-base whitespace-nowrap">ETB {String(v || 0).replace('$', '')}</span> },
    { key: "method", label: "Payment Method", render: (v) => v && v !== '-' ? <span className="text-xs font-bold text-slate-700 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-300 whitespace-nowrap">{v}</span> : <span className="text-slate-400">Not available</span> },
    { key: "date", label: "Payment Completed Date", render: (v) => v && v !== '-' ? <span className="flex items-center gap-2 text-slate-700 whitespace-nowrap"><Calendar size={14} />{v}</span> : <span className="text-slate-400">Pending payment</span> },
    { key: "status", label: "Payment Status", render: (v) => <StatusBadge status={v} type="fee" /> },
  ],
};

const reportFilters: Record<ReportType, FilterConfig[]> = {
  students: [
    { key: "status", label: "Status", type: "select", options: [{ value: "", label: "All Status" }, { value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" }] },
    { key: "stream", label: "Stream (የምስጢር)", type: "select", options: [{ value: "", label: "All Streams" }, { value: "Natural Science (ፍጣመ)", label: "Natural Science (ፍጣመ)" }, { value: "Social Science (ስሜት)", label: "Social Science (ስሜት)" }, { value: "Commerce (ንግድ)", label: "Commerce (ንግድ)" }] },
    { key: "section", label: "Section (ክፍል)", type: "select", options: [{ value: "", label: "All Sections" }, { value: "A", label: "Section A (ክፍል A)" }, { value: "B", label: "Section B (ክፍል B)" }, { value: "C", label: "Section C (ክፍል C)" }, { value: "D", label: "Section D (ክፍል D)" }] },
    { key: "gradeLevel", label: "Grade Level (ክፍል ደረጃ)", type: "select", options: [{ value: "", label: "All Levels" }, { value: "9", label: "Freshman (9)" }, { value: "10", label: "Sophomore (10)" }, { value: "11", label: "Preparatory I (11)" }, { value: "12", label: "Preparatory II (12)" }] },
  ],
  teachers: [
    { key: "status", label: "Status", type: "select", options: [{ value: "", label: "All Status" }, { value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" }] },
    { key: "subject", label: "Subject", type: "select", options: [{ value: "", label: "All Subjects" }, { value: "Mathematics", label: "Mathematics" }, { value: "English", label: "English" }, { value: "Physics", label: "Physics" }, { value: "Chemistry", label: "Chemistry" }, { value: "Biology", label: "Biology" }, { value: "History", label: "History" }, { value: "Geography", label: "Geography" }, { value: "Economics", label: "Economics" }, { value: "Business", label: "Business" }, { value: "Accounting", label: "Accounting" }, { value: "Civics", label: "Civics" }, { value: "Amharic", label: "Amharic" }] },
  ],
  attendance: [
    { key: "status", label: "Attendance", type: "select", options: [{ value: "", label: "All" }, { value: "Present", label: "Present" }, { value: "Absent", label: "Absent" }, { value: "Late", label: "Late" }] },
    { key: "stream", label: "Stream", type: "select", options: [{ value: "", label: "All Streams" }, { value: "Natural Science (ፍጣመ)", label: "Natural Science" }, { value: "Social Science (ስሜት)", label: "Social Science" }, { value: "Commerce (ንግድ)", label: "Commerce" }] },
    { key: "section", label: "Section", type: "select", options: [{ value: "", label: "All Sections" }, { value: "A", label: "Section A" }, { value: "B", label: "Section B" }, { value: "C", label: "Section C" }, { value: "D", label: "Section D" }] },
    { key: "dateFrom", label: "From Date", type: "date" },
    { key: "dateTo", label: "To Date", type: "date" },
  ],
  grades: [
    { key: "grade", label: "Letter Grade", type: "select", options: [{ value: "", label: "All Grades" }, { value: "A+", label: "A+ (Excellent)" }, { value: "A", label: "A (Very Good)" }, { value: "B", label: "B (Good)" }, { value: "C", label: "C (Satisfactory)" }, { value: "D", label: "D (Pass)" }, { value: "F", label: "F (Fail)" }] },
    { key: "term", label: "Semester / Term", type: "select", options: [{ value: "", label: "All Terms" }, { value: "Semester 1", label: "1st Semester (አንደኛ ሴሚስተር)" }, { value: "Semester 2", label: "2nd Semester (ሁለተኛ ሴሚስተር)" }, { value: "Mid-Term", label: "Mid-Term (መካከለኛ)" }, { value: "Final", label: "Final Exam (ፍታሉ)" }] },
    { key: "subject", label: "Subject", type: "select", options: [{ value: "", label: "All Subjects" }, { value: "Mathematics", label: "Mathematics" }, { value: "English", label: "English" }, { value: "Physics", label: "Physics" }, { value: "Chemistry", label: "Chemistry" }, { value: "Biology", label: "Biology" }, { value: "History", label: "History" }, { value: "Geography", label: "Geography" }, { value: "Economics", label: "Economics" }, { value: "Business", label: "Business" }, { value: "Accounting", label: "Accounting" }, { value: "Civics", label: "Civics" }, { value: "Amharic", label: "Amharic" }, { value: "Literature", label: "Literature" }] },
    { key: "stream", label: "Stream", type: "select", options: [{ value: "", label: "All Streams" }, { value: "Natural Science (ፍጣመ)", label: "Natural Science" }, { value: "Social Science (ስሜት)", label: "Social Science" }, { value: "Commerce (ንግድ)", label: "Commerce" }] },
    { key: "section", label: "Section", type: "select", options: [{ value: "", label: "All Sections" }, { value: "A", label: "Section A" }, { value: "B", label: "Section B" }, { value: "C", label: "Section C" }, { value: "D", label: "Section D" }] },
  ],
  audit: [
    { key: "role", label: "User Role", type: "select", options: [{ value: "", label: "All Roles" }, { value: "admin", label: "Admin" }, { value: "teacher", label: "Teacher" }, { value: "student", label: "Student" }, { value: "parent", label: "Parent" }] },
    { key: "dateFrom", label: "From Date", type: "date" },
    { key: "dateTo", label: "To Date", type: "date" },
  ],
  exams: [
    { key: "subject", label: "Subject", type: "select", options: [{ value: "", label: "All Subjects" }, { value: "Mathematics", label: "Mathematics" }, { value: "English", label: "English" }, { value: "Physics", label: "Physics" }, { value: "Chemistry", label: "Chemistry" }, { value: "Biology", label: "Biology" }, { value: "History", label: "History" }, { value: "Geography", label: "Geography" }, { value: "Economics", label: "Economics" }] },
    { key: "stream", label: "Stream", type: "select", options: [{ value: "", label: "All Streams" }, { value: "Natural Science (ፍጣመ)", label: "Natural Science" }, { value: "Social Science (ስሜት)", label: "Social Science" }, { value: "Commerce (ንግድ)", label: "Commerce" }] },
    { key: "section", label: "Section", type: "select", options: [{ value: "", label: "All Sections" }, { value: "A", label: "Section A" }, { value: "B", label: "Section B" }, { value: "C", label: "Section C" }, { value: "D", label: "Section D" }] },
    { key: "dateFrom", label: "From Date", type: "date" },
    { key: "dateTo", label: "To Date", type: "date" },
  ],
  fees: [
    { key: "status", label: "Payment", type: "select", options: [{ value: "", label: "All" }, { value: "Paid", label: "Paid" }, { value: "Pending", label: "Pending" }, { value: "Overdue", label: "Overdue" }] },
    { key: "term", label: "Semester / Term", type: "select", options: [{ value: "", label: "All Terms" }, { value: "Semester 1", label: "1st Semester" }, { value: "Semester 2", label: "2nd Semester" }, { value: "Annual", label: "Annual" }] },
    { key: "category", label: "Category", type: "select", options: [{ value: "", label: "All Categories" }, { value: "Tuition (ክፍያ)", label: "Tuition" }, { value: "Exam (ፈተና)", label: "Exam Fee" }, { value: "Library (ቤተመጻሕፍት)", label: "Library" }, { value: "Transport (ትራንስፖርት)", label: "Transport" }, { value: "Registration (ምዝገባ)", label: "Registration" }, { value: "Laboratory (ላቦራቶሪ)", label: "Laboratory" }] },
  ],
};

export default function ReportsDashboard() {
  const { role } = useAuth();
  const [selectedReport, setSelectedReport] = useState<ReportType | null>(null);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [search, setSearch] = useState("");
  const [transcriptModalOpen, setTranscriptModalOpen] = useState(false);

  const allReports: Record<string, Report[]> = {
    admin: [
      { id: "students", name: "Student Reports", description: "View all student records, enrollments, and demographics", icon: <Users size={24} />, color: "bg-indigo-100 text-indigo-600" },
      { id: "teachers", name: "Teacher Reports", description: "View teacher assignments, performance, and profiles", icon: <User size={24} />, color: "bg-emerald-100 text-emerald-600" },
      { id: "attendance", name: "Attendance Reports", description: "Track attendance records, trends, and compliance", icon: <CheckSquare size={24} />, color: "bg-blue-100 text-blue-600" },
      { id: "grades", name: "Grade Reports", description: "View and analyze student grades, averages, and distributions", icon: <Award size={24} />, color: "bg-purple-100 text-purple-600" },
      { id: "exams", name: "Exam Reports", description: "View exam schedules, results, and performance analytics", icon: <FileText size={24} />, color: "bg-amber-100 text-amber-600" },
      { id: "fees", name: "Fee Reports", description: "View fee payments, balances, and financial records", icon: <DollarSign size={24} />, color: "bg-green-100 text-green-600" },
      { id: "audit", name: "Audit Logs", description: "View system activity and action logs", icon: <History size={24} />, color: "bg-rose-100 text-rose-600" },
    ],
    teacher: [
      { id: "students", name: "Student Reports", description: "View your class students and their performance", icon: <Users size={24} />, color: "bg-indigo-100 text-indigo-600" },
      { id: "attendance", name: "Attendance Reports", description: "Track attendance for your classes", icon: <CheckSquare size={24} />, color: "bg-blue-100 text-blue-600" },
      { id: "grades", name: "Grade Reports", description: "View and manage grades for your students", icon: <Award size={24} />, color: "bg-purple-100 text-purple-600" },
      { id: "exams", name: "Exam Reports", description: "View exam results for your classes", icon: <FileText size={24} />, color: "bg-amber-100 text-amber-600" },
    ],
    student: [
      { id: "grades", name: "My Grade Reports", description: "View your academic performance and grades", icon: <Award size={24} />, color: "bg-purple-100 text-purple-600" },
      { id: "attendance", name: "My Attendance", description: "View your attendance records", icon: <CheckSquare size={24} />, color: "bg-blue-100 text-blue-600" },
      { id: "exams", name: "Exam Reports", description: "View your exam schedules and results", icon: <FileText size={24} />, color: "bg-amber-100 text-amber-600" },
    ],
    parent: [
      { id: "grades", name: "Child's Grades", description: "View your child's academic performance", icon: <Award size={24} />, color: "bg-purple-100 text-purple-600" },
      { id: "attendance", name: "Child's Attendance", description: "View your child's attendance records", icon: <CheckSquare size={24} />, color: "bg-blue-100 text-blue-600" },
      { id: "fees", name: "Fee Reports", description: "View fee payments and balances", icon: <DollarSign size={24} />, color: "bg-green-100 text-green-600" },
    ],
  };

  const reports = allReports[role || "student"] || [];

  const handleReportClick = (reportId: ReportType) => {
    setSelectedReport(reportId);
    setFilters({});
    setSearch("");
  };

  const handleBack = () => {
    setSelectedReport(null);
    setFilters({});
    setSearch("");
  };

  return (
    <div className="space-y-8 overflow-x-hidden">
      {!selectedReport ? (
        <>
          {/* Top Breadcrumb & Status */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <Link to="/dashboard" className="hover:text-blue-600 transition-colors">
                Dashboard
              </Link>
              <ChevronRight size={14} className="text-slate-400" />
              <span className="text-indigo-600 font-bold">Reports & Ledgers</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold w-fit">
              <Sparkles size={14} className="text-indigo-600" />
              <span>{reports.length} Official Report Categories</span>
            </div>
          </div>

          {/* Clean Page Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80 text-xs font-bold uppercase tracking-wider mb-2">
                <FileText size={13} />
                <span>Academic Transcripts & Ledgers</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                Comprehensive Reports & Analytics Hub
              </h1>
              <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1 max-w-3xl leading-relaxed">
                Generate, verify, and export official Ethiopian Ministry-aligned semester transcripts,
                attendance ledgers, faculty allocations, and institutional financial statements.
              </p>
            </div>

            <button
              onClick={() => setTranscriptModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all active:scale-95 cursor-pointer shrink-0"
            >
              <Award size={18} />
              <span>Official MOE Transcript</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.map((report) => (
              <div
                key={report.id}
                onClick={() => handleReportClick(report.id)}
                className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-lg hover:border-indigo-100 transition-all cursor-pointer group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${report.color}`}>
                  {report.icon}
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                  {report.name}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {report.description}
                </p>
                <div className="mt-5 pt-5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Open Report
                  </span>
                  <ChevronLeft size={18} className="text-slate-300 group-hover:text-indigo-500 rotate-180 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <ReportView
          reportId={selectedReport}
          onBack={handleBack}
          filters={filters}
          setFilters={setFilters}
          search={search}
          setSearch={setSearch}
          onOpenTranscript={() => setTranscriptModalOpen(true)}
        />
      )}

      {/* Official Ethiopian MOE Transcript Modal */}
      <OfficialTranscriptModal
        isOpen={transcriptModalOpen}
        onClose={() => setTranscriptModalOpen(false)}
      />
    </div>
  );
}

function ReportView({
  reportId,
  onBack,
  filters,
  setFilters,
  search,
  setSearch,
  onOpenTranscript,
}: {
  reportId: ReportType;
  onBack: () => void;
  filters: Record<string, string>;
  setFilters: (f: Record<string, string>) => void;
  search: string;
  setSearch: (s: string) => void;
  onOpenTranscript?: () => void;
}) {
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);
  const [showFilters, setShowFilters] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [isExporting, setIsExporting] = useState(false);
  const pageSize = 10;

  // Reset to page 1 on filter or search changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [search, filters, sortConfig]);


  const reportNames: Record<ReportType, string> = {
    students: "Student Reports",
    teachers: "Teacher Reports",
    attendance: "Attendance Reports",
    grades: "Grade Reports",
    audit: "Audit Logs",
    exams: "Exam Reports",
    fees: "Fee Reports",
  };

  const columns = reportColumns[reportId] || [];
  const filterConfigs = reportFilters[reportId] || [];
  const [data, setData] = useState<any[]>([]);
  const token = localStorage.getItem("token");

  React.useEffect(() => {
    const loadReport = async () => {
      try {
        const headers: HeadersInit = token ? { Authorization: `Bearer ${token}` } : {};
        const endpointMap: Record<ReportType, string> = {
          students: "/api/students",
          teachers: "/api/auth/teachers",
          attendance: "/api/attendance",
          grades: "/api/grade-reports",
          audit: "/api/audit/recent",
          exams: "/api/exams",
          fees: "/api/fees",
        };
        const res = await fetch(endpointMap[reportId], { headers });
        if (!res.ok) {
          setData([]);
          return;
        }
        const raw = await res.json();
        const rows = Array.isArray(raw) ? raw : [];
        const normalized = rows.map((row: any) => {
          if (reportId === "students") {
            return {
              id: row.studentId || row.id,
              name: row.displayName || row.email,
              grade: String(row.gradeLevel || "—"),
              stream: row.stream || "General",
              section: row.section || "—",
              age: row.age || "—",
              gender: row.gender || "—",
              email: row.email || "",
              enrollmentDate: row.enrollmentDate || (row.createdAt ? new Date(row.createdAt).toISOString().split("T")[0] : "—"),
              status: row.status || "Active",
            };
          }
          if (reportId === "teachers") {
            return {
              id: row.id,
              name: row.displayName || row.email,
              subject: row.department || "Faculty",
              qualification: row.qualification || "—",
              classes: row.assignedClasses || "—",
              experience: row.experience || 0,
              email: row.email || "",
              status: row.status || "Active",
            };
          }
          if (reportId === "attendance") {
            return {
              id: row.id,
              student: row.studentName || row.studentId || "—",
              grade: String(row.gradeLevel || "—"),
              stream: row.stream || "General",
              section: row.section || "—",
              date: row.date || "",
              checkIn: row.checkIn || "—",
              checkOut: row.checkOut || "—",
              status: row.status || "Present",
            };
          }
          if (reportId === "grades") {
            return {
              id: row.id,
              student: row.studentName || row.studentId || "—",
              grade: String(row.gradeLevel || "—"),
              section: row.section || "—",
              stream: row.stream || "General",
              subject: row.subjectName || row.subjectCode || "—",
              score: Math.round(Number(row.percentage || row.score || 0)),
              letterGrade: row.letterGrade || "—",
              term: row.semester || "—",
              teacher: row.teacherName || "—",
              date: row.submittedAt ? new Date(row.submittedAt).toISOString().split("T")[0] : "—",
            };
          }
          if (reportId === "audit") {
            return {
              id: row.id,
              user: row.userEmail || row.userId || "system",
              role: row.role || "user",
              action: row.action || "—",
              details: row.details || "—",
              timestamp: row.timestamp || row.createdAt || "—",
              ipAddress: row.ipAddress || "—",
            };
          }
          if (reportId === "exams") {
            return {
              id: row.id,
              name: row.title || "Exam",
              subject: row.courseId || "—",
              grade: "All",
              stream: "All",
              section: "All",
              date: row.date || "—",
              duration: `${row.durationMinutes || 0} min`,
              room: "Campus Hall",
              totalMarks: row.totalMarks || 100,
            };
          }
          return {
            id: row.id,
            student: row.studentName || row.studentId || "—",
            grade: String(row.gradeLevel || "—"),
            section: row.section || "—",
            term: row.semester || "—",
            category: row.feeType || row.category || "Tuition",
            amount: String(row.amount || 0),
            method: row.paymentMethod || "-",
            date: row.paidDate || row.dueDate || "-",
            status: row.status || "Pending",
          };
        });
        setData(normalized);
      } catch (err) {
        console.error("Failed to load report:", err);
        setData([]);
      }
    };
    loadReport();
  }, [reportId, token]);

  const filteredData = useMemo(() => {
    let result = [...data];

    if (search.trim()) {
      const s = search.toLowerCase();
      result = result.filter((row) =>
        Object.values(row).some((v) =>
          String(v).toLowerCase().includes(s)
        )
      );
    }

    Object.entries(filters).forEach(([key, value]) => {
      if (!value) return;
      if (key === "dateFrom") {
        result = result.filter((row) => {
          const rowDate = row.date || row.timestamp?.split(" ")[0];
          return rowDate && rowDate >= value;
        });
      } else if (key === "dateTo") {
        result = result.filter((row) => {
          const rowDate = row.date || row.timestamp?.split(" ")[0];
          return rowDate && rowDate <= value;
        });
      } else {
        result = result.filter((row) =>
          String(row[key] || "").toLowerCase() === value.toLowerCase()
        );
      }
    });

    if (sortConfig) {
      result.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [data, search, filters, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredData.slice(startIndex, startIndex + pageSize);
  }, [filteredData, currentPage, pageSize]);

  const handleExportCSV = () => {
    if (!filteredData.length) return;
    setIsExporting(true);
    try {
      const headers = columns.map((c) => `"${c.label.replace(/"/g, '""')}"`).join(",");
      const rows = filteredData.map((row) =>
        columns
          .map((c) => {
            const val = row[c.key] !== undefined && row[c.key] !== null ? String(row[c.key]) : "";
            return `"${val.replace(/"/g, '""')}"`;
          })
          .join(",")
      );
      const csvString = [headers, ...rows].join("\r\n");
      const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", `${reportId}_report_${new Date().toISOString().split("T")[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } finally {
      setTimeout(() => setIsExporting(false), 800);
    }
  };

  const handleSort = (key: string) => {
    setSortConfig((prev) => {
      if (prev?.key === key) {
        return prev.direction === "asc" ? { key, direction: "desc" } : null;
      }
      return { key, direction: "asc" };
    });
  };

  const clearFilters = () => {
    setFilters({});
    setSearch("");
    setSortConfig(null);
  };

  const activeFilterCount = Object.values(filters).filter((v) => v).length + (search ? 1 : 0) + (sortConfig ? 1 : 0);

  const summaryStats = useMemo(() => {
    if (reportId === "attendance") {
      return [
        { label: "Present", value: data.filter(d => d.status === "Present").length, color: "text-emerald-600", bg: "bg-emerald-50" },
        { label: "Absent", value: data.filter(d => d.status === "Absent").length, color: "text-rose-600", bg: "bg-rose-50" },
        { label: "Late", value: data.filter(d => d.status === "Late").length, color: "text-amber-600", bg: "bg-amber-50" },
        { label: "Total Records", value: data.length, color: "text-indigo-600", bg: "bg-indigo-50" },
      ];
    }
    if (reportId === "fees") {
      const total = data.reduce((sum, d) => sum + parseInt(d.amount.replace(/[^0-9]/g, "")) || 0, 0);
      const paid = data.filter(d => d.status === "Paid").reduce((sum, d) => sum + parseInt(d.amount.replace(/[^0-9]/g, "")) || 0, 0);
      return [
        { label: "Total Amount", value: `ETB ${total.toLocaleString()}`, color: "text-blue-600", bg: "bg-blue-50" },
        { label: "Paid", value: `ETB ${paid.toLocaleString()}`, color: "text-emerald-600", bg: "bg-emerald-50" },
        { label: "Pending", value: data.filter(d => d.status === "Pending").length, color: "text-amber-600", bg: "bg-amber-50" },
        { label: "Overdue", value: data.filter(d => d.status === "Overdue").length, color: "text-rose-600", bg: "bg-rose-50" },
      ];
    }
    if (reportId === "grades") {
      const avg = (data.reduce((sum, d) => sum + (d.score || 0), 0) / (data.length || 1)).toFixed(1);
      return [
        { label: "Average Score", value: `${avg}%`, color: "text-indigo-600", bg: "bg-indigo-50" },
        { label: "Total Grades", value: data.length, color: "text-slate-600", bg: "bg-slate-50" },
        { label: "Above 80%", value: data.filter(d => d.score >= 80).length, color: "text-emerald-600", bg: "bg-emerald-50" },
        { label: "Below 50%", value: data.filter(d => d.score < 50).length, color: "text-rose-600", bg: "bg-rose-50" },
      ];
    }
    return [
      { label: "Total Records", value: data.length, color: "text-indigo-600", bg: "bg-indigo-50" },
      { label: "Showing", value: filteredData.length, color: "text-emerald-600", bg: "bg-emerald-50" },
      { label: "Report Type", value: reportNames[reportId].replace(" Reports", ""), color: "text-purple-600", bg: "bg-purple-50" },
      { label: "Today", value: new Date().toLocaleDateString(), color: "text-slate-600", bg: "bg-slate-50" },
    ];
  }, [data, filteredData, reportId]);

  return (
    <div className="space-y-8 overflow-x-hidden">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-8">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-3 rounded-2xl border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-indigo-600 transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tightest">
                {reportNames[reportId]}
              </h1>
              <p className="text-slate-500 font-medium text-sm mt-1">
                Filter and view detailed records
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-rose-600 hover:border-rose-200 transition-all font-bold text-sm"
              >
                <X size={16} />
                Clear all ({activeFilterCount})
              </button>
            )}
            {onOpenTranscript && (
              <button
                onClick={onOpenTranscript}
                className="flex items-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold shadow-md shadow-emerald-500/20 transition-all active:scale-95 cursor-pointer text-sm"
              >
                <Award size={18} />
                <span>MOE Transcript</span>
              </button>
            )}
            <button
              onClick={handleExportCSV}
              disabled={isExporting || filteredData.length === 0}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold shadow-md shadow-blue-500/20 transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              <Download size={18} className={isExporting ? "animate-bounce" : ""} />
              {isExporting ? "Exporting..." : "Export CSV"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-2">
          {summaryStats.map((stat) => (
            <div key={stat.label} className={`rounded-2xl border border-slate-200 p-5 ${stat.bg}`}>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">{stat.label}</div>
              <div className={`text-2xl font-black ${stat.color}`}>{stat.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm">
        <div className="p-6 border-b border-slate-100 space-y-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[280px] max-w-md">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search across all columns..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl border font-bold transition-all ${
                showFilters
                  ? "bg-indigo-50 border-indigo-200 text-indigo-600"
                  : "bg-slate-50/50 border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Filter size={18} />
              Filters
              {filterConfigs.some((fc) => filters[fc.key]) && (
                <span className="ml-1 px-2 py-0.5 rounded-full bg-indigo-600 text-white text-xs">
                  {filterConfigs.filter((fc) => filters[fc.key]).length}
                </span>
              )}
            </button>
          </div>

          {showFilters && filterConfigs.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
              {filterConfigs.map((fc) => (
                <div key={fc.key} className="space-y-2">
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-wider ml-1">
                    {fc.label}
                  </label>
                  {fc.type === "select" ? (
                    <select
                      value={filters[fc.key] || ""}
                      onChange={(e) => setFilters({ ...filters, [fc.key]: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-sm font-medium"
                    >
                      {fc.options?.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  ) : fc.type === "date" ? (
                    <input
                      type="date"
                      value={filters[fc.key] || ""}
                      onChange={(e) => setFilters({ ...filters, [fc.key]: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-sm font-medium"
                    />
                  ) : null}
                </div>
              ))}
            </div>
          )}  
        </div>

        <div className="rounded-2xl border border-slate-400 overflow-hidden bg-white">
          <div className="overflow-auto max-h-[620px] [scrollbar-width:thin] [scrollbar-color:#64748b_e2e8f0] hover:[scrollbar-color:#475569_cbd5e1] scroll-smooth">
            <table className="min-w-[1200px] w-full border-collapse">
                <thead className="bg-slate-100 sticky top-0 z-20">
                  <tr>
                    {columns.map((col) => (
                      <th
                        key={col.key}
                        className={`px-4 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wide whitespace-nowrap border-y border-r border-slate-300 first:border-l-0 last:border-r-0 ${col.width || ""}`}
                        title={col.label}
                      >
                        {col.sortable ? (
                          <button
                            onClick={() => handleSort(col.key)}
                            className="flex items-center gap-1.5 hover:text-indigo-700 transition-colors group w-full"
                          >
                            <span className="truncate">{col.label}</span>
                            <ArrowUpDown
                              size={14}
                              className={`shrink-0 transition-all ${
                                sortConfig?.key === col.key
                                  ? "text-indigo-700"
                                  : "text-slate-400 group-hover:text-slate-600"
                              }`}
                            />
                            {sortConfig?.key === col.key && (
                              <span className="text-[10px] font-black text-indigo-700 bg-indigo-100 border border-indigo-200 px-1.5 py-0.5 rounded-md shrink-0">
                                {sortConfig.direction === "asc" ? "↑" : "↓"}
                              </span>
                            )}
                          </button>
                        ) : (
                          <span className="block truncate">{col.label}</span>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((row, rowIndex) => {
                    const isEvenRow = rowIndex % 2 === 0;
                    return (
                      <tr
                        key={row.id || rowIndex}
                        className={`border-b border-slate-200 transition-colors group ${isEvenRow ? "bg-white" : "bg-slate-50/60"}`}
                      >
                        {columns.map((col) => (
                          <td
                            key={col.key}
                            className="px-4 py-4 text-sm text-slate-800 whitespace-nowrap border-r border-slate-200 first:border-l-0 last:border-r-0 group-hover:!bg-blue-50/40"
                            title={col.render ? undefined : String(row[col.key] ?? "")}
                          >
                            {col.render ? col.render(row[col.key], row) : row[col.key]}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
          </div>
          {filteredData.length > 0 && (
            <div className="flex items-center justify-between text-xs text-slate-500 px-4 py-2.5 bg-slate-50 border-t border-slate-300 select-none">
              <div className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" /></svg>
                <span className="font-semibold">Scroll horizontally for more columns</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">{columns.length} columns</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
            </div>
          )}
        </div>

        {filteredData.length === 0 ? (
          <div className="py-20 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-slate-50 flex items-center justify-center">
              <FileText className="h-10 w-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">No records found</h3>
            <p className="text-slate-500 mb-6 max-w-md mx-auto">
              Try adjusting your search query or clearing the filters to see more results.
            </p>
            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
                className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all cursor-pointer"
              >
                Clear all filters
              </button>
            )}
          </div>
        ) : (
          <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between flex-wrap gap-4 bg-slate-50/50">
            <div className="text-sm font-bold text-slate-500">
              Showing <span className="text-slate-900">{filteredData.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}</span> - <span className="text-slate-900">{Math.min(currentPage * pageSize, filteredData.length)}</span> of <span className="text-slate-900">{filteredData.length}</span> records (Total: {data.length})
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-white hover:text-slate-900 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3.5 py-2 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                    currentPage === page
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "border border-slate-200 text-slate-600 hover:bg-white hover:text-slate-900"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage >= totalPages}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-white hover:text-slate-900 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
