import { body, param } from 'express-validator';
import { query } from '../config/db.js';
import { asyncHandler } from '../utils/errors.js';
import { validate } from '../middleware/validate.js';
import { calculateGrade } from '../utils/grades.js';

export const resultRules = [
  body('student_id').isInt().withMessage('Student is required'),
  body('course_id').isInt().withMessage('Course is required'),
  body('exam_name').trim().notEmpty().withMessage('Exam name is required'),
  body('exam_date').isISO8601().withMessage('Exam date is required'),
  body('marks_obtained').isFloat({ min: 0 }).withMessage('Marks must be valid'),
  body('max_marks').isFloat({ min: 1 }).withMessage('Maximum marks must be valid'),
  validate
];

export const listResults = asyncHandler(async (req, res) => {
  const { studentId = '', courseId = '' } = req.query;
  const rows = await query(
    `SELECT r.*, s.student_id AS student_code, CONCAT(s.first_name, ' ', s.last_name) AS student_name, c.name AS course_name
     FROM results r
     JOIN students s ON s.id = r.student_id
     JOIN courses c ON c.id = r.course_id
     WHERE (:studentId = '' OR r.student_id = :studentId)
       AND (:courseId = '' OR r.course_id = :courseId)
     ORDER BY r.exam_date DESC`,
    { studentId, courseId }
  );
  res.json(rows);
});

export const createResult = asyncHandler(async (req, res) => {
  const percentage = (Number(req.body.marks_obtained) / Number(req.body.max_marks)) * 100;
  const grade = calculateGrade(percentage);
  const result = await query(
    `INSERT INTO results (student_id, course_id, exam_name, exam_date, marks_obtained, max_marks, grade, remarks)
     VALUES (:student_id, :course_id, :exam_name, :exam_date, :marks_obtained, :max_marks, :grade, :remarks)`,
    { remarks: null, ...req.body, grade }
  );
  res.status(201).json({ id: result.insertId, grade, ...req.body });
});

export const reportCard = asyncHandler(async (req, res) => {
  const studentRows = await query('SELECT * FROM students WHERE id = :id', { id: req.params.studentId });
  const results = await query(
    `SELECT r.*, c.code, c.name AS course_name FROM results r JOIN courses c ON c.id = r.course_id WHERE r.student_id = :id ORDER BY r.exam_date DESC`,
    { id: req.params.studentId }
  );
  res.json({ student: studentRows[0], results });
});

export const reportCardRule = [param('studentId').isInt().withMessage('Invalid student id'), validate];
