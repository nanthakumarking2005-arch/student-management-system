# API Reference

All endpoints except login require:

```http
Authorization: Bearer <jwt>
```

## Auth

- `POST /api/auth/login` - admin login
- `GET /api/auth/me` - current user
- `POST /api/auth/logout` - client-side logout acknowledgement

## Dashboard

- `GET /api/dashboard` - totals, attendance overview, monthly attendance, course performance

## Students

- `GET /api/students?search=&status=&courseId=` - list/search/filter students
- `POST /api/students` - create student with generated ID when `student_id` is omitted
- `GET /api/students/:id` - student profile with courses, attendance, and results
- `PUT /api/students/:id` - update student
- `DELETE /api/students/:id` - delete student

## Courses

- `GET /api/courses` - list courses with enrolled student count
- `POST /api/courses` - create course
- `PUT /api/courses/:id` - update course
- `DELETE /api/courses/:id` - delete course
- `POST /api/courses/:id/assign` - assign students

Body:

```json
{ "studentIds": [1, 2, 3] }
```

## Attendance

- `POST /api/attendance` - mark attendance
- `GET /api/attendance?studentId=&courseId=&month=YYYY-MM` - attendance report
- `GET /api/attendance/monthly-stats?month=YYYY-MM` - monthly status totals

Mark attendance body:

```json
{
  "course_id": 1,
  "attendance_date": "2026-06-24",
  "records": [
    { "student_id": 1, "status": "Present", "remarks": "On time" }
  ]
}
```

## Results

- `GET /api/results?studentId=&courseId=` - list results
- `POST /api/results` - create result and calculate grade
- `GET /api/results/report-card/:studentId` - report card data

## Exports

- `GET /api/exports/students/pdf`
- `GET /api/exports/students/excel`
- `GET /api/exports/attendance/pdf`
- `GET /api/exports/attendance/excel`
- `GET /api/exports/results/pdf`
- `GET /api/exports/results/excel`

## Notifications

- `POST /api/notifications/email` - send email through configured SMTP
