import axios from "axios";

const API_BASE_URL = "/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Example API calls
export const apiService = {
  // Auth
  login: (credentials: any) => api.post("/auth/login", credentials),
  
  // Students
  getStudentProfile: (id: string) => api.get(`/students/${id}`),
  
  // Grades
  getGrades: (studentId: string) => api.get(`/grades/student/${studentId}`),
  
  // Attendance
  getAttendance: (studentId: string) => api.get(`/attendance/student/${studentId}`),
  
  // Assignments
  getAssignments: (courseId: string) => api.get(`/assignments/course/${courseId}`),
  
  // Analytics
  getDashboardStats: () => api.get("/analytics/overview"),
  
  // Notifications
  getNotifications: (userId: string) => api.get(`/notifications/user/${userId}`),
};

export default api;
