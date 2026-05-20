export const mockDashboardStats = {
  totalStudents: 1250,
  totalTeachers: 85,
  totalCourses: 45,
  activeUsers: 320,
};

export const mockNotifications = [
  {
    id: "1",
    title: "New Grade Posted",
    message: "Your grade for AP Computer Science A has been released.",
    createdAt: new Date().toISOString(),
    isRead: false,
  },
  {
    id: "2",
    title: "Upcoming Exam",
    message: "Final Exam for Algebra II is scheduled for next Monday.",
    createdAt: new Date().toISOString(),
    isRead: true,
  }
];

export const mockAssignments = [
  {
    id: "a1",
    title: "Algebra II Worksheet 4",
    dueDate: "2024-06-15",
    status: "pending",
  },
  {
    id: "a2",
    title: "Chemistry Lab Report 2",
    dueDate: "2024-06-20",
    status: "submitted",
  }
];
