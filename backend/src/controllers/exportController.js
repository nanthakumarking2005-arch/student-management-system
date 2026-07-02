import PDFDocument from 'pdfkit';
import ExcelJS from 'exceljs';
import { query } from '../config/db.js';
import { asyncHandler } from '../utils/errors.js';

async function reportRows(type) {
  if (type === 'attendance') {
    return query(
      `SELECT a.attendance_date, s.student_id, CONCAT(s.first_name, ' ', s.last_name) AS student_name, c.name AS course_name, a.status
       FROM attendance a JOIN students s ON s.id = a.student_id JOIN courses c ON c.id = a.course_id ORDER BY a.attendance_date DESC`
    );
  }
  if (type === 'results') {
    return query(
      `SELECT s.student_id, CONCAT(s.first_name, ' ', s.last_name) AS student_name, c.name AS course_name, r.exam_name, r.percentage, r.grade
       FROM results r JOIN students s ON s.id = r.student_id JOIN courses c ON c.id = r.course_id ORDER BY r.exam_date DESC`
    );
  }
  return query('SELECT student_id, first_name, last_name, email, phone, status, admission_date FROM students ORDER BY created_at DESC');
}

export const exportPdf = asyncHandler(async (req, res) => {
  const rows = await reportRows(req.params.type);
  const doc = new PDFDocument({ margin: 36 });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=${req.params.type}-report.pdf`);
  doc.pipe(res);
  doc.fontSize(18).text(`${req.params.type.toUpperCase()} Report`, { align: 'center' }).moveDown();
  rows.forEach((row) => {
    doc.fontSize(10).text(Object.values(row).join(' | '));
  });
  doc.end();
});

export const exportExcel = asyncHandler(async (req, res) => {
  const rows = await reportRows(req.params.type);
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Report');
  if (rows.length) {
    sheet.columns = Object.keys(rows[0]).map((key) => ({ header: key, key, width: 20 }));
    sheet.addRows(rows);
  }
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', `attachment; filename=${req.params.type}-report.xlsx`);
  await workbook.xlsx.write(res);
  res.end();
});
