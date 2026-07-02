import { useEffect, useState } from 'react';
import { Award, FileText } from 'lucide-react';
import { api } from '../api/client.js';
import DataTable from '../components/DataTable.jsx';
import Modal from '../components/Modal.jsx';
import PageHeader from '../components/PageHeader.jsx';

const emptyForm = {
  student_id: '',
  course_id: '',
  exam_name: '',
  exam_date: new Date().toISOString().slice(0, 10),
  marks_obtained: '',
  max_marks: 100,
  remarks: ''
};

export default function Results() {
  const [results, setResults] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [modal, setModal] = useState(false);
  const [report, setReport] = useState(null);
  const [form, setForm] = useState(emptyForm);

  function load() {
    api.get('/results').then((response) => setResults(response.data));
    api.get('/students').then((response) => setStudents(response.data));
    api.get('/courses').then((response) => setCourses(response.data));
  }

  useEffect(load, []);

  async function save(event) {
    event.preventDefault();
    await api.post('/results', form);
    setForm(emptyForm);
    setModal(false);
    load();
  }

  async function openReport(studentId) {
    const { data } = await api.get(`/results/report-card/${studentId}`);
    setReport(data);
  }

  return (
    <>
      <PageHeader title="Marks & Grades" subtitle="Add results, calculate grades, and generate report cards." actions={<button className="btn-primary" onClick={() => setModal(true)}><Award size={18} /> Add Result</button>} />
      <DataTable
        rows={results}
        columns={[
          { key: 'student_code', label: 'Student ID' },
          { key: 'student_name', label: 'Student' },
          { key: 'course_name', label: 'Course' },
          { key: 'exam_name', label: 'Exam' },
          { key: 'percentage', label: 'Score', render: (row) => `${Number(row.percentage).toFixed(1)}%` },
          { key: 'grade', label: 'Grade' },
          { key: 'actions', label: 'Report', render: (row) => <button className="btn-secondary px-3" onClick={() => openReport(row.student_id)} aria-label="Open report card"><FileText size={16} /></button> }
        ]}
      />
      <Modal title="Add Examination Result" open={modal} onClose={() => setModal(false)}>
        <form onSubmit={save} className="grid gap-3 md:grid-cols-2">
          <select className="input" value={form.student_id} onChange={(event) => setForm({ ...form, student_id: event.target.value })} required>
            <option value="">Select student</option>
            {students.map((student) => <option key={student.id} value={student.id}>{student.student_id} - {student.first_name} {student.last_name}</option>)}
          </select>
          <select className="input" value={form.course_id} onChange={(event) => setForm({ ...form, course_id: event.target.value })} required>
            <option value="">Select course</option>
            {courses.map((course) => <option key={course.id} value={course.id}>{course.name}</option>)}
          </select>
          <input className="input" placeholder="Exam name" value={form.exam_name} onChange={(event) => setForm({ ...form, exam_name: event.target.value })} required />
          <input className="input" type="date" value={form.exam_date} onChange={(event) => setForm({ ...form, exam_date: event.target.value })} required />
          <input className="input" type="number" min="0" placeholder="Marks obtained" value={form.marks_obtained} onChange={(event) => setForm({ ...form, marks_obtained: event.target.value })} required />
          <input className="input" type="number" min="1" placeholder="Maximum marks" value={form.max_marks} onChange={(event) => setForm({ ...form, max_marks: event.target.value })} required />
          <input className="input md:col-span-2" placeholder="Remarks" value={form.remarks} onChange={(event) => setForm({ ...form, remarks: event.target.value })} />
          <div className="flex justify-end gap-2 md:col-span-2">
            <button type="button" className="btn-secondary" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn-primary">Save Result</button>
          </div>
        </form>
      </Modal>
      <Modal title="Report Card" open={Boolean(report)} onClose={() => setReport(null)}>
        {report?.student && (
          <div>
            <div className="mb-4 rounded-md bg-slate-50 p-4 dark:bg-slate-800">
              <h3 className="font-bold">{report.student.first_name} {report.student.last_name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{report.student.student_id} | {report.student.email}</p>
            </div>
            <DataTable
              rows={report.results}
              columns={[
                { key: 'course_name', label: 'Course' },
                { key: 'exam_name', label: 'Exam' },
                { key: 'percentage', label: 'Percentage', render: (row) => `${Number(row.percentage).toFixed(1)}%` },
                { key: 'grade', label: 'Grade' }
              ]}
            />
          </div>
        )}
      </Modal>
    </>
  );
}
