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
    { key: "amount", label: "Total Amount", sortable: true, render: (v) => <span className="flex items-center gap-1.5 text-slate-900 font-black text-base whitespace-nowrap">ETB {v.replace('$', '')}.00</span> },
    { key: "method", label: "Payment Method", render: (v) => v && v !== '-' ? <span className="text-xs font-bold text-slate-700 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-300 whitespace-nowrap">{v}</span> : <span className="text-slate-400">Not available</span> },
    { key: "date", label: "Payment Completed Date", render: (v) => v !== '-' ? <span className="flex items-center gap-2 text-slate-700 whitespace-nowrap"><Calendar size={14} />{v}</span> : <span className="text-slate-400">Pending payment</span> },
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

const sampleData: Record<ReportType, any[]> = {
  students: [
    { id: 1001, name: "John Doe", grade: "10", stream: "Natural Science (ፍጣመ)", section: "A", email: "john.doe@school.edu", enrollmentDate: "2024-09-01", status: "Active", age: 16, gender: "Male" },
    { id: 1002, name: "Jane Smith", grade: "11", stream: "Social Science (ስሜት)", section: "B", email: "jane.smith@school.edu", enrollmentDate: "2023-09-01", status: "Active", age: 17, gender: "Female" },
    { id: 1003, name: "Bob Johnson", grade: "12", stream: "Commerce (ንግድ)", section: "C", email: "bob.johnson@school.edu", enrollmentDate: "2022-09-01", status: "Active", age: 18, gender: "Male" },
    { id: 1004, name: "Alice Williams", grade: "10", stream: "Natural Science (ፍጣመ)", section: "B", email: "alice.w@school.edu", enrollmentDate: "2024-09-01", status: "Active", age: 16, gender: "Female" },
    { id: 1005, name: "Charlie Brown", grade: "9", stream: "Natural Science (ፍጣመ)", section: "A", email: "charlie.b@school.edu", enrollmentDate: "2025-09-01", status: "Active", age: 15, gender: "Male" },
    { id: 1006, name: "Diana Ross", grade: "12", stream: "Natural Science (ፍጣመ)", section: "A", email: "diana.r@school.edu", enrollmentDate: "2022-09-01", status: "Active", age: 18, gender: "Female" },
    { id: 1007, name: "Edward Kim", grade: "11", stream: "Commerce (ንግድ)", section: "D", email: "edward.k@school.edu", enrollmentDate: "2023-09-01", status: "Inactive", age: 17, gender: "Male" },
    { id: 1008, name: "Fiona Green", grade: "10", stream: "Social Science (ስሜት)", section: "C", email: "fiona.g@school.edu", enrollmentDate: "2024-09-01", status: "Active", age: 16, gender: "Female" },
    { id: 1009, name: "Mulugeta Tadesse", grade: "11", stream: "Natural Science (ፍጣመ)", section: "A", email: "mulugeta.t@school.edu", enrollmentDate: "2023-09-01", status: "Active", age: 17, gender: "Male" },
    { id: 1010, name: "Selamawit Bekele", grade: "12", stream: "Social Science (ስሜት)", section: "B", email: "selamawit.b@school.edu", enrollmentDate: "2022-09-01", status: "Active", age: 18, gender: "Female" },
    { id: 1011, name: "Yared Kebede", grade: "9", stream: "Commerce (ንግድ)", section: "D", email: "yared.k@school.edu", enrollmentDate: "2025-09-01", status: "Active", age: 15, gender: "Male" },
    { id: 1012, name: "Tsion Abebe", grade: "10", stream: "Natural Science (ፍጣመ)", section: "D", email: "tsion.a@school.edu", enrollmentDate: "2024-09-01", status: "Active", age: 16, gender: "Female" },
  ],
  teachers: [
    { id: 2001, name: "Mr. David Wilson", subject: "Mathematics", classes: "10A, 11B, 12A", email: "david.w@school.edu", experience: 8, status: "Active", qualification: "M.Sc. Math" },
    { id: 2002, name: "Ms. Sarah Brown", subject: "English", classes: "10B, 11C, 12A", email: "sarah.b@school.edu", experience: 5, status: "Active", qualification: "B.A. English" },
    { id: 2003, name: "Dr. Michael Chen", subject: "Physics", classes: "11A, 12A, 12B", email: "michael.c@school.edu", experience: 12, status: "Active", qualification: "Ph.D. Physics" },
    { id: 2004, name: "Mrs. Emma Davis", subject: "Chemistry", classes: "10A, 10B, 11A", email: "emma.d@school.edu", experience: 6, status: "Active", qualification: "M.Sc. Chemistry" },
    { id: 2005, name: "Mr. James Taylor", subject: "History", classes: "9A, 10C, 11B", email: "james.t@school.edu", experience: 15, status: "Inactive", qualification: "M.A. History" },
    { id: 2006, name: "Ms. Lisa Anderson", subject: "Biology", classes: "10A, 11A, 12B", email: "lisa.a@school.edu", experience: 4, status: "Active", qualification: "B.Sc. Biology" },
    { id: 2007, name: "Ato Tesfaye Mengistu", subject: "Economics", classes: "11C, 12C, 12D", email: "tesfaye.m@school.edu", experience: 10, status: "Active", qualification: "M.A. Economics" },
    { id: 2008, name: "W/o Aster Hailu", subject: "Amharic", classes: "9A, 10B, 11A", email: "aster.h@school.edu", experience: 7, status: "Active", qualification: "B.A. Amharic" },
  ],
  attendance: [
    { id: 3001, student: "John Doe", stream: "Natural Science (ፍጣመ)", section: "A", grade: "10", date: "2026-06-04", checkIn: "08:15 AM", checkOut: "03:30 PM", status: "Present" },
    { id: 3002, student: "Jane Smith", stream: "Social Science (ስሜት)", section: "B", grade: "11", date: "2026-06-04", checkIn: "—", checkOut: "—", status: "Absent" },
    { id: 3003, student: "Bob Johnson", stream: "Commerce (ንግድ)", section: "C", grade: "12", date: "2026-06-04", checkIn: "09:12 AM", checkOut: "03:30 PM", status: "Late" },
    { id: 3004, student: "Alice Williams", stream: "Natural Science (ፍጣመ)", section: "B", grade: "10", date: "2026-06-04", checkIn: "08:05 AM", checkOut: "03:30 PM", status: "Present" },
    { id: 3005, student: "Charlie Brown", stream: "Natural Science (ፍጣመ)", section: "A", grade: "9", date: "2026-06-04", checkIn: "08:20 AM", checkOut: "03:30 PM", status: "Present" },
    { id: 3006, student: "Diana Ross", stream: "Natural Science (ፍጣመ)", section: "A", grade: "12", date: "2026-06-04", checkIn: "—", checkOut: "—", status: "Absent" },
    { id: 3007, student: "Fiona Green", stream: "Social Science (ስሜት)", section: "C", grade: "10", date: "2026-06-04", checkIn: "08:50 AM", checkOut: "03:30 PM", status: "Late" },
    { id: 3008, student: "Edward Kim", stream: "Commerce (ንግድ)", section: "D", grade: "11", date: "2026-06-04", checkIn: "08:10 AM", checkOut: "03:30 PM", status: "Present" },
    { id: 3009, student: "Mulugeta Tadesse", stream: "Natural Science (ፍጣመ)", section: "A", grade: "11", date: "2026-06-04", checkIn: "08:12 AM", checkOut: "03:30 PM", status: "Present" },
    { id: 3010, student: "Selamawit Bekele", stream: "Social Science (ስሜት)", section: "B", grade: "12", date: "2026-06-04", checkIn: "—", checkOut: "—", status: "Absent" },
  ],
  grades: [
    { id: 4001, student: "John Doe", stream: "Natural Science (ፍጣመ)", section: "A", grade: "10", subject: "Mathematics", score: 85, letterGrade: "A", term: "Semester 1", date: "2026-03-15", teacher: "Mr. David Wilson" },
    { id: 4002, student: "Jane Smith", stream: "Social Science (ስሜት)", section: "B", grade: "11", subject: "English", score: 90, letterGrade: "A+", term: "Semester 1", date: "2026-03-15", teacher: "Ms. Sarah Brown" },
    { id: 4003, student: "Bob Johnson", stream: "Commerce (ንግድ)", section: "C", grade: "12", subject: "Accounting", score: 72, letterGrade: "B", term: "Semester 1", date: "2026-03-15", teacher: "Ato Tesfaye Mengistu" },
    { id: 4004, student: "Alice Williams", stream: "Natural Science (ፍጣመ)", section: "B", grade: "10", subject: "Physics", score: 94, letterGrade: "A+", term: "Semester 1", date: "2026-03-15", teacher: "Dr. Michael Chen" },
    { id: 4005, student: "Charlie Brown", stream: "Natural Science (ፍጣመ)", section: "A", grade: "9", subject: "History", score: 58, letterGrade: "D", term: "Semester 1", date: "2026-03-15", teacher: "Mr. James Taylor" },
    { id: 4006, student: "Diana Ross", stream: "Natural Science (ፍጣመ)", section: "A", grade: "12", subject: "Chemistry", score: 88, letterGrade: "A", term: "Semester 1", date: "2026-03-15", teacher: "Mrs. Emma Davis" },
    { id: 4007, student: "John Doe", stream: "Natural Science (ፍጣመ)", section: "A", grade: "10", subject: "English", score: 76, letterGrade: "B", term: "Semester 1", date: "2026-03-15", teacher: "Ms. Sarah Brown" },
    { id: 4008, student: "Jane Smith", stream: "Social Science (ስሜት)", section: "B", grade: "11", subject: "Mathematics", score: 81, letterGrade: "A", term: "Semester 2", date: "2026-05-20", teacher: "Mr. David Wilson" },
    { id: 4009, student: "Fiona Green", stream: "Social Science (ስሜት)", section: "C", grade: "10", subject: "Literature", score: 96, letterGrade: "A+", term: "Semester 1", date: "2026-03-15", teacher: "Ms. Sarah Brown" },
    { id: 4010, student: "Edward Kim", stream: "Commerce (ንግድ)", section: "D", grade: "11", subject: "Business", score: 35, letterGrade: "F", term: "Semester 1", date: "2026-03-15", teacher: "Ato Tesfaye Mengistu" },
    { id: 4011, student: "Mulugeta Tadesse", stream: "Natural Science (ፍጣመ)", section: "A", grade: "11", subject: "Physics", score: 92, letterGrade: "A+", term: "Semester 1", date: "2026-03-15", teacher: "Dr. Michael Chen" },
    { id: 4012, student: "Selamawit Bekele", stream: "Social Science (ስሜት)", section: "B", grade: "12", subject: "History", score: 87, letterGrade: "A", term: "Semester 1", date: "2026-03-15", teacher: "Mr. James Taylor" },
  ],
  audit: [
    { id: 5001, user: "admin@school.edu", role: "admin", action: "Created student", timestamp: "2026-06-04 10:30:15", details: "Added student: Charlie Brown (9A)", ipAddress: "192.168.1.10" },
    { id: 5002, user: "david.w@school.edu", role: "teacher", action: "Updated grade", timestamp: "2026-06-04 09:15:22", details: "Math grade updated for John Doe (Section A)", ipAddress: "192.168.1.45" },
    { id: 5003, user: "admin@school.edu", role: "admin", action: "Changed password", timestamp: "2026-06-04 08:45:00", details: "Admin password reset", ipAddress: "192.168.1.10" },
    { id: 5004, user: "sarah.b@school.edu", role: "teacher", action: "Marked attendance", timestamp: "2026-06-04 08:30:45", details: "Attendance marked for Section B, Grade 10", ipAddress: "192.168.1.46" },
    { id: 5005, user: "parent.john@mail.com", role: "parent", action: "Viewed report", timestamp: "2026-06-03 20:15:00", details: "Viewed John Doe's Semester 1 report", ipAddress: "10.0.0.25" },
    { id: 5006, user: "admin@school.edu", role: "admin", action: "Created exam", timestamp: "2026-06-03 14:20:30", details: "Scheduled Math exam for Section A", ipAddress: "192.168.1.10" },
    { id: 5007, user: "diana.r@school.edu", role: "student", action: "Logged in", timestamp: "2026-06-04 08:00:10", details: "Student login successful (12A)", ipAddress: "192.168.1.120" },
  ],
  exams: [
    { id: 6001, name: "Mid-Term Exam", subject: "Mathematics", stream: "Natural Science (ፍጣመ)", section: "A", grade: "10", date: "2026-06-15", duration: "2 hrs 30 min", totalMarks: 100, room: "Room 101" },
    { id: 6002, name: "National Mock Exam", subject: "English", stream: "All Streams", section: "All", grade: "12", date: "2026-07-20", duration: "3 hrs", totalMarks: 100, room: "All Rooms" },
    { id: 6003, name: "Mid-Term Exam", subject: "Physics", stream: "Natural Science (ፍጣመ)", section: "A", grade: "11", date: "2026-06-17", duration: "2 hrs", totalMarks: 80, room: "Lab 1" },
    { id: 6004, name: "Quiz #3", subject: "Chemistry", stream: "Natural Science (ፍጣመ)", section: "B", grade: "10", date: "2026-06-10", duration: "45 min", totalMarks: 25, room: "Lab 2" },
    { id: 6005, name: "Mid-Term Exam", subject: "History", stream: "Social Science (ስሜት)", section: "B", grade: "9", date: "2026-06-18", duration: "2 hrs", totalMarks: 80, room: "Room 204" },
    { id: 6006, name: "Practical Exam", subject: "Biology", stream: "Natural Science (ፍጣመ)", section: "A", grade: "12", date: "2026-06-22", duration: "3 hrs", totalMarks: 50, room: "Bio Lab" },
    { id: 6007, name: "Final Exam", subject: "Mathematics", stream: "All Streams", section: "All", grade: "10", date: "2026-07-25", duration: "3 hrs", totalMarks: 100, room: "All Rooms" },
    { id: 6008, name: "Commerce Final", subject: "Economics", stream: "Commerce (ንግድ)", section: "C", grade: "12", date: "2026-07-18", duration: "2 hrs 30 min", totalMarks: 100, room: "Room 301" },
  ],
  fees: [
    { id: 7001, student: "John Doe", section: "A", grade: "10", term: "Semester 1", category: "Tuition (ክፍያ)", amount: "$500", status: "Paid", date: "2026-01-15", method: "Bank Transfer" },
    { id: 7002, student: "Jane Smith", section: "B", grade: "11", term: "Semester 1", category: "Tuition (ክፍያ)", amount: "$500", status: "Pending", date: "-", method: "-" },
    { id: 7003, student: "Bob Johnson", section: "C", grade: "12", term: "Semester 1", category: "Tuition (ክፍያ)", amount: "$500", status: "Paid", date: "2026-01-20", method: "Cash" },
    { id: 7004, student: "Alice Williams", section: "B", grade: "10", term: "Semester 1", category: "Tuition (ክፍያ)", amount: "$500", status: "Paid", date: "2026-01-10", method: "Bank Transfer" },
    { id: 7005, student: "Charlie Brown", section: "A", grade: "9", term: "Semester 1", category: "Tuition (ክፍያ)", amount: "$500", status: "Overdue", date: "-", method: "-" },
    { id: 7006, student: "Diana Ross", section: "A", grade: "12", term: "Semester 1", category: "Exam (ፈተና)", amount: "$75", status: "Paid", date: "2026-02-01", method: "CBE Chapa" },
    { id: 7007, student: "John Doe", section: "A", grade: "10", term: "Semester 1", category: "Transport (ትራንስፖርት)", amount: "$120", status: "Paid", date: "2026-01-15", method: "Bank Transfer" },
    { id: 7008, student: "Edward Kim", section: "D", grade: "11", term: "Semester 1", category: "Library (ቤተመጻሕፍት)", amount: "$50", status: "Pending", date: "-", method: "-" },
    { id: 7009, student: "Fiona Green", section: "C", grade: "10", term: "Semester 1", category: "Tuition (ክፍያ)", amount: "$500", status: "Paid", date: "2026-01-18", method: "Chapa" },
    { id: 7010, student: "Selamawit Bekele", section: "B", grade: "12", term: "Semester 1", category: "Registration (ምዝገባ)", amount: "$25", status: "Paid", date: "2026-01-05", method: "Cash" },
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
  const data = sampleData[reportId] || [];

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
