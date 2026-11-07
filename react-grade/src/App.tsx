/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Grades from "./pages/Grades";
import Attendance from "./pages/Attendance";
import Management from "./pages/Management";
import Profile from "./pages/Profile";
import Layout from "./components/Layout";

function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) {
  const { user, role, loading } = useAuth();

  if (loading) return <div className="h-screen w-screen flex items-center justify-center font-mono text-sm uppercase tracking-widest text-zinc-500">Loading Portal...</div>;
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && role && !allowedRoles.includes(role)) return <Navigate to="/dashboard" />;

  return <>{children}</>;
}

import GradeEntry from "./pages/academics/GradeEntry";
import GradeApprovals from "./pages/admin/GradeApprovals";

// New Pages from /src/page
import AcademicCalendar from "./page/AcademicCalendar";
import AdminAddAdmin from "./page/AdminAddAdmin";
import AdminCreateTeacher from "./page/AdminCreateTeacher";
import AdminAdvisorAssignment from "./pages/AdminAdvisorAssignment";
import AdminRegistrationHub from "./page/AdminRegistrationHub";
import AdminAcademicsHub from "./page/AdminAcademicsHub";
import AdminStudentsHub from "./page/AdminStudentsHub";
import AdminOperationsHub from "./page/AdminOperationsHub";
import AdminSystemHub from "./page/AdminSystemHub";
import AdminRegisterStudent from "./pages/AdminRegisterStudent";
import AdminRegisterParent from "./pages/AdminRegisterParent";
import AdminAnalytics from "./page/AdminAnalytics";
import AdminAnnouncements from "./page/AdminAnnouncements";
import AdminAppeals from "./page/AdminAppeals";
import AdminAuditLogs from "./page/AdminAuditLogs";
import AdminExamApproval from "./page/AdminExamApproval";
import AdminGradeApproval from "./page/AdminGradeApproval";
import AdminIdManagement from "./page/AdminIdManagement";
import AdminLinkRequests from "./page/AdminLinkRequests";
import AdminReportCard from "./page/AdminReportCard";
import AdminSettings from "./page/AdminSettings";
import AdminUpload from "./page/AdminUpload";
import AlertsPage from "./page/AlertsPage";
import AnalyticsPage from "./page/AnalyticsPage";
import AttendanceManagement from "./page/AttendanceManagement";
import ClassSchedule from "./page/ClassSchedule";
import CourseResources from "./page/CourseResources";
import CreateExam from "./page/CreateExam";
import EnhancedAnalyticsDashboard from "./page/EnhancedAnalyticsDashboard";
import FeeManagement from "./page/FeeManagement";
import ForgotPasswordPage from "./page/ForgotPasswordPage";
import ResetPasswordPage from "./page/ResetPasswordPage";
import GradeDetails from "./page/GradeDetails";
import IdentityCard from "./page/IdentityCard";
import Library from "./page/Library";
import ParentGrades from "./page/ParentGrades";
import ParentNotifications from "./page/ParentNotifications";
import ReportsPage from "./page/ReportsPage";
import StudentAssignments from "./page/StudentAssignments";
import StudentCourses from "./page/StudentCourses";
import StudentExams from "./page/StudentExams";
import TeacherCourses from "./page/TeacherCourses";
import TeacherAnnouncements from "./page/TeacherAnnouncements";
import AnnouncementsView from "./page/AnnouncementsView";
import TeacherGradeReport from "./page/TeacherGradeReport";
import GradeView from "./page/GradeView";
import ClassSectionManagement from "./page/ClassSectionManagement";
import StreamTrackSelection from "./page/StreamTrackSelection";
import ReportCardGeneration from "./page/ReportCardGeneration";
import StudentPromotion from "./page/StudentPromotion";
import ConductDiscipline from "./page/ConductDiscipline";
import StreamSubjectManagement from "./page/StreamSubjectManagement";
import TeacherSubjectAssignment from "./page/TeacherSubjectAssignment";
import TimetableManagement from "./page/TimetableManagement";
import StudentGraduation from "./page/StudentGraduation";
import ExtracurricularActivities from "./page/ExtracurricularActivities";
import EnhancedLibraryManagement from "./page/EnhancedLibraryManagement";
import HealthRecords from "./page/HealthRecords";
import SchoolTransportation from "./page/SchoolTransportation";

import HomePage from "./page/HomePage";
import ReportsDashboard from "./page/ReportsDashboard";
import StrategicDecisionHub from "./page/StrategicDecisionHub";
import { ErrorBoundary } from "./components/ErrorBoundary";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Navigate to="/login" replace />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><ErrorBoundary><Layout /></ErrorBoundary></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="grades" element={<Grades />} />
            <Route path="grade-details" element={<GradeDetails />} />
            <Route path="grade-reports" element={<GradeView />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="attendance-management" element={<AttendanceManagement />} />

            <Route path="management" element={<ProtectedRoute allowedRoles={["admin", "teacher"]}><Management /></ProtectedRoute>} />
            <Route path="profile" element={<Profile />} />
            <Route path="assignments" element={<StudentAssignments />} />
            <Route path="schedule" element={<ClassSchedule />} />
            <Route path="exams" element={<StudentExams />} />
            <Route path="resources" element={<CourseResources />} />
            <Route path="analytics" element={<EnhancedAnalyticsDashboard />} />
            <Route path="users" element={<ProtectedRoute allowedRoles={["admin"]}><AdminIdManagement /></ProtectedRoute>} />
            <Route path="notifications" element={<AlertsPage />} />
            <Route path="announcements" element={<AnnouncementsView />} />
            <Route path="reports" element={<ReportsDashboard />} />
            
            {/* Admin Specific */}
            <Route path="admin/decision-hub" element={<ProtectedRoute allowedRoles={["admin"]}><StrategicDecisionHub /></ProtectedRoute>} />
            <Route path="admin/registration" element={<ProtectedRoute allowedRoles={["admin"]}><AdminRegistrationHub /></ProtectedRoute>} />
            <Route path="admin/academics" element={<ProtectedRoute allowedRoles={["admin"]}><AdminAcademicsHub /></ProtectedRoute>} />
            <Route path="admin/students" element={<ProtectedRoute allowedRoles={["admin"]}><AdminStudentsHub /></ProtectedRoute>} />
            <Route path="admin/operations" element={<ProtectedRoute allowedRoles={["admin"]}><AdminOperationsHub /></ProtectedRoute>} />
            <Route path="admin/system" element={<ProtectedRoute allowedRoles={["admin"]}><AdminSystemHub /></ProtectedRoute>} />
            <Route path="admin/add" element={<ProtectedRoute allowedRoles={["admin"]}><AdminAddAdmin /></ProtectedRoute>} />
            <Route path="admin/create-teacher" element={<ProtectedRoute allowedRoles={["admin"]}><AdminCreateTeacher /></ProtectedRoute>} />
            <Route path="admin/advisor-assignment" element={<ProtectedRoute allowedRoles={["admin"]}><AdminAdvisorAssignment /></ProtectedRoute>} />
            <Route path="admin/register-student" element={<ProtectedRoute allowedRoles={["admin"]}><AdminRegisterStudent /></ProtectedRoute>} />
            <Route path="admin/register-parent" element={<ProtectedRoute allowedRoles={["admin"]}><AdminRegisterParent /></ProtectedRoute>} />
            <Route path="admin/analytics" element={<ProtectedRoute allowedRoles={["admin"]}><AdminAnalytics /></ProtectedRoute>} />
            <Route path="admin/announcements" element={<ProtectedRoute allowedRoles={["admin"]}><AdminAnnouncements /></ProtectedRoute>} />
            <Route path="admin/grade-approval" element={<ProtectedRoute allowedRoles={["admin"]}><AdminGradeApproval /></ProtectedRoute>} />
            <Route path="admin/appeals" element={<ProtectedRoute allowedRoles={["admin"]}><AdminAppeals /></ProtectedRoute>} />
            <Route path="admin/audit" element={<ProtectedRoute allowedRoles={["admin"]}><AdminAuditLogs /></ProtectedRoute>} />
            <Route path="admin/exam-approval" element={<ProtectedRoute allowedRoles={["admin"]}><AdminExamApproval /></ProtectedRoute>} />
            <Route path="admin/links" element={<ProtectedRoute allowedRoles={["admin"]}><AdminLinkRequests /></ProtectedRoute>} />
            <Route path="admin/reports" element={<ProtectedRoute allowedRoles={["admin"]}><AdminReportCard /></ProtectedRoute>} />
            <Route path="admin/settings" element={<ProtectedRoute allowedRoles={["admin"]}><AdminSettings /></ProtectedRoute>} />
            <Route path="admin/upload" element={<ProtectedRoute allowedRoles={["admin"]}><AdminUpload /></ProtectedRoute>} />
            <Route path="admin/class-sections" element={<ProtectedRoute allowedRoles={["admin"]}><ClassSectionManagement /></ProtectedRoute>} />
            <Route path="admin/stream-selection" element={<ProtectedRoute allowedRoles={["admin"]}><StreamTrackSelection /></ProtectedRoute>} />
            <Route path="admin/subjects" element={<ProtectedRoute allowedRoles={["admin"]}><StreamSubjectManagement /></ProtectedRoute>} />
            <Route path="admin/teacher-assignment" element={<ProtectedRoute allowedRoles={["admin"]}><TeacherSubjectAssignment /></ProtectedRoute>} />
            <Route path="admin/timetable" element={<ProtectedRoute allowedRoles={["admin"]}><TimetableManagement /></ProtectedRoute>} />
            <Route path="admin/report-cards" element={<ProtectedRoute allowedRoles={["admin"]}><ReportCardGeneration /></ProtectedRoute>} />
            <Route path="admin/promotion" element={<ProtectedRoute allowedRoles={["admin"]}><StudentPromotion /></ProtectedRoute>} />
            <Route path="admin/graduation" element={<ProtectedRoute allowedRoles={["admin"]}><StudentGraduation /></ProtectedRoute>} />
            <Route path="admin/conduct" element={<ProtectedRoute allowedRoles={["admin"]}><ConductDiscipline /></ProtectedRoute>} />
            <Route path="admin/activities" element={<ProtectedRoute allowedRoles={["admin"]}><ExtracurricularActivities /></ProtectedRoute>} />
            <Route path="admin/library" element={<ProtectedRoute allowedRoles={["admin"]}><EnhancedLibraryManagement /></ProtectedRoute>} />
            <Route path="admin/health" element={<ProtectedRoute allowedRoles={["admin"]}><HealthRecords /></ProtectedRoute>} />
            <Route path="admin/transportation" element={<ProtectedRoute allowedRoles={["admin"]}><SchoolTransportation /></ProtectedRoute>} />
            
            {/* Teacher Specific */}
            <Route path="teacher/announcements" element={<ProtectedRoute allowedRoles={["teacher"]}><TeacherAnnouncements /></ProtectedRoute>} />
            <Route path="teacher/grade-reports" element={<ProtectedRoute allowedRoles={["teacher"]}><TeacherGradeReport /></ProtectedRoute>} />
            <Route path="teacher/create-exam" element={<ProtectedRoute allowedRoles={["teacher"]}><CreateExam /></ProtectedRoute>} />
            
            {/* General */}
            <Route path="calendar" element={<AcademicCalendar />} />
            <Route path="library" element={<Library />} />
            <Route path="id-card" element={<IdentityCard />} />
            <Route path="fees" element={<FeeManagement />} />
            <Route path="transportation" element={<SchoolTransportation />} />
            
            {/* Role Specific Views */}
            <Route path="parent/grades" element={<ParentGrades />} />
            <Route path="parent/notifications" element={<ParentNotifications />} />
            <Route path="teacher/courses" element={<TeacherCourses />} />
            <Route path="teacher/grades" element={<GradeEntry />} />
            <Route path="student/courses" element={<StudentCourses />} />
            <Route path="reports-hub" element={<ReportsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

