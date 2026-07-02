import { body, param } from 'express-validator';
import { query } from '../config/db.js';
import { asyncHandler } from '../utils/errors.js';
import { validate } from '../middleware/validate.js';

export const courseRules = [
  body('code').trim().notEmpty().withMessage('Course code is required'),
  body('name').trim().notEmpty().withMessage('Course name is required'),
  body('credits').optional().isInt({ min: 1 }).withMessage('Credits must be positive'),
  validate
];

export const courseIdRule = [param('id').isInt().withMessage('Invalid course id'), validate];

export const listCourses = asyncHandler(async (_req, res) => {
  const rows = await query(
    `SELECT c.*, COUNT(e.student_id) AS student_count
     FROM courses c LEFT JOIN enrollments e ON e.course_id = c.id
     GROUP BY c.id
     ORDER BY c.name`
  );
  res.json(rows);
});

export const createCourse = asyncHandler(async (req, res) => {
  const result = await query(
    'INSERT INTO courses (code, name, description, credits, teacher_name) VALUES (:code, :name, :description, :credits, :teacher_name)',
    { description: null, credits: 3, teacher_name: null, ...req.body }
  );
  res.status(201).json({ id: result.insertId, ...req.body });
});

export const updateCourse = asyncHandler(async (req, res) => {
  await query(
    'UPDATE courses SET code = :code, name = :name, description = :description, credits = :credits, teacher_name = :teacher_name WHERE id = :id',
    { description: null, credits: 3, teacher_name: null, ...req.body, id: req.params.id }
  );
  res.json({ message: 'Course updated successfully' });
});

export const deleteCourse = asyncHandler(async (req, res) => {
  await query('DELETE FROM courses WHERE id = :id', { id: req.params.id });
  res.json({ message: 'Course deleted successfully' });
});

export const assignStudents = asyncHandler(async (req, res) => {
  const { studentIds = [] } = req.body;
  for (const studentId of studentIds) {
    await query(
      'INSERT IGNORE INTO enrollments (student_id, course_id) VALUES (:studentId, :courseId)',
      { studentId, courseId: req.params.id }
    );
  }
  res.json({ message: 'Students assigned successfully' });
});
