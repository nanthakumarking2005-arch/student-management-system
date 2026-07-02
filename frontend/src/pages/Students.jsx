import { useEffect, useState } from 'react';
import { Edit, Eye, Plus, Search, Trash2 } from 'lucide-react';
import { api } from '../api/client.js';
import DataTable from '../components/DataTable.jsx';
import Modal from '../components/Modal.jsx';
import PageHeader from '../components/PageHeader.jsx';

const emptyForm = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  date_of_birth: '',
  gender: 'Male',
  address: '',
  guardian_name: '',
  guardian_phone: '',
  admission_date: new Date().toISOString().slice(0, 10),
  status: 'Active'
};

export default function Students() {
  const [students, setStudents] = useState([]);
  const [filters, setFilters] = useState({ search: '', status: '' });
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState(emptyForm);

  function loadStudents() {
    api.get('/students', { params: filters }).then((response) => setStudents(response.data));
  }

  useEffect(loadStudents, [filters]);

  function openForm(student = null) {
    setEditing(student);
    setForm(student ? { ...emptyForm, ...student, date_of_birth: student.date_of_birth?.slice(0, 10) || '', admission_date: student.admission_date?.slice(0, 10) || '' } : emptyForm);
    setModal(true);
  }

  async function saveStudent(event) {
    event.preventDefault();
    if (editing) await api.put(`/students/${editing.id}`, form);
    else await api.post('/students', form);
    setModal(false);
    loadStudents();
  }

  async function deleteStudent(id) {
    if (confirm('Delete this student?')) {
      await api.delete(`/students/${id}`);
      loadStudents();
    }
  }

  async function openProfile(id) {
    const { data } = await api.get(`/students/${id}`);
    setProfile(data);
  }

  return (
    <>
      <PageHeader
        title="Students"
        subtitle="Add, edit, search, filter, and manage student profiles."
        actions={<button className="btn-primary" onClick={() => openForm()}><Plus size={18} /> Add Student</button>}
      />
      <div className="mb-4 grid gap-3 md:grid-cols-[1fr_220px]">
        <label className="relative">
          <Search className="pointer-events-none absolute left-3 top-3 text-slate-400" size={16} />
          <input className="input pl-9" placeholder="Search by name, ID, or email" value={filters.search} onChange={(event) => setFilters({ ...filters, search: event.target.value })} />
        </label>
        <select className="input" value={filters.status} onChange={(event) => setFilters({ ...filters, status: event.target.value })}>
          <option value="">All statuses</option>
          <option>Active</option>
          <option>Inactive</option>
          <option>Graduated</option>
        </select>
      </div>
      <DataTable
        rows={students}
        columns={[
          { key: 'student_id', label: 'Student ID' },
          { key: 'name', label: 'Name', render: (row) => `${row.first_name} ${row.last_name}` },
          { key: 'email', label: 'Email' },
          { key: 'phone', label: 'Phone' },
          { key: 'status', label: 'Status' },
          { key: 'actions', label: 'Actions', render: (row) => (
            <div className="flex gap-2">
              <button className="btn-secondary px-3" onClick={() => openProfile(row.id)} aria-label="View student profile"><Eye size={16} /></button>
              <button className="btn-secondary px-3" onClick={() => openForm(row)} aria-label="Edit student"><Edit size={16} /></button>
              <button className="btn-secondary px-3" onClick={() => deleteStudent(row.id)} aria-label="Delete student"><Trash2 size={16} /></button>
            </div>
          ) }
        ]}
      />
      <Modal title={editing ? 'Edit Student' : 'Add Student'} open={modal} onClose={() => setModal(false)}>
        <form onSubmit={saveStudent} className="grid gap-3 md:grid-cols-2">
          {['first_name', 'last_name', 'email', 'phone', 'guardian_name', 'guardian_phone'].map((field) => (
            <label key={field}>
              <span className="label">{field.replaceAll('_', ' ')}</span>
              <input className="input mt-1" value={form[field] || ''} onChange={(event) => setForm({ ...form, [field]: event.target.value })} required={['first_name', 'last_name', 'email'].includes(field)} />
            </label>
          ))}
          <label>
            <span className="label">Date of birth</span>
            <input className="input mt-1" type="date" value={form.date_of_birth || ''} onChange={(event) => setForm({ ...form, date_of_birth: event.target.value })} />
          </label>
          <label>
            <span className="label">Admission date</span>
            <input className="input mt-1" type="date" value={form.admission_date || ''} onChange={(event) => setForm({ ...form, admission_date: event.target.value })} required />
          </label>
          <label>
            <span className="label">Gender</span>
            <select className="input mt-1" value={form.gender || ''} onChange={(event) => setForm({ ...form, gender: event.target.value })}>
              <option>Male</option><option>Female</option><option>Other</option>
            </select>
          </label>
          <label>
            <span className="label">Status</span>
            <select className="input mt-1" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
              <option>Active</option><option>Inactive</option><option>Graduated</option>
            </select>
          </label>
          <label className="md:col-span-2">
            <span className="label">Address</span>
            <input className="input mt-1" value={form.address || ''} onChange={(event) => setForm({ ...form, address: event.target.value })} />
          </label>
          <div className="flex justify-end gap-2 md:col-span-2">
            <button type="button" className="btn-secondary" onClick={() => setModal(false)}>Cancel</button>
            <button className="btn-primary">Save</button>
          </div>
        </form>
      </Modal>
      <Modal title="Student Profile" open={Boolean(profile)} onClose={() => setProfile(null)}>
        {profile && (
          <div className="space-y-5">
            <div className="rounded-md bg-slate-50 p-4 dark:bg-slate-800">
              <h3 className="text-lg font-bold">{profile.first_name} {profile.last_name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{profile.student_id} | {profile.email}</p>
              <p className="mt-2 text-sm">{profile.address || 'No address recorded'}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <section>
                <h4 className="mb-2 text-sm font-bold">Courses</h4>
                <div className="space-y-2">
                  {profile.courses?.map((course) => <p className="rounded-md border border-slate-200 p-2 text-sm dark:border-slate-800" key={course.id}>{course.code} - {course.name}</p>)}
                  {!profile.courses?.length && <p className="text-sm text-slate-500">No courses assigned.</p>}
                </div>
              </section>
              <section>
                <h4 className="mb-2 text-sm font-bold">Recent Results</h4>
                <div className="space-y-2">
                  {profile.results?.slice(0, 4).map((result) => <p className="rounded-md border border-slate-200 p-2 text-sm dark:border-slate-800" key={result.id}>{result.course_name}: {Number(result.percentage).toFixed(1)}% ({result.grade})</p>)}
                  {!profile.results?.length && <p className="text-sm text-slate-500">No results recorded.</p>}
                </div>
              </section>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
