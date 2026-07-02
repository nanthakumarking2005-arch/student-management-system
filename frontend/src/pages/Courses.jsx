import { useEffect, useState } from 'react';
import { BookPlus, Edit, Trash2 } from 'lucide-react';
import { api } from '../api/client.js';
import DataTable from '../components/DataTable.jsx';
import Modal from '../components/Modal.jsx';
import PageHeader from '../components/PageHeader.jsx';

const emptyForm = { code: '', name: '', description: '', credits: 3, teacher_name: '' };

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [modal, setModal] = useState(false);
  const [assignModal, setAssignModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [selected, setSelected] = useState([]);

  function load() {
    api.get('/courses').then((response) => setCourses(response.data));
    api.get('/students').then((response) => setStudents(response.data));
  }

  useEffect(load, []);

  function openForm(course = null) {
    setEditing(course);
    setForm(course ? { ...emptyForm, ...course } : emptyForm);
    setModal(true);
  }

  async function save(event) {
    event.preventDefault();
    if (editing) await api.put(`/courses/${editing.id}`, form);
    else await api.post('/courses', form);
    setModal(false);
    load();
  }

  async function remove(id) {
    if (confirm('Delete this course?')) {
      await api.delete(`/courses/${id}`);
      load();
    }
  }

  async function assign(event) {
    event.preventDefault();
    await api.post(`/courses/${editing.id}/assign`, { studentIds: selected.map(Number) });
    setAssignModal(false);
    load();
  }

  return (
    <>
      <PageHeader title="Courses" subtitle="Create courses, manage course details, and assign students." actions={<button className="btn-primary" onClick={() => openForm()}><BookPlus size={18} /> New Course</button>} />
      <DataTable
        rows={courses}
        columns={[
          { key: 'code', label: 'Code' },
          { key: 'name', label: 'Course' },
          { key: 'teacher_name', label: 'Teacher' },
          { key: 'credits', label: 'Credits' },
          { key: 'student_count', label: 'Students' },
          { key: 'actions', label: 'Actions', render: (row) => (
            <div className="flex flex-wrap gap-2">
              <button className="btn-secondary px-3" onClick={() => openForm(row)} aria-label="Edit course"><Edit size={16} /></button>
              <button className="btn-secondary" onClick={() => { setEditing(row); setAssignModal(true); }}>Assign</button>
              <button className="btn-secondary px-3" onClick={() => remove(row.id)} aria-label="Delete course"><Trash2 size={16} /></button>
            </div>
          ) }
        ]}
      />
      <Modal title={editing ? 'Edit Course' : 'Create Course'} open={modal} onClose={() => setModal(false)}>
        <form onSubmit={save} className="grid gap-3 md:grid-cols-2">
          {['code', 'name', 'teacher_name', 'credits'].map((field) => (
            <label key={field}>
              <span className="label">{field.replaceAll('_', ' ')}</span>
              <input className="input mt-1" type={field === 'credits' ? 'number' : 'text'} value={form[field] || ''} onChange={(event) => setForm({ ...form, [field]: event.target.value })} required={['code', 'name'].includes(field)} />
            </label>
          ))}
          <label className="md:col-span-2">
            <span className="label">Description</span>
            <textarea className="input mt-1 h-24 py-2" value={form.description || ''} onChange={(event) => setForm({ ...form, description: event.target.value })} />
          </label>
          <div className="flex justify-end gap-2 md:col-span-2">
            <button type="button" className="btn-secondary" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn-primary">Save</button>
          </div>
        </form>
      </Modal>
      <Modal title={`Assign Students${editing ? ` to ${editing.name}` : ''}`} open={assignModal} onClose={() => setAssignModal(false)}>
        <form onSubmit={assign} className="space-y-4">
          <select className="input h-40 py-2" multiple value={selected} onChange={(event) => setSelected(Array.from(event.target.selectedOptions, (option) => option.value))}>
            {students.map((student) => <option key={student.id} value={student.id}>{student.student_id} - {student.first_name} {student.last_name}</option>)}
          </select>
          <div className="flex justify-end gap-2">
            <button type="button" className="btn-secondary" onClick={() => setAssignModal(false)}>Cancel</button>
            <button className="btn-primary">Assign</button>
          </div>
        </form>
      </Modal>
    </>
  );
}
