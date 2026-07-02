import { body, param, query as queryRule } from 'express-validator';
import { query } from '../config/db.js';
import { ApiError, asyncHandler } from '../utils/errors.js';
import { validate } from '../middleware/validate.js';
import { generateStudentId } from '../utils/studentId.js';

export const studentRules = [
  body('first_name').trim().notEmpty().withMessage('First name is required'),
  body('last_name').trim().notEmpty().withMessage('Last name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('admission_date').isISO8601().withMessage('Admission date is required'),
  validate
];

export const idRule = [param('id').isInt().withMessage('Invalid student id'), validate];

export const listStudents = asyncHandler(async (req, res) => {
  const { search = '', status = '', courseId = '' } = req.query;
  const rows = await query(
    `SELECT DISTINCT s.*
     FROM students s
     LEFT JOIN enrollments e ON e.student_id = s.id
     WHERE (:search = '' OR s.first_name LIKE :likeSearch OR s.last_name LIKE :likeSearch OR s.student_id LIKE :likeSearch OR s.email LIKE :likeSearch)
       AND (:status = '' OR s.status = :status)
       AND (:courseId = '' OR e.course_id = :courseId)
     ORDER BY s.created_at DESC`,
    { search, likeSearch: `%${search}%`, status, courseId }
  );
  res.json(rows);
});

export const getStudent = asyncHandler(async (req, res) => {
  const rows = await query('SELECT * FROM students WHERE id = :id', { id: req.params.id });
  if (!rows.length) throw new ApiError(404, 'Student not found');

  const courses = await query(
    `SELECT c.* FROM courses c JOIN enrollments e ON e.course_id = c.id WHERE e.student_id = :id`,
    { id: req.params.id }
  );
  const attendance = await query(
    `SELECT a.*, c.name AS course_name FROM attendance a JOIN courses c ON c.id = a.course_id WHERE a.student_id = :id ORDER BY attendance_date DESC LIMIT 20`,
    { id: req.params.id }
  );
  const results = await query(
    `SELECT r.*, c.name AS course_name FROM results r JOIN courses c ON c.id = r.course_id WHERE r.student_id = :id ORDER BY exam_date DESC`,
    { id: req.params.id }
  );

  res.json({ ...rows[0], courses, attendance, results });
});

export const createStudent = asyncHandler(async (req, res) => {
  const studentId = req.body.student_id || await generateStudentId();
  const data = {
    ...req.body,
    student_id: studentId,
    date_of_birth: req.body.date_of_birth || null
  };
  const result = await query(
    `INSERT INTO students (student_id, first_name, last_name, email, phone, date_of_birth, gender, address, guardian_name, guardian_phone, admission_date, status)
     VALUES (:student_id, :first_name, :last_name, :email, :phone, :date_of_birth, :gender, :address, :guardian_name, :guardian_phone, :admission_date, :status)`,
    {
      phone: null,
      date_of_birth: null,
      gender: null,
      address: null,
      guardian_name: null,
      guardian_phone: null,
      status: 'Active',
      ...data
    }
  );
  res.status(201).json({ id: result.insertId, student_id: studentId, ...req.body });
});

export const updateStudent = asyncHandler(async (req, res) => {
  const data = {
    ...req.body,
    date_of_birth: req.body.date_of_birth || null
  };
  await query(
    `UPDATE students SET first_name = :first_name, last_name = :last_name, email = :email, phone = :phone, date_of_birth = :date_of_birth,
     gender = :gender, address = :address, guardian_name = :guardian_name, guardian_phone = :guardian_phone, admission_date = :admission_date, status = :status
     WHERE id = :id`,
    {
      phone: null,
      date_of_birth: null,
      gender: null,
      address: null,
      guardian_name: null,
      guardian_phone: null,
      status: 'Active',
      ...data,
      id: req.params.id
    }
  );
  res.json({ message: 'Student updated successfully' });
});

export const deleteStudent = asyncHandler(async (req, res) => {
  await query('DELETE FROM students WHERE id = :id', { id: req.params.id });
  res.json({ message: 'Student deleted successfully' });
});

export const lookupRules = [queryRule('search').optional().trim(), validate];
