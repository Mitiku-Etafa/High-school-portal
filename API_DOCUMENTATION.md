# API Documentation

## Base URL
`/api`

## Authentication
Most routes require a Bearer token in the `Authorization` header.

## Endpoints

### Analytics
- `GET /analytics/overview`: Returns high-level system statistics.

### Students
- `GET /students/:studentId`: Returns student profile details.

### Grades
- `GET /grades/student/:studentId`: Returns all grades for a student.

### Attendance
- `GET /attendance/student/:studentId`: Returns attendance records.

### Audit
- `GET /audit/recent`: Returns system audit logs (Admin only).
