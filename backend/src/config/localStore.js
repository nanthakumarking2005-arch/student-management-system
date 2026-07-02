import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { demoAdmin } from './runtime.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, '../../data');
const dataFile = path.join(dataDir, 'dev-database.json');

const now = () => new Date().toISOString();
const toNumber = (value) => Number(value);
const sameId = (left, right) => Number(left) === Number(right);

const initialData = {
  users: [
    { id: 1, name: demoAdmin.name, email: demoAdmin.email, password_hash: '', role: demoAdmin.role, created_at: now() }
  ],
  students: [
    {
      id: 1,
      student_id: 'STU-2026-0001',
      first_name: 'Ava',
      last_name: 'Patel',
      email: 'ava.patel@example.com',
      phone: '555-0101',
      date_of_birth: '2010-05-14',
      gender: 'Female',
      address: '41 Maple Street',
      guardian_name: 'Rina Patel',
      guardian_phone: '555-1101',
      admission_date: '2026-01-10',
      status: 'Active',
      created_at: now(),
      updated_at: now()
    },
    {
      id: 2,
      student_id: 'STU-2026-0002',
      first_name: 'Noah',
      last_name: 'Johnson',
      email: 'noah.johnson@example.com',
      phone: '555-0102',
      date_of_birth: '2009-09-22',
      gender: 'Male',
      address: '12 Oak Avenue',
      guardian_name: 'Mia Johnson',
      guardian_phone: '555-1102',
      admission_date: '2026-01-10',
      status: 'Active',
      created_at: now(),
      updated_at: now()
    },
    {
      id: 3,
      student_id: 'STU-2026-0003',
      first_name: 'Sophia',
      last_name: 'Chen',
      email: 'sophia.chen@example.com',
      phone: '555-0103',
      date_of_birth: '2010-11-03',
      gender: 'Female',
      address: '8 Pine Road',
      guardian_name: 'Li Chen',
      guardian_phone: '555-1103',
      admission_date: '2026-01-10',
      status: 'Active',
      created_at: now(),
      updated_at: now()
    }
  ],
  courses: [
    { id: 1, code: 'MATH101', name: 'Mathematics', description: 'Foundational algebra, geometry, and problem solving.', credits: 4, teacher_name: 'Dr. Rivera', created_at: now(), updated_at: now() },
    { id: 2, code: 'SCI101', name: 'Science', description: 'Physics, chemistry, and life science foundations.', credits: 4, teacher_name: 'Ms. Brooks', created_at: now(), updated_at: now() },
    { id: 3, code: 'ENG101', name: 'English', description: 'Reading comprehension, grammar, and writing.', credits: 3, teacher_name: 'Mr. Allen', created_at: now(), updated_at: now() }
  ],
  enrollments: [
    { id: 1, student_id: 1, course_id: 1, enrolled_at: now() },
    { id: 2, student_id: 1, course_id: 2, enrolled_at: now() },
    { id: 3, student_id: 2, course_id: 1, enrolled_at: now() },
    { id: 4, student_id: 2, course_id: 2, enrolled_at: now() },
    { id: 5, student_id: 3, course_id: 1, enrolled_at: now() },
    { id: 6, student_id: 3, course_id: 2, enrolled_at: now() }
  ],
  attendance: [
    { id: 1, student_id: 1, course_id: 1, attendance_date: '2026-06-01', status: 'Present', remarks: 'On time', marked_by: 1, created_at: now() },
    { id: 2, student_id: 2, course_id: 1, attendance_date: '2026-06-01', status: 'Present', remarks: 'On time', marked_by: 1, created_at: now() },
    { id: 3, student_id: 3, course_id: 1, attendance_date: '2026-06-01', status: 'Present', remarks: 'On time', marked_by: 1, created_at: now() },
    { id: 4, student_id: 1, course_id: 2, attendance_date: '2026-06-02', status: 'Present', remarks: null, marked_by: 1, created_at: now() },
    { id: 5, student_id: 2, course_id: 2, attendance_date: '2026-06-02', status: 'Absent', remarks: null, marked_by: 1, created_at: now() },
    { id: 6, student_id: 3, course_id: 2, attendance_date: '2026-06-02', status: 'Present', remarks: null, marked_by: 1, created_at: now() }
  ],
  results: [
    { id: 1, student_id: 1, course_id: 1, exam_name: 'Mid Term', exam_date: '2026-06-15', marks_obtained: 86, max_marks: 100, percentage: 86, grade: 'B', remarks: 'Good progress', created_at: now() },
    { id: 2, student_id: 3, course_id: 2, exam_name: 'Mid Term', exam_date: '2026-06-15', marks_obtained: 93, max_marks: 100, percentage: 93, grade: 'A', remarks: 'Excellent work', created_at: now() }
  ],
  email_logs: []
};

function ensureStore() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify(initialData, null, 2));
}

function readStore() {
  ensureStore();
  return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
}

function writeStore(data) {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

function nextId(items) {
  return items.reduce((max, item) => Math.max(max, Number(item.id)), 0) + 1;
}

function withStudentName(row, data) {
  const student = data.students.find((item) => sameId(item.id, row.student_id));
  const course = data.courses.find((item) => sameId(item.id, row.course_id));
  return {
    ...row,
    student_code: student?.student_id,
    student_name: student ? `${student.first_name} ${student.last_name}` : '',
    course_name: course?.name || ''
  };
}

function listStudents(data, params) {
  const search = String(params.search || '').toLowerCase();
  const status = String(params.status || '');
  const courseId = String(params.courseId || '');

  return data.students
    .filter((student) => {
      const enrolled = !courseId || data.enrollments.some((enrollment) => sameId(enrollment.student_id, student.id) && sameId(enrollment.course_id, courseId));
      const matchesStatus = !status || student.status === status;
      const haystack = `${student.first_name} ${student.last_name} ${student.student_id} ${student.email}`.toLowerCase();
      return enrolled && matchesStatus && (!search || haystack.includes(search));
    })
    .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
}

function listCourses(data) {
  return data.courses
    .map((course) => ({
      ...course,
      student_count: data.enrollments.filter((enrollment) => sameId(enrollment.course_id, course.id)).length
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

function attendanceRows(data, params = {}) {
  const studentId = String(params.studentId || params.id || '');
  const courseId = String(params.courseId || '');
  const month = String(params.month || '');

  return data.attendance
    .filter((record) => !studentId || sameId(record.student_id, studentId))
    .filter((record) => !courseId || sameId(record.course_id, courseId))
    .filter((record) => !month || String(record.attendance_date).startsWith(month))
    .map((record) => withStudentName(record, data))
    .sort((a, b) => String(b.attendance_date).localeCompare(String(a.attendance_date)));
}

function resultRows(data, params = {}) {
  const studentId = String(params.studentId || params.id || '');
  const courseId = String(params.courseId || '');

  return data.results
    .filter((result) => !studentId || sameId(result.student_id, studentId))
    .filter((result) => !courseId || sameId(result.course_id, courseId))
    .map((result) => withStudentName(result, data))
    .sort((a, b) => String(b.exam_date).localeCompare(String(a.exam_date)));
}

function countBy(items, field) {
  return Object.values(items.reduce((acc, item) => {
    const key = item[field];
    acc[key] = acc[key] || { [field]: key, total: 0 };
    acc[key].total += 1;
    return acc;
  }, {}));
}

function monthlyAttendance(data) {
  const months = {};
  data.attendance.forEach((record) => {
    const month = String(record.attendance_date).slice(0, 7);
    months[month] = months[month] || { month, present: 0, absent: 0, late: 0 };
    if (record.status === 'Present') months[month].present += 1;
    if (record.status === 'Absent') months[month].absent += 1;
    if (record.status === 'Late') months[month].late += 1;
  });
  return Object.values(months).sort((a, b) => a.month.localeCompare(b.month)).slice(-6);
}

function performance(data) {
  return data.courses.map((course) => {
    const results = data.results.filter((result) => sameId(result.course_id, course.id));
    const average = results.length ? results.reduce((sum, result) => sum + Number(result.percentage || 0), 0) / results.length : 0;
    return { course: course.name, average: Math.round(average * 100) / 100 };
  }).sort((a, b) => a.course.localeCompare(b.course));
}

export async function localQuery(sql, params = {}) {
  const data = readStore();
  const normalized = sql.toLowerCase().replace(/\s+/g, ' ').trim();

  if (normalized.startsWith('select 1')) return [{ ok: 1 }];
  if (normalized.includes('from users where email')) return data.users.filter((user) => user.email === params.email);
  if (normalized.includes('from users where id')) return data.users.filter((user) => sameId(user.id, params.id)).map(({ id, name, email, role }) => ({ id, name, email, role }));

  if (normalized.includes('count(*) as total from students where student_id like')) {
    const prefix = String(params.prefix || '').replace('%', '');
    return [{ total: data.students.filter((student) => student.student_id.startsWith(prefix)).length }];
  }
  if (normalized === 'select count(*) as total from students') return [{ total: data.students.length }];
  if (normalized === 'select count(*) as total from courses') return [{ total: data.courses.length }];

  if (normalized.includes('from students s left join enrollments')) return listStudents(data, params);
  if (normalized.startsWith('select * from students where id')) return data.students.filter((student) => sameId(student.id, params.id));
  if (normalized.startsWith('select student_id, first_name')) {
    return listStudents(data, {}).map(({ student_id, first_name, last_name, email, phone, status, admission_date }) => ({ student_id, first_name, last_name, email, phone, status, admission_date }));
  }
  if (normalized.startsWith('insert into students')) {
    const id = nextId(data.students);
    data.students.push({ id, ...params, created_at: now(), updated_at: now() });
    writeStore(data);
    return { insertId: id };
  }
  if (normalized.startsWith('update students set')) {
    const index = data.students.findIndex((student) => sameId(student.id, params.id));
    if (index >= 0) data.students[index] = { ...data.students[index], ...params, id: data.students[index].id, updated_at: now() };
    writeStore(data);
    return { affectedRows: index >= 0 ? 1 : 0 };
  }
  if (normalized.startsWith('delete from students')) {
    data.students = data.students.filter((student) => !sameId(student.id, params.id));
    data.enrollments = data.enrollments.filter((enrollment) => !sameId(enrollment.student_id, params.id));
    data.attendance = data.attendance.filter((record) => !sameId(record.student_id, params.id));
    data.results = data.results.filter((result) => !sameId(result.student_id, params.id));
    writeStore(data);
    return { affectedRows: 1 };
  }

  if (normalized.includes('from courses c left join enrollments')) return listCourses(data);
  if (normalized.includes('from courses c join enrollments')) {
    return data.enrollments
      .filter((enrollment) => sameId(enrollment.student_id, params.id))
      .map((enrollment) => data.courses.find((course) => sameId(course.id, enrollment.course_id)))
      .filter(Boolean);
  }
  if (normalized.startsWith('insert into courses')) {
    const id = nextId(data.courses);
    data.courses.push({ id, ...params, created_at: now(), updated_at: now() });
    writeStore(data);
    return { insertId: id };
  }
  if (normalized.startsWith('update courses set')) {
    const index = data.courses.findIndex((course) => sameId(course.id, params.id));
    if (index >= 0) data.courses[index] = { ...data.courses[index], ...params, id: data.courses[index].id, updated_at: now() };
    writeStore(data);
    return { affectedRows: index >= 0 ? 1 : 0 };
  }
  if (normalized.startsWith('delete from courses')) {
    data.courses = data.courses.filter((course) => !sameId(course.id, params.id));
    data.enrollments = data.enrollments.filter((enrollment) => !sameId(enrollment.course_id, params.id));
    data.attendance = data.attendance.filter((record) => !sameId(record.course_id, params.id));
    data.results = data.results.filter((result) => !sameId(result.course_id, params.id));
    writeStore(data);
    return { affectedRows: 1 };
  }
  if (normalized.startsWith('insert ignore into enrollments')) {
    const exists = data.enrollments.some((enrollment) => sameId(enrollment.student_id, params.studentId) && sameId(enrollment.course_id, params.courseId));
    if (!exists) data.enrollments.push({ id: nextId(data.enrollments), student_id: toNumber(params.studentId), course_id: toNumber(params.courseId), enrolled_at: now() });
    writeStore(data);
    return { affectedRows: exists ? 0 : 1 };
  }

  if (normalized.startsWith('insert into attendance')) {
    const index = data.attendance.findIndex((record) => sameId(record.student_id, params.student_id) && sameId(record.course_id, params.course_id) && record.attendance_date === params.attendance_date);
    const row = { id: index >= 0 ? data.attendance[index].id : nextId(data.attendance), ...params, created_at: index >= 0 ? data.attendance[index].created_at : now() };
    if (index >= 0) data.attendance[index] = row;
    else data.attendance.push(row);
    writeStore(data);
    return { insertId: row.id };
  }
  if (normalized.includes("where date_format(attendance_date, '%y-%m')") || normalized.includes("where date_format(attendance_date, '%Y-%m')".toLowerCase())) {
    return countBy(data.attendance.filter((record) => String(record.attendance_date).startsWith(params.month)), 'status').map(({ status, total }) => ({ status, total }));
  }
  if (normalized.includes('from attendance group by date_format')) return monthlyAttendance(data);
  if (normalized.includes('from attendance a join students')) return attendanceRows(data, params);
  if (normalized.includes('from attendance a join courses')) return attendanceRows(data, params).slice(0, 20);
  if (normalized.includes('from attendance group by status') || normalized.includes('from attendance group')) return countBy(data.attendance, 'status').map(({ status, total }) => ({ status, total }));

  if (normalized.startsWith('insert into results')) {
    const id = nextId(data.results);
    const percentage = (Number(params.marks_obtained) / Number(params.max_marks)) * 100;
    data.results.push({ id, ...params, percentage: Math.round(percentage * 100) / 100, created_at: now() });
    writeStore(data);
    return { insertId: id };
  }
  if (normalized.includes('from results r join courses c on c.id = r.course_id group by')) return performance(data);
  if (normalized.includes('from results r join students')) return resultRows(data, params);
  if (normalized.includes('from results r join courses')) {
    return resultRows(data, params).map((result) => {
      const course = data.courses.find((item) => sameId(item.id, result.course_id));
      return { ...result, code: course?.code };
    });
  }
  if (normalized.startsWith('insert into email_logs')) {
    const id = nextId(data.email_logs);
    data.email_logs.push({ id, recipient: params.to, subject: params.subject, status: normalized.includes('"sent"') ? 'Sent' : 'Failed', error_message: params.message || null, created_at: now() });
    writeStore(data);
    return { insertId: id };
  }

  throw new Error(`Local data store does not support query: ${sql}`);
}
