import { useEffect, useMemo, useState } from 'react';
import { CalendarCheck, RefreshCw } from 'lucide-react';
import { api } from '../api/client.js';
import DataTable from '../components/DataTable.jsx';
import PageHeader from '../components/PageHeader.jsx';

export default function Attendance() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ course_id: '', attendance_date: new Date().toISOString().slice(0, 10) });
  const [filters, setFilters] = useState({ month: new Date().toISOString().slice(0, 7), courseId: '' });
  const [attendance, setAttendance] = useState({});

  useEffect(() => {
    api.get('/students').then((response) => setStudents(response.data));
    api.get('/courses').then((response) => setCourses(response.data));
  }, []);

  function loadReport() {
    api.get('/attendance', { params: filters }).then((response) => setRecords(response.data));
  }

  useEffect(loadReport, [filters]);

  const activeStudents = useMemo(() => students.filter((student) => student.status === 'Active'), [students]);

  async function markAttendance(event) {
    event.preventDefault();
    const payload = activeStudents.map((student) => ({
      student_id: student.id,
      status: attendance[student.id] || 'Present',
      remarks: ''
    }));
    await api.post('/attendance', { ...form, records: payload });
    setAttendance({});
    loadReport();
  }

  return (
    <>
      <PageHeader title="Attendance" subtitle="Mark attendance and review monthly attendance records." />
      <section className="panel mb-5">
        <form onSubmit={markAttendance} className="grid gap-3 md:grid-cols-[1fr_220px_auto]">
          <select className="input" value={form.course_id} onChange={(event) => setForm({ ...form, course_id: event.target.value })} required>
            <option value="">Select course</option>
            {courses.map((course) => <option key={course.id} value={course.id}>{course.name}</option>)}
          </select>
          <input className="input" type="date" value={form.attendance_date} onChange={(event) => setForm({ ...form, attendance_date: event.target.value })} required />
          <button className="btn-primary"><CalendarCheck size={18} /> Mark Attendance</button>
        </form>
        <div className="mt-4 grid gap-2 md:grid-cols-2 xl:grid-cols-3">
          {activeStudents.map((student) => (
            <div key={student.id} className="flex items-center justify-between rounded-md border border-slate-200 p-3 dark:border-slate-800">
              <span className="text-sm font-semibold">{student.first_name} {student.last_name}</span>
              <select className="input w-32" value={attendance[student.id] || 'Present'} onChange={(event) => setAttendance({ ...attendance, [student.id]: event.target.value })}>
                <option>Present</option><option>Absent</option><option>Late</option><option>Excused</option>
              </select>
            </div>
          ))}
        </div>
      </section>

      <div className="mb-4 grid gap-3 md:grid-cols-[220px_1fr_auto]">
        <input className="input" type="month" value={filters.month} onChange={(event) => setFilters({ ...filters, month: event.target.value })} />
        <select className="input" value={filters.courseId} onChange={(event) => setFilters({ ...filters, courseId: event.target.value })}>
          <option value="">All courses</option>
          {courses.map((course) => <option key={course.id} value={course.id}>{course.name}</option>)}
        </select>
        <button className="btn-secondary" onClick={loadReport}><RefreshCw size={18} /> Refresh</button>
      </div>
      <DataTable
        rows={records}
        columns={[
          { key: 'attendance_date', label: 'Date', render: (row) => row.attendance_date?.slice(0, 10) },
          { key: 'student_code', label: 'Student ID' },
          { key: 'student_name', label: 'Student' },
          { key: 'course_name', label: 'Course' },
          { key: 'status', label: 'Status' }
        ]}
      />
    </>
  );
}
