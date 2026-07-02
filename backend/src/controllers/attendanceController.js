import { body } from 'express-validator';
import { query } from '../config/db.js';
import { asyncHandler } from '../utils/errors.js';
import { validate } from '../middleware/validate.js';

export const attendanceRules = [
  body('course_id').isInt().withMessage('Course is required'),
  body('attendance_date').isISO8601().withMessage('Attendance date is required'),
  body('records').isArray({ min: 1 }).withMessage('At least one attendance record is required'),
  validate
];

export const markAttendance = asyncHandler(async (req, res) => {
  const { course_id, attendance_date, records } = req.body;
  for (const record of records) {
    await query(
      `INSERT INTO attendance (student_id, course_id, attendance_date, status, remarks, marked_by)
       VALUES (:student_id, :course_id, :attendance_date, :status, :remarks, :marked_by)
       ON DUPLICATE KEY UPDATE status = VALUES(status), remarks = VALUES(remarks), marked_by = VALUES(marked_by)`,
      {
        student_id: record.student_id,
        course_id,
        attendance_date,
        status: record.status,
        remarks: record.remarks || null,
        marked_by: req.user.id
      }
    );
  }
  res.json({ message: 'Attendance marked successfully' });
});

export const attendanceReport = asyncHandler(async (req, res) => {
  const { studentId = '', courseId = '', month = '' } = req.query;
  const rows = await query(
    `SELECT a.*, s.student_id AS student_code, CONCAT(s.first_name, ' ', s.last_name) AS student_name, c.name AS course_name
     FROM attendance a
     JOIN students s ON s.id = a.student_id
     JOIN courses c ON c.id = a.course_id
     WHERE (:studentId = '' OR a.student_id = :studentId)
       AND (:courseId = '' OR a.course_id = :courseId)
       AND (:month = '' OR DATE_FORMAT(a.attendance_date, '%Y-%m') = :month)
     ORDER BY a.attendance_date DESC`,
    { studentId, courseId, month }
  );
  res.json(rows);
});

export const monthlyStats = asyncHandler(async (req, res) => {
  const { month = new Date().toISOString().slice(0, 7) } = req.query;
  const rows = await query(
    `SELECT status, COUNT(*) AS total
     FROM attendance
     WHERE DATE_FORMAT(attendance_date, '%Y-%m') = :month
     GROUP BY status`,
    { month }
  );
  res.json(rows);
});
