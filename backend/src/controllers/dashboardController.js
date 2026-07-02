import { query } from '../config/db.js';
import { asyncHandler } from '../utils/errors.js';

export const dashboard = asyncHandler(async (_req, res) => {
  const [students] = await query('SELECT COUNT(*) AS total FROM students');
  const [courses] = await query('SELECT COUNT(*) AS total FROM courses');
  const attendance = await query('SELECT status, COUNT(*) AS total FROM attendance GROUP BY status');
  const performance = await query(
    `SELECT c.name AS course, ROUND(AVG(r.percentage), 2) AS average
     FROM results r JOIN courses c ON c.id = r.course_id
     GROUP BY c.id, c.name
     ORDER BY c.name`
  );
  const monthlyAttendance = await query(
    `SELECT DATE_FORMAT(attendance_date, '%Y-%m') AS month,
      SUM(status = 'Present') AS present,
      SUM(status = 'Absent') AS absent,
      SUM(status = 'Late') AS late
     FROM attendance
     GROUP BY DATE_FORMAT(attendance_date, '%Y-%m')
     ORDER BY month DESC
     LIMIT 6`
  );
  res.json({
    totals: { students: students.total, courses: courses.total },
    attendance,
    performance,
    monthlyAttendance: monthlyAttendance.reverse()
  });
});
