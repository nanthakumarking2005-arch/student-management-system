import { query } from '../config/db.js';

export async function generateStudentId() {
  const year = new Date().getFullYear();
  const rows = await query(
    'SELECT COUNT(*) AS total FROM students WHERE student_id LIKE :prefix',
    { prefix: `STU-${year}-%` }
  );
  const next = Number(rows[0].total) + 1;
  return `STU-${year}-${String(next).padStart(4, '0')}`;
}
